// Alex's Google Calendar appointment schedule (30 min, Google Meet).
// Shared by the browser (src/config.js) and the serverless functions (/api).
// Google can't redirect back, send a webhook or prefill after a booking, so
// leads are saved first and bookings are matched by email once a day.
export const DEFAULT_BOOKING_URL = 'https://calendar.app.google/qnkFR8ikND8Lcw5DA';
// Embeddable version of the same schedule (?gv=true) for the iframe and the pop-up button.
export const DEFAULT_BOOKING_EMBED_URL = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0czzh-VaKOKuwnCJw2I0bd0k3KESTbmkJfyQgNnnSI85QNXp9t2lGTQ0showPV_tvt9Vn9-N47?gv=true';
