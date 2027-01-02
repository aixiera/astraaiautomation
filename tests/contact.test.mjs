import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { Readable } from 'node:stream';
import { createContactHandler } from '../api/contact.js';

// Reserved example domain and synthetic contact only. No actual destination or credentials.
const env = {
  CONTACT_WEBHOOK_URL: 'https://delivery.example/webhook/contact',
  CONTACT_WEBHOOK_SECRET: 'test-only-secret-not-for-use-000000000000',
  NODE_ENV: 'production',
};
const input = {
  name: 'Test Contact', clinic: 'Example Clinic', email: 'test@example.com',
  task: 'booking', clinicType: 'optometry', consent: true, website: '',
};

async function invoke({ method = 'POST', body = input, headers = {}, runtimeEnv = env, upstream, stream } = {}) {
  const calls = [];
  const handler = createContactHandler({
    env: runtimeEnv,
    now: () => 1_800_000_000_000,
    makeId: () => 'test-request-id',
    fetcher: async (...args) => {
      calls.push(args);
      return upstream ? upstream(...args) : { ok: true, json: async () => ({ accepted: true }) };
    },
  });
  const request = stream ? Readable.from(stream) : { body };
  Object.assign(request, {
    method,
    headers: { origin: 'https://astraaiautomation.com', 'content-type': 'application/json', ...headers },
  });
  const response = {
    headers: {},
    setHeader(key, value) { this.headers[key.toLowerCase()] = value; },
    end(value) { this.body = JSON.parse(value); },
  };
  await handler(request, response);
  return { status: response.statusCode, body: response.body, headers: response.headers, calls };
}

test('availability exposes only a boolean and never calls upstream', async () => {
  for (const [runtimeEnv, expected] of [[env, true], [{}, false], [{ ...env, CONTACT_WEBHOOK_SECRET: '' }, false]]) {
    const result = await invoke({ method: 'GET', runtimeEnv });
    assert.equal(result.status, 200);
    assert.deepEqual(result.body, { available: expected });
    assert.equal(result.calls.length, 0);
    assert.equal(result.headers['cache-control'], 'no-store');
  }
});

test('unconfigured endpoint fails closed without forwarding data', async () => {
  const result = await invoke({ runtimeEnv: {} });
  assert.equal(result.status, 503);
  assert.equal(result.calls.length, 0);
});

test('invalid, insecure, test, and MCP destinations are unavailable', async () => {
  for (const url of ['not a url', 'http://delivery.example/webhook/contact', 'https://delivery.example/mcp/contact',
    'https://delivery.example/webhook-test/contact', 'https://delivery.example/webhook/contact?secret=hidden',
    'https://user:password@delivery.example/webhook/contact', 'https://localhost/webhook/contact']) {
    const result = await invoke({ method: 'GET', runtimeEnv: { ...env, CONTACT_WEBHOOK_URL: url } });
    assert.deepEqual(result.body, { available: false });
  }
});

test('only GET and POST are supported', async () => {
  const result = await invoke({ method: 'PUT' });
  assert.equal(result.status, 405);
  assert.equal(result.headers.allow, 'GET, POST');
  assert.equal(result.calls.length, 0);
});

test('POST requires a permitted exact origin', async () => {
  for (const origin of [undefined, 'null', 'https://untrusted.example', 'https://astraaiautomation.com.evil.example',
    'https://astraaiautomation.com/path', 'http://localhost:5173']) {
    const result = await invoke({ headers: { origin } });
    assert.equal(result.status, 403);
    assert.equal(result.calls.length, 0);
  }
  assert.equal((await invoke({ headers: { origin: 'https://www.astraaiautomation.com' } })).status, 200);
  assert.equal((await invoke({ headers: { origin: 'https://kairuibi.com' } })).status, 200);
  assert.equal((await invoke({ headers: { origin: 'https://www.kairuibi.com' } })).status, 200);
});

test('configured preview origin is exact and localhost is development only', async () => {
  assert.equal((await invoke({ runtimeEnv: { ...env, SITE_ORIGIN: 'https://preview.example' },
    headers: { origin: 'https://preview.example' } })).status, 200);
  assert.equal((await invoke({ runtimeEnv: { ...env, SITE_ORIGIN: 'http://localhost:5173' },
    headers: { origin: 'http://localhost:5173' } })).status, 403);
  assert.equal((await invoke({ runtimeEnv: { ...env, NODE_ENV: 'development' },
    headers: { origin: 'http://localhost:5173' } })).status, 200);
});

test('requires JSON and bounds declared and actual body size', async () => {
  assert.equal((await invoke({ headers: { 'content-type': 'text/plain' } })).status, 415);
  assert.equal((await invoke({ headers: { 'content-length': '5000' } })).status, 413);
  assert.equal((await invoke({ headers: { 'content-length': '-1' } })).status, 400);
  assert.equal((await invoke({ body: ' '.repeat(4097) })).status, 413);
  assert.equal((await invoke({ stream: [' '.repeat(3000), ' '.repeat(2000)] })).status, 413);
});

test('valid raw JSON stream is accepted and malformed JSON is rejected', async () => {
  assert.equal((await invoke({ stream: [JSON.stringify(input)] })).status, 200);
  assert.equal((await invoke({ body: '{invalid' })).status, 400);
});

test('strict schema rejects unapproved free text, missing consent, and invalid values', async () => {
  for (const body of [null, [], { ...input, notes: 'Not an approved field' }, { ...input, consent: false },
    { ...input, consent: 'true' }, { ...input, task: 'clinical' }, { ...input, clinicType: 'hospital' },
    { ...input, email: 'invalid' }, { ...input, name: '' }, { ...input, name: 'x'.repeat(81) },
    { ...input, clinic: 'x'.repeat(121) }, { ...input, email: `${'x'.repeat(250)}@example.com` },
    { ...input, name: '<script>' }, { ...input, clinic: 'test\nextra' }, { ...input, website: 'bot-filled' }]) {
    const result = await invoke({ body });
    assert.equal(result.status, 400);
    assert.equal(result.calls.length, 0);
  }
});

test('forwards only sanitized approved fields and authenticates one request', async () => {
  const result = await invoke({ body: { ...input, name: '  Test Contact  ' } });
  assert.equal(result.status, 200);
  assert.deepEqual(result.body, { ok: true });
  assert.equal(result.calls.length, 1);
  const [url, options] = result.calls[0];
  assert.equal(url, env.CONTACT_WEBHOOK_URL);
  assert.equal(options.redirect, 'error');
  assert.equal(options.headers.Authorization, `Bearer ${env.CONTACT_WEBHOOK_SECRET}`);
  assert.equal(options.headers['X-Astra-Timestamp'], '1800000000');
  assert.equal(options.headers['X-Astra-Signature'], `sha256=${createHmac('sha256', env.CONTACT_WEBHOOK_SECRET)
    .update(`1800000000.${options.body}`).digest('hex')}`);
  const payload = JSON.parse(options.body);
  assert.deepEqual(Object.keys(payload).sort(),
    ['name', 'clinic', 'email', 'task', 'clinicType', 'consent', 'source', 'requestId', 'submittedAt'].sort());
  assert.equal(payload.name, 'Test Contact');
  assert.equal(payload.requestId, 'test-request-id');
  assert.equal(options.signal instanceof AbortSignal, true);
  assert.equal(JSON.stringify(result.body).includes(env.CONTACT_WEBHOOK_SECRET), false);
});

test('failure, redirects, invalid acknowledgments, and timeouts never fake success or retry', async () => {
  const cases = [
    [() => ({ ok: false }), 502],
    [() => ({ ok: true, json: async () => ({}) }), 502],
    [() => { throw new TypeError('redirect to private destination'); }, 502],
    [() => { throw Object.assign(new Error('private upstream detail'), { name: 'TimeoutError' }); }, 504],
    [() => ({ ok: true, json: async () => { throw new Error('invalid upstream response'); } }), 502],
  ];
  for (const [upstream, status] of cases) {
    const result = await invoke({ upstream });
    assert.equal(result.status, status);
    assert.equal(result.calls.length, 1);
    assert.equal(result.body.ok, undefined);
    assert.equal(JSON.stringify(result.body).includes('private'), false);
  }
});
