import { useEffect, useRef, useState } from 'react';
import { X, ArrowLeft, Loader2 } from 'lucide-react';
import { CLINIC_TYPES, ROLES, LOCATIONS, SYSTEMS, BOTTLENECKS, PROVINCES, qualify } from '../shared/qualify.js';
import { track, uuid } from '../analytics.js';
import { SURVEY_CUSTOM_DATA, LEAD_CUSTOM_DATA } from '../tracking/events.js';
import { getAttribution, getConsent, metaIds } from '../tracking/consent.js';
import { FORM_ENDPOINT, BOOKING_READY, BOOKING_URL } from '../config.js';

const QUESTIONS = [
  { key: 'clinicType', q: 'What type of clinic do you run?', options: CLINIC_TYPES.map(c => [c.id, c.label]) },
  { key: 'role', q: 'What is your role?', options: ROLES.map(r => [r.id, r.label]) },
  { key: 'locations', q: 'How many locations?', options: LOCATIONS.map(l => [l.id, l.label]) },
  { key: 'system', q: 'Which booking or practice system do you use?', options: SYSTEMS.map(s => [s, s]) },
  { key: 'bottleneck', q: 'What is your biggest admin bottleneck?', options: BOTTLENECKS.map(b => [b, b]) },
];
const label = (key, id) => QUESTIONS.find(q => q.key === key)?.options.find(o => o[0] === id)?.[1] || id;

export default function Survey({ open, onClose, navigate }) {
  const [i, setI] = useState(0);
  const [a, setA] = useState({ firstName: '', email: '', phone: '', province: 'British Columbia', contactConsent: false, website: '' });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const started = useRef(false);
  const dialog = useRef(null);
  const total = QUESTIONS.length + 1;

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    if (!started.current) { started.current = true; track('surveyStart', { content_name: 'assessment_survey' }); }
    dialog.current?.focus();
    const onKey = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);
  if (!open) return null;

  const pick = (key, value) => { setA(s => ({ ...s, [key]: value })); setI(n => n + 1); };
  const set = (k, v) => setA(s => ({ ...s, [k]: v }));

  async function submit(e) {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    setSending(true); setError('');
    const leadId = uuid();
    const consent = getConsent();
    const payload = { ...a, leadId, event_id: `lead_${leadId}`, ua: navigator.userAgent, trackingConsent: consent, attribution: consent === 'granted' ? getAttribution() || {} : {}, pageUrl: window.location.href, ...(consent === 'granted' ? metaIds() : {}) };
    let result;
    try {
      const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error(String(res.status));
      result = await res.json();
    } catch {
      const local = qualify(a); // static preview / API down: decide locally
      result = { ...local, leadId, redirectUrl: local.qualified ? null : `/assessment/thanks?r=${local.reason === 'not_decision_maker' ? 'role' : 'fit'}` };
    }
    // Email alert to Alex (works without any backend; FormSubmit activation needed once).
    fetch(FORM_ENDPOINT, {
      method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        _subject: `${result.qualified ? (result.priority ? 'PRIORITY lead' : 'Qualified lead') : 'Survey (unqualified)'}: ${a.firstName}, ${label('clinicType', a.clinicType)}`,
        _template: 'table', _captcha: 'false',
        Result: result.reason, 'Lead ID': result.leadId, Clinic: label('clinicType', a.clinicType), Role: label('role', a.role), Locations: a.locations,
        System: a.system, Bottleneck: a.bottleneck, 'First name': a.firstName, email: a.email, Phone: a.phone, Province: a.province,
        'Contact consent': a.contactConsent ? 'Yes' : 'No', Source: JSON.stringify(payload.attribution || {}),
      }),
    }).catch(() => {});
    // Browser events, same event_id as the server copies /api/lead already sent.
    track('surveyComplete', SURVEY_CUSTOM_DATA, result.leadId);
    try { sessionStorage.setItem('astra_lead', JSON.stringify({ leadId: result.leadId, name: a.firstName })); } catch { /* ignore */ }
    if (result.qualified) {
      track('lead', LEAD_CUSTOM_DATA, result.leadId);
      const target = result.redirectUrl || (BOOKING_READY ? BOOKING_URL : null);
      if (target) {
        // Let the Pixel hand off (~500 ms), then same-tab redirect to Google Calendar.
        await new Promise(r => setTimeout(r, 500));
        window.location.assign(target);
        return;
      }
      setSending(false); onClose(); navigate('/assessment/book');
      return;
    }
    track('unqualified', SURVEY_CUSTOM_DATA, result.leadId);
    setSending(false);
    onClose();
    navigate(result.redirectUrl || '/assessment/thanks?r=fit');
  }

  const q = QUESTIONS[i];
  return (
    <div ref={dialog} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Free assessment survey" className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-ink outline-none">
      <div className="sticky top-0 z-10 bg-ink/95 px-5 pt-4 backdrop-blur">
        <div className="mx-auto flex max-w-xl items-center justify-between">
          <button onClick={() => (i ? setI(i - 1) : onClose())} className="inline-flex items-center gap-1.5 rounded-full px-2 py-2 text-sm text-muted hover:text-fg" aria-label="Back"><ArrowLeft className="size-4" aria-hidden="true" />Back</button>
          <span className="text-sm text-muted">{Math.min(i + 1, total)} / {total}</span>
          <button onClick={onClose} className="rounded-full p-2 text-muted hover:text-fg" aria-label="Close survey"><X className="size-5" aria-hidden="true" /></button>
        </div>
        <div className="mx-auto mt-3 h-1.5 max-w-xl overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-accent transition-all" style={{ width: `${(i / total) * 100}%` }} /></div>
      </div>
      <div className="mx-auto w-full max-w-xl flex-1 px-5 py-10">
        {q ? (
          <fieldset key={q.key}>
            <legend className="font-display text-2xl font-semibold text-fg sm:text-3xl">{q.q}</legend>
            <div className="mt-8 grid gap-3">
              {q.options.map(([id, text]) => (
                <button key={id} type="button" onClick={() => pick(q.key, id)}
                  className={`min-h-14 rounded-2xl border px-5 py-4 text-left text-base transition ${a[q.key] === id ? 'border-accent bg-accent/15 text-fg' : 'border-line bg-panel text-fg/90 hover:border-accent/70'}`}>{text}</button>
              ))}
            </div>
          </fieldset>
        ) : (
          <form onSubmit={submit} noValidate={false}>
            <h2 className="font-display text-2xl font-semibold text-fg sm:text-3xl">Where should we send your assessment times?</h2>
            <div className="mt-8 grid gap-4">
              <label className="label">First name<input className="field" required maxLength={60} autoComplete="given-name" value={a.firstName} onChange={e => set('firstName', e.target.value)} /></label>
              <label className="label">Work email<input className="field" type="email" required maxLength={254} autoComplete="email" value={a.email} onChange={e => set('email', e.target.value)} /></label>
              <label className="label">Mobile phone<input className="field" type="tel" required maxLength={30} autoComplete="tel" value={a.phone} onChange={e => set('phone', e.target.value)} /></label>
              <label className="label">Province<select className="field" required value={a.province} onChange={e => set('province', e.target.value)}>{PROVINCES.map(p => <option key={p}>{p}</option>)}</select></label>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" value={a.website} onChange={e => set('website', e.target.value)} />
              <label className="flex items-start gap-3 text-sm leading-relaxed text-muted">
                <input type="checkbox" required checked={a.contactConsent} onChange={e => set('contactConsent', e.target.checked)} className="mt-1 size-5 shrink-0 accent-[#6e9dc0]" />
                <span>I agree to be contacted by Astra AI Automation by email, text and phone about my assessment. I can unsubscribe at any time. <a href="/privacy" target="_blank" className="text-accent-strong underline">Privacy policy</a></span>
              </label>
            </div>
            {error && <p role="alert" className="mt-4 text-sm text-rose-300">{error}</p>}
            <button type="submit" disabled={sending} className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-base font-semibold text-[#061018] hover:bg-accent-strong disabled:opacity-60">
              {sending ? <><Loader2 className="size-5 animate-spin" aria-hidden="true" />Checking your answers…</> : 'See available times'}
            </button>
            <p className="mt-3 text-center text-xs text-muted">Business details only. Please don’t share patient information.</p>
          </form>
        )}
      </div>
    </div>
  );
}
