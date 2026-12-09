import { useRef, useState } from 'react';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { CLINIC_TYPES, ROLES, LOCATIONS, SYSTEMS, BOTTLENECKS, PROVINCES, qualify } from '../shared/qualify.js';
import { track, uuid } from '../analytics.js';
import { SURVEY_CUSTOM_DATA, LEAD_CUSTOM_DATA } from '../tracking/events.js';
import { getAttribution, getConsent, metaIds } from '../tracking/consent.js';
import { FORM_ENDPOINT } from '../config.js';

// OPTIONAL prep survey shown beside the calendar on /assessment/book.
// It never blocks, gates or redirects booking: on submit it saves the answers
// (/api/lead + email alert), fires the tracking placeholders and shows a
// thank-you in place. Qualification is only a tag for Alex now.
const lbl = (list, id) => list.find(x => x.id === id)?.label || id || '';
const CHOOSE = 'Choose\u2026';

function Select({ label, value, onChange, options, required = false }) {
  return (
    <label className="label">
      {label}{!required && <span className="font-normal text-muted"> (optional)</span>}
      <select className="field" required={required} value={value} onChange={e => onChange(e.target.value)}>
        <option value="">{CHOOSE}</option>
        {options.map(([id, text]) => <option key={id} value={id}>{text}</option>)}
      </select>
    </label>
  );
}

export default function IntakeForm() {
  const [a, setA] = useState({ firstName: '', email: '', phone: '', clinicType: '', role: '', locations: '', system: '', bottleneck: '', province: '', contactConsent: false, website: '' });
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const started = useRef(false);
  const set = k => v => setA(s => ({ ...s, [k]: v }));
  const onFocus = () => { if (!started.current) { started.current = true; track('surveyStart', { content_name: 'assessment_survey' }); } };

  async function submit(e) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    setSending(true);
    const leadId = uuid();
    const consent = getConsent();
    const payload = { ...a, leadId, event_id: `lead_${leadId}`, ua: navigator.userAgent, trackingConsent: consent, attribution: consent === 'granted' ? getAttribution() || {} : {}, pageUrl: window.location.href, ...(consent === 'granted' ? metaIds() : {}) };
    let result;
    try {
      // /api/lead sends the Conversions API copies (awaited) BEFORE it responds.
      const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(String(res.status));
      result = await res.json();
    } catch {
      result = { ...qualify(a), leadId }; // static preview / API down: decide locally
    }
    fetch(FORM_ENDPOINT, {
      method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: `${result.qualified ? (result.priority ? 'PRIORITY prep survey' : 'Prep survey') : 'Prep survey (not a fit)'}: ${a.firstName}, ${lbl(CLINIC_TYPES, a.clinicType)}`,
        _template: 'table', _captcha: 'false',
        Result: result.reason, 'Lead ID': result.leadId, Clinic: lbl(CLINIC_TYPES, a.clinicType), Role: lbl(ROLES, a.role), Locations: a.locations,
        System: a.system, Bottleneck: a.bottleneck, 'First name': a.firstName, email: a.email, Phone: a.phone, Province: a.province,
        'Contact consent': a.contactConsent ? 'Yes' : 'No', Source: JSON.stringify(payload.attribution || {}),
      }),
    }).catch(() => {});
    // Browser Pixel copies, same event_id as the server copies (deduplicated by Meta).
    track('surveyComplete', SURVEY_CUSTOM_DATA, result.leadId);
    if (result.qualified) track('lead', LEAD_CUSTOM_DATA, result.leadId);
    else track('unqualified', SURVEY_CUSTOM_DATA, result.leadId);
    try { sessionStorage.setItem('astra_lead', JSON.stringify({ leadId: result.leadId, name: a.firstName })); } catch { /* ignore */ }
    setSending(false);
    setDone(true);
  }

  if (done) {
    return (
      <div role="status" className="card p-6">
        <CheckCircle2 className="size-7 text-emerald-300" aria-hidden="true" />
        <h2 className="mt-3 text-xl font-semibold text-fg">Thanks{a.firstName ? `, ${a.firstName}` : ''}. We&rsquo;ll prep for your call.</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">If you haven&rsquo;t picked a time yet, choose one on the calendar. Please book with the same email ({a.email}) so we can match your answers.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} onFocus={onFocus} className="card p-5 sm:p-6" aria-labelledby="prep-title">
      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-strong">Optional &middot; about 1 minute</p>
      <h2 id="prep-title" className="mt-2 text-xl font-semibold leading-snug text-fg">Optional: tell us about your clinic so we can prep</h2>
      <p className="mt-1.5 text-sm text-muted">Skip it if you like. Booking works without it.</p>
      <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <Select label="Clinic type" required value={a.clinicType} onChange={set('clinicType')} options={CLINIC_TYPES.map(c => [c.id, c.label])} />
        <Select label="Your role" required value={a.role} onChange={set('role')} options={ROLES.map(r => [r.id, r.label])} />
        <Select label="Locations" value={a.locations} onChange={set('locations')} options={LOCATIONS.map(l => [l.id, l.label])} />
        <Select label="Booking system" value={a.system} onChange={set('system')} options={SYSTEMS.map(s => [s, s])} />
        <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2"><Select label="Biggest admin bottleneck" value={a.bottleneck} onChange={set('bottleneck')} options={BOTTLENECKS.map(b => [b, b])} /></div>
        <label className="label">First name<input className="field" required maxLength={60} autoComplete="given-name" value={a.firstName} onChange={e => set('firstName')(e.target.value)} /></label>
        <label className="label">Work email<input className="field" type="email" required maxLength={254} autoComplete="email" value={a.email} onChange={e => set('email')(e.target.value)} /></label>
        <label className="label">Mobile phone<span className="font-normal text-muted"> (optional)</span><input className="field" type="tel" maxLength={30} autoComplete="tel" value={a.phone} onChange={e => set('phone')(e.target.value)} /></label>
        <label className="label">Province<select className="field" required value={a.province} onChange={e => set('province')(e.target.value)}><option value="" disabled>Choose…</option>{PROVINCES.map(p => <option key={p}>{p}</option>)}</select></label>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" value={a.website} onChange={e => set('website')(e.target.value)} />
      <label className="mt-4 flex items-start gap-3 text-xs leading-relaxed text-muted">
        <input type="checkbox" required checked={a.contactConsent} onChange={e => set('contactConsent')(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-[#6e9dc0]" />
        <span>I agree to be contacted by Astra AI Automation by email, text and phone about my assessment. I can unsubscribe at any time. <a href="/privacy" target="_blank" rel="noopener" className="text-accent-strong underline">Privacy policy</a></span>
      </label>
      <button type="submit" disabled={sending} className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-accent/60 bg-accent/10 px-6 text-sm font-semibold text-fg transition hover:bg-accent/20 disabled:opacity-60">
        {sending ? <><Loader2 className="size-4 animate-spin" aria-hidden="true" />Sending{'\u2026'}</> : 'Send my answers'}
      </button>
      <p className="mt-3 text-center text-xs text-muted">Business details only. Please don&rsquo;t share patient information.</p>
    </form>
  );
}