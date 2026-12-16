// ─────────────────────────────────────────────────────────────
// Site settings. Everything tracking-related is OFF by default.
// ─────────────────────────────────────────────────────────────

import { DEFAULT_BOOKING_URL, DEFAULT_BOOKING_EMBED_URL } from './shared/booking.js';

// BOOKING: Alex's Google Calendar appointment schedule (Google Meet).
// Every Book button opens /assessment/book, which shows this schedule. Change the link in
// src/shared/booking.js, or override with the VITE_ env vars in Vercel.
// Google cannot redirect back or send a webhook after a booking, so no
// Schedule event fires.
export const BOOKING_URL = import.meta.env.VITE_GOOGLE_CALENDAR_BOOKING_URL || DEFAULT_BOOKING_URL;
// Embeddable schedule (?gv=true): inline iframe + Google's pop-up button.
export const BOOKING_EMBED_URL = import.meta.env.VITE_GOOGLE_CALENDAR_EMBED_URL || DEFAULT_BOOKING_EMBED_URL;

// Public contact address shown on the site (footer, contact section, legal pages, mailto links).
export const CONTACT_EMAIL = 'kairui@astraaiautomation.com';

// Contact + survey notification emails go through FormSubmit. The first
// submission triggers an activation email to FORMSUBMIT_EMAIL (click once).
// Kept separate from CONTACT_EMAIL on purpose, so changing the public address
// does not change where form alerts are delivered.
export const FORMSUBMIT_EMAIL = 'bia446635@gmail.com';
export const FORM_ENDPOINT = `https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`;

// Optional 60–90 s VSL for /assessment (MP4 URL or YouTube/Vimeo embed URL).
export const VSL_URL = '';
export const VSL_POSTER = '';

// Pre-call YouTube video shown on /assessment/book, under the facts row and above
// the Google Calendar embed. Paste the YouTube link (watch, youtu.be or embed URL)
// between the quotes. Empty = a "Pre-call video coming soon" placeholder is shown.
export const PRECALL_VIDEO_URL = '';

// Two demo videos in one row on /demo, between the intro and the Demo 1 section.
// Paste each link between the quotes (YouTube link, or /demo for the demo page).
// Empty = a "Demo video N coming soon" placeholder is shown.
export const DEMO_VIDEO_URLS = ['', ''];

// META PIXEL: set VITE_META_PIXEL_ID in Vercel env (or paste the ID here).
// Empty = no Meta code loads and no consent banner is shown.
export const META_PIXEL_ID = import.meta.env.VITE_META_PIXEL_ID || '';
// Server copies of events via /api/meta-event (Conversions API). Needs the
// server env vars META_PIXEL_ID + META_CAPI_ACCESS_TOKEN as well.
export const META_CAPI_ENABLED = import.meta.env.VITE_META_CAPI_ENABLED === 'true';

export const BOOKING_READY = /^https:\/\//.test(BOOKING_URL);
// Every "Book a free assessment" button goes straight to the booking page,
// where the calendar is visible at once and the survey is optional (v3).
export const bookingHref = '/assessment/book';

export const NAV = [
  { label: 'Services', href: '/#services' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Results', href: '/#results' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Demo', href: '/demo' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact' },
];
