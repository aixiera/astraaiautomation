# Astra AI Automation website

Marketing site + ad funnel for **astraaiautomation.com**: AI automation for Canadian clinics (optometry first).

Stack: React 19 + Vite + Tailwind CSS v4 + 20 React Bits components (`src/components/reactbits`, see its LICENSE.md) + Vercel serverless functions (`/api`). Every push to `main` deploys to production through Vercel's GitHub integration.

## Pages
| Path | Purpose |
|---|---|
| `/` | Main site (5 nav tabs) |
| `/assessment` | Ad landing page (no nav), headline swaps by `utm_content` (c01–c04), full-screen qualifying survey |
| `/assessment/book` | Booking page: Google Calendar schedule visible at once, optional prep survey beside it (every Book button lands here) |
| `/assessment/thanks` | Unqualified result (`?r=role` share with owner, `?r=fit` not a fit) |
| `/thank-you` | Optional confirmation page (homepage form) |
| `/privacy`, `/terms` | Legal (PIPEDA, Canadian privacy law, CASL, Quebec Law 25) |

## Settings (`src/config.js`)
| Constant | What it does |
|---|---|
| `BOOKING_URL` | Google Calendar appointment booking page (`src/shared/booking.js`). Every "Book a free assessment" button opens `/assessment/book` (calendar first, survey optional). Tracking events: `docs/tracking-v3.md` |
| `BOOKING_EMBED_URL` | Embeddable (`?gv=true`) version of the same schedule, used by `<BookingEmbed />` (inline iframe) and `<SchedulingButton />` (Google's pop-up button, brand-styled, loads on scroll, falls back to a plain link). Both are on `/assessment/book`. |
| `CONTACT_EMAIL` | FormSubmit destination for the contact form and survey alerts. |
| `VSL_URL`, `VSL_POSTER` | Optional landing-page video. Fires `VSLPlay`. |
| `META_PIXEL_ID` | From env `VITE_META_PIXEL_ID`. Empty = no Meta code and no consent banner. |
| `META_CAPI_ENABLED` | From env `VITE_META_CAPI_ENABLED=true`. Browser asks `/api/meta-event` to send server copies. |

Qualification rules: `src/shared/qualify.js` (used by the browser and `/api/lead`).

## Tracking (all OFF by default)
- Event names / event_id prefixes / server flag: **`src/tracking/events.js`** (one place to edit).
- Helper: `track('lead', customData, leadId)` in `src/analytics.js`.
- Consent: banner with Accept / Reject; nothing loads before Accept (`src/tracking/consent.js`). UTMs/fbclid kept 30 days after consent.
- Server: `/api/lead` (qualifies, forwards to `LEAD_WEBHOOK_URL`, sends `SurveyComplete` + `Lead`/`SurveyUnqualified` to CAPI with the same event_id as the browser), `/api/meta-event` (server copies of PageView / ViewContent / Contact). Graph API `v27.0`.
- Only `content_name`, `content_category`, `content_ids`, `currency`, `value` ever go to Meta; email/phone/first name are SHA-256 hashed server-side.
- **Schedule is not tracked**: Google Calendar booking pages cannot redirect back or send webhooks.

Environment variables: see `.env.example` (set real values only in Vercel).

## Run
```
npm install
npm run dev       # local dev
npm run build     # production build
npm run review -- -Tag r5   # build + API checks + headless Edge screenshots into screens/
npm run check:api           # qualification rules + API body guard only
```

## More docs
- `DEPLOY.md`: launch checklist (Vercel env, Namecheap DNS, Google Calendar, FormSubmit, Meta).
- `SECURITY.md`: npm audit result and dependency policy.
- `CREDITS.md`: templates, components and licenses.
- `CHANGELOG.md`: the five improvement rounds.

## Swapping the showcase (circular carousel) photos

1. Put your photo in `public/showcase/` (portrait 4:5, about 800x1000 px, under ~120 KB; WebP or JPG).
2. Open `src/config/showcase.js` and change the `src` of an entry to `/showcase/your-file.webp`. Update `alt` (what the photo shows), `title` / `subtitle` (caption) and `credit` / `license` (use "Astra AI Automation" for your own photos).
3. To add a photo, copy one object in the `SHOWCASE` array; to remove one, delete its object. 3 to 10 photos work best.
4. Commit and push; Vercel rebuilds. Delete the old placeholder files from `public/showcase/` and their row in `CREDITS.md` when they are no longer used.
