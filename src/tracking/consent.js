import { META_PIXEL_ID } from '../config.js';

const KEY = 'astra_consent_v1';
const listeners = new Set();

export const trackingConfigured = () => Boolean(META_PIXEL_ID);

export function getConsent() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}
export function hasConsent() { return trackingConfigured() && getConsent() === 'granted'; }

export function setConsent(value) {
  try { localStorage.setItem(KEY, value); } catch { /* private mode */ }
  if (value !== 'granted') clearAttribution();
  listeners.forEach(fn => fn(value));
}
export function onConsentChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

// Attribution (UTMs, ad ids, fbclid) — kept in memory until consent, then
// persisted in localStorage for 30 days.
const ATTR_KEY = 'astra_attr_v1';
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'campaign_id', 'adset_id', 'ad_id', 'fbclid'];
let memoryAttr = null;

export function captureAttribution() {
  const q = new URLSearchParams(window.location.search);
  const found = {};
  PARAMS.forEach(k => { const v = q.get(k); if (v) found[k] = v.slice(0, 200); });
  if (Object.keys(found).length) {
    found.landing_page = window.location.pathname;
    found.captured_at = Date.now();
    if (found.fbclid) found.fbc = `fb.1.${Date.now()}.${found.fbclid}`;
    memoryAttr = { ...(getAttribution() || {}), ...found };
  }
  persistAttribution();
}
export function persistAttribution() {
  if (!hasConsent() || !memoryAttr) return;
  try { localStorage.setItem(ATTR_KEY, JSON.stringify({ ...memoryAttr, expires: Date.now() + 30 * 864e5 })); } catch { /* ignore */ }
}
export function getAttribution() {
  if (memoryAttr) return memoryAttr;
  try {
    const raw = JSON.parse(localStorage.getItem(ATTR_KEY) || 'null');
    if (raw && raw.expires > Date.now()) return raw;
  } catch { /* ignore */ }
  return null;
}
function clearAttribution() { try { localStorage.removeItem(ATTR_KEY); } catch { /* ignore */ } }

export function readCookie(name) {
  const m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
  return m ? decodeURIComponent(m[1]) : undefined;
}
// Browser identifiers Meta uses for matching (never hashed).
export function metaIds() {
  const attr = getAttribution() || {};
  return { fbp: readCookie('_fbp'), fbc: readCookie('_fbc') || attr.fbc };
}
