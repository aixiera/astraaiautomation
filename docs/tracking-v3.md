# Tracking placeholders, v3 (booking first)

Status: **OFF.** Nothing loads until `VITE_META_PIXEL_ID` is set and the visitor accepts the consent banner; CAPI also needs `VITE_META_CAPI_ENABLED=true` plus the server env vars. No Meta assets have been created.

## What changed from spec v2
Alex asked for low friction: every "Book a free assessment" button now goes straight to `/assessment/book`, where the Google Calendar schedule is visible immediately. The qualifying survey is no longer a gate. It sits beside the calendar (below it on phones) as an optional "tell us about your clinic so we can prep" form, and it never redirects anyone away from booking.

| Event | When | Pixel | CAPI | event_id |
|---|---|---|---|---|
| `PageView` | every page | yes | yes | `pv_<uuid>` |
| `ViewContent` | `/assessment` (ad landing) and **`/assessment/book`** (booking page, `content_name: assessment_booking`) | yes | yes | `vc_<uuid>` |
| `SurveyStart` | first focus in the optional survey | yes (custom) | no | `ss_<uuid>` |
| `SurveyComplete` | optional survey submitted | yes (custom) | yes | `sc_<leadId>` |
| `Lead` | optional survey submitted and the answers qualify | yes | yes, **sent first** by `/api/lead` (awaited before it responds), then the Pixel with the same id | `lead_<leadId>` |
| `SurveyUnqualified` | optional survey submitted, answers don't qualify (the person can still book) | yes (custom) | yes | `su_<leadId>` |
| `BookingIntent` | click on the booking pop-up button (Google's button or its fallback link) | yes (custom) | no | `bi_<uuid>` |
| `Contact` | homepage contact form | yes | yes | `contact_<id>` |

- No `Schedule` event: Google Calendar can't redirect back or send a webhook. Booked calls are still reconciled by hand each morning (match calendar bookings to survey leads by email).
- Because the survey no longer sits in front of the calendar, `Lead` volume will be lower than bookings. Marketing should optimise on `Lead` only after checking it against the daily calendar count, or switch to `ViewContent` on the booking page while volume is small.
- `/api/lead` still returns `qualified` / `priority` / `reason` (used to tag the email alert and the lead store), and `redirectUrl` is now always the booking page.
- Only `content_name`, `content_category`, `content_ids`, `currency` and `value` are ever sent to Meta. Never survey answers.