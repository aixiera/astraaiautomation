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

## Round 4: hardening, SEO and build hygiene
Scores before this round: comprehensiveness 9 · UI 8.5 · content 8.5. After: 9.5 · 8.5 · 8.5.

1. Build: moved the vendor chunk groups from the deprecated `advancedChunks` to `codeSplitting`, so the build runs with no warnings.
2. `/api/lead` and `/api/meta-event` now reject bodies over 16 KB / 4 KB (413) before parsing.
3. Both endpoints reject content types other than JSON or plain text (415). Shared `readJson()` helper in `api/_lib/meta.js`.
4. The lead webhook (`LEAD_WEBHOOK_URL`) call now times out after 3 seconds, so a slow lead store can't hold the visitor before the calendar opens.
5. `/api/*` responses carry `X-Robots-Tag: noindex` and `Cache-Control: no-store` at the edge.
6. Added `Cross-Origin-Opener-Policy: same-origin`, and the Permissions-Policy now also blocks payment, USB and Topics.
7. `robots.txt` keeps crawlers out of `/api/`, `/assessment/book`, `/assessment/thanks` and `/thank-you` (they were already `noindex`).
8. `sitemap.xml` entries have `lastmod` dates.
9. Social previews: `og:image` size and alt text, `og:locale` en_CA, and full Twitter/X card tags.
10. Structured data lists the four services and the free assessment as a CAD 0 offer, linked to `/assessment`.

## Round 5: launch readiness
Scores before this round: comprehensiveness 9.5 · UI 8.5 · content 8.5. After: 9.5 · 9 · 9.

1. `DEPLOY.md`: one launch checklist covering Vercel env vars, Namecheap DNS (including removing the parking records), Google Calendar, FormSubmit activation, the lead store and Meta testing.
2. README points to the new docs and the updated review commands.
3. The survey's submit button says "Checking your answers…" instead of "Opening the calendar…", which was wrong for people who don't qualify.
4. The booking fallback page asks people to book with the same email they entered, so bookings can be matched to leads by hand (Google's booking page can't send that data back).
5. The booking fallback page lists three things worth having handy for the call.
6. The 404 page offers "Book a free assessment" next to "Back to home".
7. `package.json` declares the Node versions Vite 8 needs (`^20.19.0 || >=22.12.0`), so Vercel picks a compatible runtime.
8. `.env.example` warns that every `VITE_*` value is public and must never hold a token.
9. `SECURITY.md`: npm audit result (0 vulnerabilities), install-script review (none), dependency policy and how secrets are handled.
10. `tools/api-check.mjs` (`npm run check:api`): 10 automated checks of the qualification rules and the API body guard, now part of `npm run review`.

## After round 5: booking go-live (Dec 7, 2026)
- Real Google Calendar appointment schedule set as `BOOKING_URL`, plus `BOOKING_EMBED_URL` (`?gv=true`), in `src/shared/booking.js`, shared by the site and `/api/lead`.
- Every "Book a free assessment" button now opens the `/assessment` survey (spec v2 funnel). Qualified leads: CAPI Lead → Pixel Lead → same-tab redirect to `BOOKING_URL`. Unqualified leads never see the calendar.
- New `<BookingEmbed />`: lazy-loaded, titled iframe of the schedule (border 0, full width, 600 px).
- New `<SchedulingButton />`: Google's pop-up scheduling button in brand colours, loaded only when it scrolls into view, with a plain-link fallback if Google's script is blocked.
- `/assessment/book` uses both.
- Content-Security-Policy added to `vercel.json`, allowing Google Calendar frames, scripts and styles, Meta Pixel and FormSubmit. `vite preview` sends the same headers, so `npm run review` catches CSP errors.
- Review script: stubs Google Calendar, checks that qualified leads land on the booking page and that `/assessment/book` has the embed.

## Redesign v3 (branch `redesign`, preview only, not on production)
Requested by Alex: more tech-style UI (reference: nateherk.com), the zero-risk promise above the fold, and booking first with an optional survey.
1. Hero headline is now "If we don't get you 10 clients in 15 days, you pay nothing. Zero-risk." with the "Book a free assessment" CTA, a short supporting line and a terms link.
2. Fixed the broken rotating clinic word (empty pill with "other" floating above it): replaced React Bits RotatingText with a robust `WordCycle` (all words share one grid cell, so the pill is never empty; reduced motion shows one word).
3. New hero visual: an animated "front-desk autopilot" console that ticks through one after-hours patient (missed call → AI answer → booked → intake → reminder), with a Magic UI–style border beam.
4. Tech look across the site: masked grid background, film grain (self-hosted `/noise.svg`), glow orb, mono labels (Geist Mono), numbered section eyebrows, gradient hairlines between sections, glassier cards with hover borders, shine sweep on Book buttons.
5. Hero proof strip (30 min / $0 / 24/7) and a CSS marquee of the automations we build.
6. Every "Book a free assessment" button now goes straight to `/assessment/book` (was the survey). The calendar embed loads immediately (eager) inside a beam frame, plus Google's pop-up button and a new-tab link.
7. The survey is now an optional inline form beside the calendar (below it on phones): "Optional: tell us about your clinic so we can prep". It never blocks or redirects booking; unqualified answers just get a thank-you. Phone and details are optional; only clinic type, role, name, email, province and consent are required.
8. `/assessment` (ad landing) CTAs now link to the booking page; the full-screen survey modal (`Survey.jsx`) is removed. `/api/lead` keeps working for the optional survey and `redirectUrl` is always the booking page.
9. Tracking placeholders (still OFF): ViewContent on the booking page, Lead on optional survey submit (CAPI first, then Pixel, same event_id), new `BookingIntent` custom event on the booking pop-up button. See `docs/tracking-v3.md`.
10. Review script updated: checks every Book button goes to `/assessment/book`, the calendar is eager and visible, and the optional survey never leaves the page; saves first-screen JPEGs.

## Call length: 15 minutes (Alex approved, Dec 7, 2026)
- Alex's Google Calendar schedule is "Free 15-min Consultation", so every "30 min" / "30-minute" mention of the free assessment call now says 15 minutes: the hero stat strip, the hero guarantee line (the wording and `/terms` link stay as they were), Method, Contact, Final CTA, FAQ, the `/assessment` page, the booking page facts, and the `/assessment/book` meta description.
- Merged `redesign` into `main` and deployed to production with Alex's approval.

## Visual v4 (preview only, branch `visual-v4`, Dec 7, 2026)
1. Hero rotating clinic word can no longer render as an empty pill: all words share one grid cell with a fixed min-width, the incoming word fades in while the outgoing word holds 150 ms, so one word is always visible; reduced motion shows the first word only.
2. Alex's React Bits pieces, all lazy-loaded in their own chunks (`src/components/fx/LazyScene.jsx`), started only near the viewport and unmounted offscreen (IntersectionObserver), skipped for reduced motion, data-saver, low-end devices (<= 2 GB / <= 2 threads), no WebGL2 and phones (static CSS/image fallback instead), tinted to the steel-blue palette:
   - Gradient ASCII: hero background (with a scrim that keeps the headline AA).
   - Pattern Waves: Services background.
   - Laser Flow: Results / case-study (12h to 3h) background.
   - Dither Veil: new "Clinician-first" section over a Pexels clinician photo.
   - Circular Carousel: new "From the exam room to the front desk" showcase, 4 Pexels placeholder photos, configured in `src/config/showcase.js`.
   - Electric Logo: subtle arcs around the Astra mark in header and footer (desktop only; static logo always underneath).
3. Color system: steel core (#07090C ink, #6E9DC0 brand with #3F6F93 / #8FBBDB / #CFE3F2 ramp) plus three secondaries used sparingly: mint #7FD1C4 (clinical), amber #E8C27A (cost / attention), indigo #9AA8F5 (process). Each section now has its own band tone (ember, deep, mist, steel, indigo) so the page alternates instead of being one flat black; all text colors >= 8:1 on ink.
4. Asset research: 25 candidates from Dribbble free-assets, Figma Community and React Bits, 10 used, all commercially licensed: see `docs/assets-v4.md`.
5. New dependency: none beyond `ogl` (needed by the WebGL React Bits pieces). `npm audit`: 0 vulnerabilities.
