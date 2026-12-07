import { META_PIXEL_ID, META_CAPI_ENABLED } from './config.js';
import { hasConsent, metaIds, onConsentChange, persistAttribution } from './tracking/consent.js';
import { EVENTS, ALLOWED_CUSTOM_KEYS, STANDARD_EVENTS } from './tracking/events.js';

// ─── Central tracking helper ──────────────────────────────────────────
// trackEvent(name, customData, { eventId, server }) fires the Meta Pixel
// (browser) and, when server=true and CAPI is enabled, the same event with
// the same event_id to /api/meta-event so Meta deduplicates them.
// Nothing runs unless META_PIXEL_ID is set AND the visitor accepted tracking.
// Never put survey answers, clinic details or free text in customData.

const STANDARD = new Set(STANDARD_EVENTS);
const ALLOWED_KEYS = new Set(ALLOWED_CUSTOM_KEYS);
let loaded = false;
const queue = [];

export const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);

function loadPixel() {
  if (loaded || !META_PIXEL_ID || !hasConsent()) return;
  loaded = true;
  /* eslint-disable */
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */
  window.fbq('init', META_PIXEL_ID);
  queue.splice(0).forEach(args => trackEvent(...args));
}

export function initAnalytics() {
  if (!META_PIXEL_ID) return;
  loadPixel();
  onConsentChange(value => { if (value === 'granted') { persistAttribution(); loadPixel(); } });
}

function clean(data) {
  const out = {};
  Object.entries(data || {}).forEach(([k, v]) => { if (ALLOWED_KEYS.has(k) && v != null && v !== '') out[k] = v; });
  return out;
}

export function trackEvent(name, customData = {}, { eventId, server = false } = {}) {
  if (!META_PIXEL_ID) return;
  if (!hasConsent()) return;
  if (!loaded) { queue.push([name, customData, { eventId, server }]); return loadPixel(); }
  const data = clean(customData);
  const id = eventId || `${name.toLowerCase()}_${uuid()}`;
  window.fbq(STANDARD.has(name) ? 'track' : 'trackCustom', name, data, { eventID: id });
  if (server && META_CAPI_ENABLED) {
    const body = JSON.stringify({ eventName: name, eventId: id, url: window.location.href, customData: data, consent: 'granted', ...metaIds() });
    try {
      if (!navigator.sendBeacon?.('/api/meta-event', new Blob([body], { type: 'application/json' }))) {
        fetch('/api/meta-event', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true }).catch(() => {});
      }
    } catch { /* never break the page for tracking */ }
  }
  return id;
}

// track('lead', data, idSuffix): looks the event up in tracking/events.js.
export function track(key, customData = {}, idSuffix = uuid()) {
  const ev = EVENTS[key];
  if (!ev) return;
  return trackEvent(ev.name, customData, { eventId: `${ev.prefix}${idSuffix}`, server: ev.server });
}

export function trackPageView() { return track('pageView'); }
