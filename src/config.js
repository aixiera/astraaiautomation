// ─────────────────────────────────────────────────────────────
// Site settings. Everything tracking-related is OFF by default.
// ─────────────────────────────────────────────────────────────

// BOOKING: Alex's Google Calendar appointment booking page (Google Meet).
// Paste the link here (e.g. https://calendar.app.google/xxxx). Until set,
// booking buttons go to the contact form. Note: Google cannot redirect back
// to this site or send a webhook after a booking, so no Schedule event fires.
export const BOOKING_URL = import.meta.env.VITE_GOOGLE_CALENDAR_BOOKING_URL || 'REPLACE_WITH_GOOGLE_CALENDAR_BOOKING_LINK';

export const CONTACT_EMAIL = 'bia446635@gmail.com';

// Contact + survey notification emails go through FormSubmit. The first
// submission triggers an activation email to CONTACT_EMAIL (click once).
export const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

// Optional 60–90 s VSL for /assessment (MP4 URL or YouTube/Vimeo embed URL).
export const VSL_URL = '';
export const VSL_POSTER = '';

// META PIXEL: set VITE_META_PIXEL_ID in Vercel env (or paste the ID here).
// Empty = no Meta code loads and no consent banner is shown.
export const META_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID || '';
// Server copies of events via /api/meta-event (Conversions API). Needs the
// server env vars META_PIXEL_ID + META_CAPI_ACCESS_TOKEN as well.
export const META_CAPI_ENABLED = import.meta.env.VITE_META_CAPI_ENABLED === 'true';

export const BOOKING_READY = /^https:\/\//.test(BOOKING_URL);
export const bookingHref = BOOKING_READY ? BOOKING_URL : '/#contact';

export const NAV = [
  { label: 'Services', href: '/#services' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Results', href: '/#results' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/#contact' },
];
