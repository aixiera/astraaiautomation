# Launch checklist

Everything below is done in a browser by Alex. Nothing here is automated, and no DNS is changed by the build.

## 1. GitHub + Vercel
1. The repo is connected to the Vercel project through Vercel's GitHub integration. Every push to `main` deploys to production; other branches get preview URLs.
2. In Vercel → Project → Settings → Environment Variables, add the values from `.env.example` that you want on (Production + Preview). Redeploy after changing any `VITE_*` value, because those are baked into the build.

## 2. Domain (Namecheap → Advanced DNS)
Use the exact records Vercel shows in Project → Settings → Domains (they are also in the launch report).
1. Delete Namecheap's parking records: the `CNAME www → parkingpage.namecheap.com` and the `URL Redirect @` record.
2. Add the `A` record for `@` and the `CNAME` for `www` that Vercel shows. TTL: Automatic.
3. Wait until both domains show "Valid Configuration" in Vercel. Vercel issues the HTTPS certificate on its own.

## 3. Booking (Google Calendar)
1. Done: the live schedule is set in `src/shared/booking.js` (booking link + embeddable `?gv=true` link). To change it, edit that file or set `VITE_GOOGLE_CALENDAR_BOOKING_URL`, `VITE_GOOGLE_CALENDAR_EMBED_URL` and `GOOGLE_CALENDAR_BOOKING_URL` in Vercel.
2. In the appointment schedule settings, ask for the booker's email (default) so bookings can be matched to survey leads.
3. Google's booking page can't redirect back, send a webhook or prefill the form. So:
   - every survey lead is saved before the calendar opens (`LEAD_WEBHOOK_URL`), and
   - once a day, match new calendar bookings to leads by email and mark them booked.

## 4. Email alerts (FormSubmit)
Submit the contact form once on the live site. FormSubmit sends an activation email to bia446635@gmail.com. Click it, or no alerts arrive.

## 5. Lead store (optional but recommended)
Point `LEAD_WEBHOOK_URL` at a Google Sheets Apps Script web app, n8n or Make webhook. Set `LEAD_WEBHOOK_SECRET` and check the `X-Astra-Secret` header on the receiving side.

## 6. Meta tracking (off until you turn it on)
1. Meta Events Manager → create or pick a dataset (Pixel). Copy its ID into `VITE_META_PIXEL_ID` and `META_PIXEL_ID`.
2. Settings → Conversions API → generate an access token → `META_CAPI_ACCESS_TOKEN`. Set `VITE_META_CAPI_ENABLED=true`.
3. Business settings → Brand safety → Domains → verify `astraaiautomation.com` (DNS TXT record or meta tag).
4. For testing, set `META_TEST_EVENT_CODE`, accept the cookie banner, complete the survey, and confirm `Lead` arrives once (browser + server, deduplicated). Remove the test code afterwards.

## 7. Before you share the link
- `npm audit` is clean (see SECURITY.md).
- `npm run review -- -Tag final` passes on your machine.
- Read the privacy policy and terms once and confirm the payment terms match what you offer.
