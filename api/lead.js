import { qualify, CLINIC_TYPES, ROLES, LOCATIONS, PROVINCES } from '../src/shared/qualify.js';
import { sendCapi, clientContext, originAllowed, json, readJson } from './_lib/meta.js';
import { DEFAULT_BOOKING_URL } from '../src/shared/booking.js';
import { EVENTS, SURVEY_CUSTOM_DATA, LEAD_CUSTOM_DATA } from '../src/tracking/events.js';

// Receives the /assessment survey. Decides qualified / not, forwards the lead
// to Alex's store (LEAD_WEBHOOK_URL: Google Sheets Apps Script, n8n, Make…),
// and sends SurveyComplete + Lead|SurveyUnqualified to Meta CAPI when the
// visitor consented. Survey answers are NEVER sent to Meta.
const str = (v, n = 200) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
const isEmail = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export async function POST(request) {
  if (!originAllowed(request)) return json({ error: 'forbidden' }, 403);
  const { data: b, error } = await readJson(request);
  if (error) return error;
  if (b?.website) return json({ qualified: false, leadId: str(b.leadId, 64) }); // honeypot

  const lead = {
    leadId: /^[\w-]{8,64}$/.test(b?.leadId || '') ? b.leadId : crypto.randomUUID(),
    clinicType: CLINIC_TYPES.some(c => c.id === b?.clinicType) ? b.clinicType : '',
    role: ROLES.some(r => r.id === b?.role) ? b.role : '',
    locations: LOCATIONS.some(l => l.id === b?.locations) ? b.locations : '',
    system: str(b?.system, 60),
    bottleneck: str(b?.bottleneck, 80),
    firstName: str(b?.firstName, 60),
    email: str(b?.email, 254).toLowerCase(),
    phone: str(b?.phone, 30),
    province: PROVINCES.includes(b?.province) ? b.province : '',
    contactConsent: b?.contactConsent === true,
    trackingConsent: b?.trackingConsent === 'granted',
    attribution: typeof b?.attribution === 'object' && b.attribution ? Object.fromEntries(Object.entries(b.attribution).slice(0, 20).map(([k, v]) => [str(k, 40), str(String(v), 200)])) : {},
    pageUrl: str(b?.pageUrl, 500),
  };
  if (!lead.firstName || !isEmail(lead.email) || !lead.clinicType || !lead.role || !lead.province || !lead.contactConsent) {
    return json({ error: 'missing_fields' }, 422);
  }
  const result = qualify(lead);
  const { ip, ua } = clientContext(request);
  const now = new Date().toISOString();
  const record = { ...lead, ...result, createdAt: now, submittedAt: now, bookedAt: '', status: result.qualified ? 'qualified' : 'unqualified', fbp: str(b?.fbp, 200), fbc: str(b?.fbc, 300), ip, ua: str(b?.ua, 400) || ua };

  // 1) Store / alert (optional, configured by Alex).
  if (process.env.LEAD_WEBHOOK_URL) {
    try {
      await fetch(process.env.LEAD_WEBHOOK_URL, {
        signal: AbortSignal.timeout(3000), // a slow lead store must not hold the visitor
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(process.env.LEAD_WEBHOOK_SECRET ? { 'X-Astra-Secret': process.env.LEAD_WEBHOOK_SECRET } : {}) },
        body: JSON.stringify(record),
      });
    } catch { console.warn('lead_webhook_failed'); }
  }

  // 2) Meta CAPI, only with consent. Only hashed identifiers + allowed fields.
  if (lead.trackingConsent) {
    const base = { url: lead.pageUrl, email: lead.email, phone: lead.phone, firstName: lead.firstName, fbp: record.fbp, fbc: record.fbc, ip, ua };
    const send = (ev, data) => ev?.server && sendCapi({ ...base, eventName: ev.name, eventId: `${ev.prefix}${lead.leadId}`, customData: data });
    // Awaited BEFORE responding, so the server Lead is sent even if the browser
    // navigates to Google Calendar before the Pixel finishes (spec v2 §3).
    await Promise.all([
      send(EVENTS.surveyComplete, SURVEY_CUSTOM_DATA),
      result.qualified ? send(EVENTS.lead, LEAD_CUSTOM_DATA) : send(EVENTS.unqualified, SURVEY_CUSTOM_DATA),
    ]);
  }

  const booking = /^https:\/\//.test(process.env.GOOGLE_CALENDAR_BOOKING_URL || '') ? process.env.GOOGLE_CALENDAR_BOOKING_URL : DEFAULT_BOOKING_URL;
  const redirectUrl = result.qualified ? booking : `/assessment/thanks?r=${result.reason === 'not_decision_maker' ? 'role' : 'fit'}`;
  return json({ qualified: result.qualified, priority: result.priority, reason: result.reason, leadId: lead.leadId, redirectUrl });
}

export function GET() { return json({ error: 'method_not_allowed' }, 405); }
