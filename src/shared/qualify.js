// Shared by the browser (fallback) and /api/lead (source of truth).
// ASSUMPTION from the funnel brief §3.3. Alex to confirm which clinic types qualify.
export const CLINIC_TYPES = [
  { id: 'optometry', label: 'Optometry / eye care' },
  { id: 'dental', label: 'Dental' },
  { id: 'allied', label: 'Physio / chiro / allied health' },
  { id: 'medical', label: 'Medical clinic' },
  { id: 'private', label: 'Other private practice' },
  { id: 'none', label: 'Not a clinic' },
];
// Optometry always qualifies. Edit this list to narrow or widen the funnel.
export const SERVED_CLINIC_TYPES = ['optometry', 'dental', 'allied', 'medical', 'private'];

export const ROLES = [
  { id: 'owner', label: 'Owner' },
  { id: 'manager', label: 'Practice / office manager' },
  { id: 'staff', label: 'Front-desk or other staff' },
  { id: 'other', label: 'Other' },
];
export const LOCATIONS = [
  { id: '1', label: '1' },
  { id: '2-5', label: '2–5' },
  { id: '6+', label: '6 or more' },
];
// [Verify list] per the funnel brief.
export const SYSTEMS = ['RevolutionEHR', 'Compulink', 'Optomate', 'Crystal PM', 'OfficeMate', 'Jane', 'Other', 'Paper / none'];
export const BOTTLENECKS = ['Missed calls and booking', 'No-shows and reminders', 'Intake forms and paperwork', 'Recall and patient follow-up', 'Data entry and admin', 'Other'];
export const PROVINCES = ['British Columbia', 'Alberta', 'Saskatchewan', 'Manitoba', 'Ontario', 'Quebec', 'New Brunswick', 'Nova Scotia', 'Prince Edward Island', 'Newfoundland and Labrador', 'Yukon', 'Northwest Territories', 'Nunavut', 'Outside Canada'];

export function qualify({ clinicType, role, locations, province }) {
  if (clinicType === 'none' || !province || province === 'Outside Canada') {
    return { qualified: false, reason: 'not_a_fit', priority: false };
  }
  if (!SERVED_CLINIC_TYPES.includes(clinicType)) return { qualified: false, reason: 'not_a_fit', priority: false };
  if (role !== 'owner' && role !== 'manager') return { qualified: false, reason: 'not_decision_maker', priority: false };
  return { qualified: true, reason: 'qualified', priority: locations === '6+' };
}
