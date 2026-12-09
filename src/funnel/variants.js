// Headline + call-out swap by utm_content (funnel brief §3.1).
const VARIANTS = {
  c01: { h1: '12 hours a week of manual work down to 3.' },
  c02: { h1: 'A free AI assessment. 10 booked new patients in 15 days or your $1,000 back.' },
  c03: { h1: 'Less admin for your front desk. Built for optometry clinics.', callout: 'For optometry clinic owners' },
  c04: { h1: 'Stop retyping intake forms. Automate the admin.' },
};
const DEFAULT = { h1: 'Free AI opportunity assessment for your clinic.', callout: 'For optometry and clinic owners in Canada' };

export function getVariant(search = typeof window !== 'undefined' ? window.location.search : '') {
  const content = (new URLSearchParams(search).get('utm_content') || '').toLowerCase();
  const key = (content.match(/^c0[1-4]/) || [])[0];
  return { ...DEFAULT, ...(VARIANTS[key] || {}), key: key || 'default', content };
}
