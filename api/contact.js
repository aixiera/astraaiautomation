import { createHmac, randomUUID } from 'node:crypto';

export const config = { api: { bodyParser: false }, maxDuration: 15 };

const MAX_BYTES = 4096;
const DEFAULT_ORIGINS = [
  'https://kairuibi.com',
  'https://www.kairuibi.com',
  'https://astraaiautomation.com',
  'https://www.astraaiautomation.com',
];
const TASKS = new Set(['booking', 'intake', 'followup', 'admin']);
const CLINICS = new Set(['optometry', 'dental', 'physio', 'other']);
const FIELDS = new Set(['name', 'clinic', 'email', 'task', 'clinicType', 'consent', 'website']);

function header(request, name) {
  const value = request.headers?.[name];
  return typeof value === 'string' ? value : undefined;
}

function originValue(value, development) {
  try {
    const url = new URL(value);
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
    if (url.username || url.password || url.search || url.hash || url.pathname !== '/') return null;
    if (local && !development) return null;
    if (url.protocol !== 'https:' && !(development && local && url.protocol === 'http:')) return null;
    return url.origin;
  } catch {
    return null;
  }
}

function allowedOrigin(request, env) {
  const origin = originValue(header(request, 'origin'), env.NODE_ENV === 'development');
  if (!origin) return false;
  const configured = (env.SITE_ORIGIN || '').split(',').map(value =>
    originValue(value.trim(), env.NODE_ENV === 'development'),
  ).filter(Boolean);
  if ([...DEFAULT_ORIGINS, ...configured].includes(origin)) return true;
  if (env.NODE_ENV === 'development') {
    return ['localhost', '127.0.0.1', '[::1]'].includes(new URL(origin).hostname);
  }
  return false;
}

function deliveryConfig(env) {
  try {
    const url = new URL(env.CONTACT_WEBHOOK_URL);
    const secret = env.CONTACT_WEBHOOK_SECRET;
    // A server-controlled production webhook, never a browser-supplied URL or MCP endpoint.
    if (url.protocol !== 'https:' || url.username || url.password || url.hash || url.search) return null;
    if (!/\/webhook\/[^/]+/.test(url.pathname) || /(?:^|\/)mcp(?:\/|$)/i.test(url.pathname)) return null;
    if (['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) return null;
    if (typeof secret !== 'string' || secret.length < 32 || /[\r\n]/.test(secret)) return null;
    return { url: url.toString(), secret };
  } catch {
    return null;
  }
}

async function readBody(request) {
  let bytes;
  // The fallback also permits testing and runtimes which have already parsed JSON.
  if (request.body !== undefined) {
    bytes = Buffer.isBuffer(request.body)
      ? request.body
      : Buffer.from(typeof request.body === 'string' ? request.body : JSON.stringify(request.body));
  } else {
    const chunks = [];
    let length = 0;
    for await (const chunk of request) {
      const value = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      length += value.length;
      if (length > MAX_BYTES) throw Object.assign(new Error('Payload too large'), { status: 413 });
      chunks.push(value);
    }
    bytes = Buffer.concat(chunks);
  }
  if (bytes.length > MAX_BYTES) throw Object.assign(new Error('Payload too large'), { status: 413 });
  return JSON.parse(bytes.toString('utf8'));
}

function cleanText(value, limit) {
  if (typeof value !== 'string') return null;
  const text = value.trim();
  if (!text || text.length > limit || /[\u0000-\u001f\u007f<>]/.test(text)) return null;
  return text;
}

function validate(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
  if (Object.keys(body).some(key => !FIELDS.has(key))) return null;
  if (body.website !== undefined && (typeof body.website !== 'string' || body.website.trim() !== '')) return null;
  const name = cleanText(body.name, 80);
  const clinic = cleanText(body.clinic, 120);
  const email = cleanText(body.email, 254);
  if (!name || !clinic || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  if (!TASKS.has(body.task) || !CLINICS.has(body.clinicType) || body.consent !== true) return null;
  return { name, clinic, email, task: body.task, clinicType: body.clinicType, consent: true };
}

function respond(response, status, body) {
  response.statusCode = status;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Referrer-Policy', 'no-referrer');
  response.end(JSON.stringify(body));
}

export function createContactHandler({
  env = process.env,
  fetcher = globalThis.fetch,
  now = () => Date.now(),
  makeId = () => randomUUID(),
} = {}) {
  return async function contact(request, response) {
    const configured = deliveryConfig(env);
    if (request.method === 'GET') {
      return respond(response, 200, { available: Boolean(configured) });
    }
    if (request.method !== 'POST') {
      response.setHeader('Allow', 'GET, POST');
      return respond(response, 405, { error: 'Method not allowed.' });
    }
    if (!allowedOrigin(request, env)) return respond(response, 403, { error: 'Request not permitted.' });
    if (header(request, 'content-type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
      return respond(response, 415, { error: 'Send a JSON request.' });
    }
    const length = header(request, 'content-length');
    if (length !== undefined && !/^\d+$/.test(length)) {
      return respond(response, 400, { error: 'Invalid request.' });
    }
    if (length !== undefined && Number(length) > MAX_BYTES) {
      return respond(response, 413, { error: 'Request is too large.' });
    }
    if (!configured) {
      return respond(response, 503, { error: 'Requests are temporarily unavailable. Nothing has been sent.' });
    }

    let data;
    try {
      data = validate(await readBody(request));
    } catch (error) {
      return respond(response, error.status === 413 ? 413 : 400, { error: 'Invalid request.' });
    }
    if (!data) return respond(response, 400, { error: 'Check the required business contact fields.' });

    const timestamp = String(Math.floor(now() / 1000));
    const payload = JSON.stringify({
      ...data,
      source: 'astra-website',
      requestId: makeId(),
      submittedAt: new Date(Number(timestamp) * 1000).toISOString(),
    });
    const signature = createHmac('sha256', configured.secret).update(`${timestamp}.${payload}`).digest('hex');

    try {
      const result = await fetcher(configured.url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${configured.secret}`,
          'X-Astra-Timestamp': timestamp,
          'X-Astra-Signature': `sha256=${signature}`,
        },
        body: payload,
        redirect: 'error',
        signal: AbortSignal.timeout(8000),
      });
      if (!result.ok) throw new Error('Delivery not acknowledged');
      const acknowledgment = await result.json();
      if (acknowledgment?.accepted !== true) throw new Error('Delivery not acknowledged');
      return respond(response, 200, { ok: true });
    } catch (error) {
      const timeout = error.name === 'TimeoutError' || error.name === 'AbortError';
      return respond(response, timeout ? 504 : 502, {
        error: 'We could not confirm receipt. Please wait before trying again.',
      });
    }
  };
}

export default createContactHandler();
