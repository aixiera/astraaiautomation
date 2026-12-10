import { useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, Mail, Send } from 'lucide-react';
import Stepper, { Step } from '../components/reactbits/Stepper/Stepper.jsx';
import FadeContent from '../components/reactbits/FadeContent/FadeContent.jsx';
import BookButton from '../components/BookButton.jsx';
import Picture from '../components/Picture.jsx';
import { CONTACT_EMAIL, FORM_ENDPOINT } from '../config.js';
import { track } from '../analytics.js';

const TYPES = ['Optometry', 'Dental', 'Physiotherapy', 'Chiropractic', 'Other clinic'];
const NEEDS = ['Missed calls & booking', 'Intake & forms', 'Recalls & reminders', 'Admin data entry', 'Not sure yet'];
const EMPTY = { clinicType: 'Optometry', need: 'Missed calls & booking', name: '', clinic: '', email: '', phone: '', message: '', consent: false, _honey: '' };

function Chip({ active, children, onClick }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`rounded-full border px-4 py-2 text-sm transition ${active ? 'border-accent bg-accent text-[#061018]' : 'border-line bg-ink/60 text-fg/85 hover:border-accent/60'}`}>
      {children}
    </button>
  );
}

export default function Contact({ navigate }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle');
  const formRef = useRef(null);
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  async function submit(e) {
    e.preventDefault();
    if (!formRef.current.reportValidity()) return;
    if (form._honey) return;
    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `Free assessment request: ${form.clinic} (${form.clinicType})`,
          _template: 'table',
          _captcha: 'false',
          'Clinic type': form.clinicType, 'Main need': form.need, Name: form.name, Clinic: form.clinic,
          email: form.email, Phone: form.phone || '-', Message: form.message || '-', Consent: 'Yes',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) === 'false') throw new Error(data.message || 'failed');
      track('contact', { content_name: 'homepage_contact_form', content_category: 'assessment' });
      setForm(EMPTY); setStep(1); setStatus('idle');
      navigate('/thank-you?source=form');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="grid gap-10 lg:grid-cols-2">
        <FadeContent duration={0.6}>
          <span className="eyebrow">Contact</span>
          <h2 id="contact-title" className="h2">Get your free AI opportunity assessment.</h2>
          <p className="lead">In 15 minutes we find where your clinic loses the most time and what automating it would be worth. No cost, no obligation.</p>
          <div className="mt-8 flex flex-col gap-4">
            <BookButton size="lg" className="self-start" />
            <a href={`mailto:${CONTACT_EMAIL}?subject=Free%20assessment`} className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg"><Mail className="size-4" aria-hidden="true" />Prefer email? {CONTACT_EMAIL}</a>
          </div>
          <p className="mt-8 text-sm text-muted">Rather send details first? Use the short form. Please don’t include patient health information.</p>
          <figure className="mt-8 flex max-w-sm items-center gap-4 rounded-2xl border border-line bg-panel/50 p-3 pr-5">
            <div className="aspect-[4/5] w-28 shrink-0 overflow-hidden rounded-xl border border-line sm:w-32">
              <Picture name="kairui-kneeling" widths={[480, 800]} width={800} height={1000} sizes="128px"
                alt="Kairui, founder of Astra AI Automation, kneeling in a navy suit and gold tie" className="h-full w-full object-cover object-top" />
            </div>
            <figcaption className="text-sm leading-relaxed text-fg-2"><span className="font-semibold text-fg">Your call is with Kairui,</span> the founder of Astra AI Automation.</figcaption>
          </figure>
        </FadeContent>

        <form ref={formRef} onSubmit={submit} className="card p-6 sm:p-8" noValidate={false}>
          <h3 className="text-xl font-semibold text-fg">Tell us about your clinic</h3>
          <p className="mt-1 text-sm text-muted">Step {step} of 3 · takes under a minute</p>
          <div className="mt-5">
            <Stepper step={step} onStepChange={setStep} showFooter={false} theme="dark" frame={false} width="100%" accentColor="#6e9dc0" transition="fade" disableStepIndicators>
              <Step title="Clinic">
                <fieldset>
                  <legend className="label">Clinic type</legend>
                  <div className="mt-3 flex flex-wrap gap-2">{TYPES.map(t => <Chip key={t} active={form.clinicType === t} onClick={() => set('clinicType', t)}>{t}</Chip>)}</div>
                </fieldset>
                <fieldset className="mt-6">
                  <legend className="label">What takes the most time?</legend>
                  <div className="mt-3 flex flex-wrap gap-2">{NEEDS.map(t => <Chip key={t} active={form.need === t} onClick={() => set('need', t)}>{t}</Chip>)}</div>
                </fieldset>
                <button type="button" onClick={() => setStep(2)} className="mt-7 inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-semibold text-ink hover:bg-white">Continue <ArrowRight className="size-4" aria-hidden="true" /></button>
              </Step>
              <Step title="Details">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="label">Your name<input className="field" required maxLength={80} autoComplete="name" value={form.name} onChange={e => set('name', e.target.value)} /></label>
                  <label className="label">Clinic name<input className="field" required maxLength={120} autoComplete="organization" value={form.clinic} onChange={e => set('clinic', e.target.value)} /></label>
                  <label className="label">Work email<input className="field" type="email" required maxLength={254} autoComplete="email" value={form.email} onChange={e => set('email', e.target.value)} /></label>
                  <label className="label">Phone <span className="text-muted">(optional)</span><input className="field" type="tel" maxLength={30} autoComplete="tel" value={form.phone} onChange={e => set('phone', e.target.value)} /></label>
                </div>
                <div className="hidden" aria-hidden="true"><input tabIndex={-1} autoComplete="off" value={form._honey} onChange={e => set('_honey', e.target.value)} /></div>
                <div className="mt-7 flex items-center gap-3">
                  <button type="button" onClick={() => setStep(1)} className="inline-flex items-center gap-1.5 px-3 py-3 text-sm text-muted hover:text-fg"><ArrowLeft className="size-4" aria-hidden="true" />Back</button>
                  <button type="button" onClick={() => formRef.current.reportValidity() && setStep(3)} className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-semibold text-ink hover:bg-white">Continue <ArrowRight className="size-4" aria-hidden="true" /></button>
                </div>
              </Step>
              <Step title="Send">
                <label className="label">Anything else? <span className="text-muted">(optional)</span><textarea className="field min-h-24" maxLength={1000} value={form.message} onChange={e => set('message', e.target.value)} placeholder="e.g. We miss about 20 calls a week after 5 pm." /></label>
                <label className="mt-4 flex items-start gap-3 text-sm text-muted">
                  <input type="checkbox" required checked={form.consent} onChange={e => set('consent', e.target.checked)} className="mt-1 size-4 accent-[#6e9dc0]" />
                  <span>I agree to be contacted about this request. See our <a href="/privacy" className="text-accent-strong underline">privacy policy</a>.</span>
                </label>
                {status === 'error' && <p role="alert" className="mt-4 rounded-xl border border-rose-400/40 bg-rose-500/10 p-3 text-sm text-rose-200">Couldn’t send right now. Please email {CONTACT_EMAIL} or use the booking button.</p>}
                <div className="mt-7 flex items-center gap-3">
                  <button type="button" onClick={() => setStep(2)} className="inline-flex items-center gap-1.5 px-3 py-3 text-sm text-muted hover:text-fg"><ArrowLeft className="size-4" aria-hidden="true" />Back</button>
                  <button type="submit" disabled={status === 'sending'} className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-[#061018] hover:bg-accent-strong disabled:opacity-60">{status === 'sending' ? 'Sending…' : 'Send request'} <Send className="size-4" aria-hidden="true" /></button>
                </div>
              </Step>
            </Stepper>
          </div>
        </form>
      </div>
    </section>
  );
}
