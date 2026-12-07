# Changelog

Scores are out of 10 for **Comprehensiveness / UI / Content**, given at the review that opens each round (before that round's fixes).

## Round 0 — Rebuild baseline
- Rebuilt the earlier light-theme prototype as a dark, brand-blue (#6E9DC0) site in React + Tailwind v4, reusing the 20 vendored React Bits components.
- Sections: hero, clinic strip, problem, services, optometry day, method, results + calculator, trust, FAQ, contact form, final CTA; pages /privacy, /terms, /thank-you.

## Round 1 — Review of baseline: 7 / 6.5 / 7.5
1. Hero chat demo was invisible (TiltedCard collapsed to 0 height) → fixed 440 px card.
2. Rotating clinic word broke onto its own line → inline, no-wrap pill.
3. Replaced the flag emoji (renders as “CA” on Windows) with a map-pin icon.
4. Mobile: removed horizontal overflow; services grid is one column on phones.
5. Mobile header: nested links removed, CardNav uses the logo image; hero top padding increased so the H1 is not hidden.
6. Savings calculator sliders now span the full card width.
7. Optometry “day” slides gained status rows so cards aren't half empty.
8. New `/assessment` ad funnel: utm_content headline swap, optional VSL, outcomes, exact proof wording, plain pay-after-results terms, FAQ, full-screen 6-step qualifying survey with unticked CASL consent; qualified → Google booking page, unqualified → share/not-a-fit page.
9. Tracking off by default: consent banner, Pixel gated on `META_PIXEL_ID`, central event map, `/api/lead` + `/api/meta-event` Conversions API with event_id dedup, UTM/fbclid capture, hashed identifiers only.
10. Privacy policy updated (Meta Pixel + CAPI, ad data, Law 25, 12-month lead retention, deletion and consent withdrawal); vendor chunk splitting; Playwright + Edge review tooling.

## Round 2 — Review of round 1: 8.5 / 8 / 8.5
1. Case-study copy no longer adds unverified detail; matches the supplied proof and says “Results vary”.
2. “How it works” stacked cards are wider and tighter on phones (less scaling and padding).
3. Service cards taller so examples are never clipped.
4. Hero “after-hours call” badge moved so it no longer covers the chat.
5. Per-route meta description, canonical URL and robots tag (funnel sub-pages and 404 are noindex).
6. Footer links to the `/assessment` page.
7. FAQ: added “What happens on the free assessment?”; tightened the BC answer.
8. FAQ focus styles rounded for clearer keyboard focus.
9. Calculator results announced to screen readers (aria-live).
10. Final CTA adds the zero-risk line and an email alternative.

## Round 3 — Review of round 2: 9 / 8.5 / 8.5
1. Tracking spec v2: qualified survey → `/api/lead` sends CAPI `Lead` (awaited) first, then Pixel `Lead` with the same `lead_<id>`, ~500 ms hand-off, then same-tab redirect to the Google Calendar booking page.
2. Unqualified survey → only `SurveyComplete` + `SurveyUnqualified`, polite share/not-a-fit page, never the calendar.
3. No `Schedule`/booking event (Google can't report bookings); daily manual reconciliation documented.
4. Conversions API calls time out after 2 s and log status codes only (no PII, no payloads).
5. Lead record carries created/submitted/booked timestamps, status, UTMs, ad ids, fbp/fbc, IP and user agent for the daily sheet.
6. Survey alert email uses `keepalive` so the redirect can't cut it off.
7. Env vars: `GOOGLE_CALENDAR_BOOKING_URL` (+ `VITE_` override), `META_ACCESS_TOKEN` accepted as an alias.
8. Automated QA: qualified / staff / not-a-clinic funnel routes, one h1 per page, image alt text, horizontal overflow, pixel stays off; tests block real form and Meta calls.
9. Build, npm cache and temp files kept inside the project (`.private/`), nothing written outside `F:\coding`.
10. `npm audit` and install-script review recorded in SECURITY.md; templates and licenses listed in CREDITS.md.
