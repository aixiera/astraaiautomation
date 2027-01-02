import crypto from 'node:crypto';
import { ALLOWED_CUSTOM_KEYS } from '../../src/tracking/events.js';

// Meta Conversions API helper. No-op unless META_PIXEL_ID and
// META_CAPI_ACCESS_TOKEN are set as Vercel environment variables.
const GRAPH_VERSION = process.env.META_GRAPH_VERSION || 'v27.0'; // latest as of Dec 2026
const ALLOWED_CUSTOM = new Set(ALLOWED_CUSTOM_KEYS);

export const capiConfigured = () => Boolean(process.env.META_PIXEL_ID && (process.env.META_CAPI_ACCESS_TOKEN || process.env.META_ACCESS_TOKEN));

const sha = v => (v ? crypto.createHash('sha256').update(String(v).trim().toLowerCase()).digest('hex') : undefined);
const phoneDigits = p => {
  let d = String(p || '').replace(/\D/g, '');
  if (d.length === 10) d = '1' + d; // Canadian numbers without country code
  return d || undefined;
};

export function clientContext(request) {
  const fwd = request.headers.get('x-forwarded-for') || '';
  return {
    ip: fwd.split(',')[0].trim() || request.headers.get('x-real-ip') || undefined,
    ua: request.headers.get('user-agent') || undefined,
  };
}

export async function sendCapi({ eventName, eventId, url, email, phone, firstName, fbp, fbc, ip, ua, customData, eventTime }) {
  if (!capiConfigured()) return { skipped: 'not_configured' };
  const custom = {};
  Object.entries(customData || {}).forEach(([k, v]) => { if (ALLOWED_CUSTOM.has(k) && v != null && v !== '') custom[k] = v; });
  const user = {
    em: email ? [sha(email)] : undefined,
    ph: phone ? [sha(phoneDigits(phone))] : undefined,
    fn: firstName ? [sha(firstName)] : undefined,
    client_ip_address: ip,
    client_user_agent: ua,
    fbp: fbp || undefined,
    fbc: fbc || undefined,
  };
  Object.keys(user).forEach(k => user[k] === undefined && delete user[k]);
  const payload = {
    data: [{
      event_name: eventName,
      event_time: eventTime || Math.floor(Date.now() / 1000),
      event_id: eventId,
      action_source: 'website',
      event_source_url: url,
      user_data: user,
      custom_data: Object.keys(custom).length ? custom : undefined,
    }],
    ...(process.env.META_TEST_EVENT_CODE ? { test_event_code: process.env.META_TEST_EVENT_CODE } : {}),
  };
  const token = process.env.META_CAPI_ACCESS_TOKEN || process.env.META_ACCESS_TOKEN;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 2000); // don't hold the visitor long
  try {
    const res = await fetch(`https://graph.facebook.com/${GRAPH_VERSION}/${process.env.META_PIXEL_ID}/events?access_token=${encodeURIComponent(token)}`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: ctrl.signal,
    });
    // Log status only, never payloads or tokens.
    if (!res.ok) console.warn('capi_error', eventName, res.status);
    return { ok: res.ok, status: res.status };
  } catch {
    console.warn('capi_network_or_timeout', eventName);
    return { ok: false };
  } finally {
    clearTimeout(timer);
  }
}

const DEFAULT_ORIGINS = ['https://kairuibi.com', 'https://www.kairuibi.com', 'https://astraaiautomation.com', 'https://www.astraaiautomation.com'];
export function originAllowed(request) {
  const origin = request.headers.get('origin');
  if (!origin) return true; // sendBeacon may omit it; payload is still validated
  try {
    const { hostname, protocol } = new URL(origin);
    const extra = (process.env.SITE_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
    if ([...DEFAULT_ORIGINS, ...extra].includes(origin)) return true;
    if (protocol === 'https:' && hostname.endsWith('.vercel.app') && (hostname.includes('astra') || hostname.includes('kairui'))) return true;
    return ['localhost', '127.0.0.1'].includes(hostname);
  } catch { return false; }
}

// Reads a small JSON body. Rejects other content types (415) and bodies over
// maxBytes (413) before parsing. Returns { data } or { error: Response }.
export async function readJson(request, maxBytes = 16384) {
  const type = (request.headers.get('content-type') || '').toLowerCase();
  if (type && !type.startsWith('application/json') && !type.startsWith('text/plain')) return { error: json({ error: 'unsupported_type' }, 415) };
  if (Number(request.headers.get('content-length') || 0) > maxBytes) return { error: json({ error: 'too_large' }, 413) };
  const text = await request.text();
  if (text.length > maxBytes) return { error: json({ error: 'too_large' }, 413) };
  try { return { data: JSON.parse(text) }; } catch { return { error: json({ error: 'bad_json' }, 400) }; }
}

export const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
