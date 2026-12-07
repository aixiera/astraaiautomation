// ─── Event map: edit here when the Marketing tracking spec changes ───
// name: Meta event name · prefix: event_id prefix (browser + server share it)
// server: also send via Conversions API · standard: Meta standard event
// Shared by the browser and the /api functions (keep this file dependency-free).
export const EVENTS = {
  pageView:       { name: 'PageView',          prefix: 'pv_',      server: true },
  viewContent:    { name: 'ViewContent',       prefix: 'vc_',      server: true },
  vslPlay:        { name: 'VSLPlay',           prefix: 'vsl_',     server: false },
  surveyStart:    { name: 'SurveyStart',       prefix: 'ss_',      server: false },
  surveyComplete: { name: 'SurveyComplete',    prefix: 'sc_',      server: true },  // any submit
  lead:           { name: 'Lead',              prefix: 'lead_',    server: true },  // qualified only
  unqualified:    { name: 'SurveyUnqualified', prefix: 'su_',      server: true },
  contact:        { name: 'Contact',           prefix: 'contact_', server: true },  // homepage form
  bookingIntent:  { name: 'BookingIntent',     prefix: 'bi_',      server: false }, // booking pop-up button click (v3 placeholder)
  // No Schedule event at launch (spec v2): Google Calendar booking pages can't
  // redirect back or send a webhook. Bookings are reconciled by hand daily.
  // Optional later: offline upload as Schedule with id sched_<calendarEventId>.
};

// Only these keys may ever be sent to Meta. Never survey answers or free text.
export const ALLOWED_CUSTOM_KEYS = ['content_name', 'content_category', 'content_ids', 'currency', 'value'];
export const STANDARD_EVENTS = ['PageView', 'ViewContent', 'Lead', 'Schedule', 'Contact', 'CompleteRegistration'];
export const SURVEY_CUSTOM_DATA = { content_name: 'assessment_survey', content_category: 'assessment', currency: 'CAD' };
export const LEAD_CUSTOM_DATA = { content_name: 'assessment_lead', content_category: 'assessment', currency: 'CAD' };
