import { sendCapi, clientContext, originAllowed, json, capiConfigured } from './_lib/meta.js';
import { EVENTS } from '../src/tracking/events.js';

// Browser → server copy of events (Conversions API), deduplicated with the
// Pixel by event_id. Survey events are sent from /api/lead instead.
const SURVEY = new Set(['surveyComplete', 'lead', 'unqualified']);
const ALLOWED = Object.fromEntries(Object.entries(EVENTS).filter(([k, e]) => e.server && !SURVEY.has(k)).map(([, e]) => [e.name, e.prefix]));

export async function POST(request) {
  if (!originAllowed(request)) return json({ error: 'forbidden' }, 403);
  if (!capiConfigured()) return json({ skipped: 'not_configured' }, 202);
  let body;
  try { body = JSON.parse(await request.text()); } catch { return json({ error: 'bad_json' }, 400); }
  const { eventName, eventId, url, customData, fbp, fbc, consent } = body || {};
  if (consent !== 'granted') return json({ skipped: 'no_consent' }, 202);
  const prefix = ALLOWED[eventName];
  if (!prefix || typeof eventId !== 'string' || !eventId.startsWith(prefix) || eventId.length > 120) return json({ error: 'invalid_event' }, 400);
  const { ip, ua } = clientContext(request);
  const result = await sendCapi({ eventName, eventId, url: String(url || '').slice(0, 500), fbp, fbc, ip, ua, customData });
  return json({ ok: Boolean(result.ok) }, 202);
}

export function GET() { return json({ error: 'method_not_allowed' }, 405); }
