import { useEffect, useMemo, useState } from 'react';
import { CalendarClock, ClipboardList, BellRing, Database, Check, Play } from 'lucide-react';
import FunnelShell from './FunnelShell.jsx';
import Survey from './Survey.jsx';
import { getVariant } from './variants.js';
import { track } from '../analytics.js';
import { VSL_URL, VSL_POSTER } from '../config.js';

const OUTCOMES = [
  [CalendarClock, '24/7 booking bot', 'Patients book and get answers after hours, so fewer calls are missed.'],
  [ClipboardList, 'Intake and forms automation', 'Forms arrive complete and filed. No retyping at the front desk.'],
  [BellRing, 'Patient outreach', 'Recalls and reminders go out on time. Fewer no-shows.'],
  [Database, 'Admin automation', 'Reports and data entry handled, so staff focus on patients.'],
];
const FAQ = [
  ['Is it really free?', 'Yes. The assessment is a free 30-minute call. You leave with a clear view of what to automate first, whether or not you work with us.'],
  ['What does “proven results” mean?', 'Before we build, we agree in writing on one measurable target (for example, admin hours per week) and how it’s measured. You pay the balance only once that target is met.'],
  ['What systems do you work with?', 'We check your booking and practice software on the call. Where a direct connection isn’t possible, we use secure forms or booking links.'],
  ['Is patient data safe?', 'Data stays in accounts your clinic owns. We follow BC PIPA and PIPEDA and agree how information is handled before any work starts.'],
];

function Vsl() {
  const [playing, setPlaying] = useState(false);
  if (!VSL_URL) return null;
  const isMp4 = /\.mp4($|\?)/i.test(VSL_URL);
  const play = () => { setPlaying(true); track('vslPlay', { content_name: 'assessment_vsl' }); };
  return (
    <div className="mx-auto mt-8 aspect-video w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-panel">
      {isMp4 ? (
        <video src={VSL_URL} poster={VSL_POSTER || undefined} controls playsInline preload="metadata" onPlay={() => !playing && play()} className="size-full object-cover" />
      ) : playing ? (
        <iframe src={`${VSL_URL}${VSL_URL.includes('?') ? '&' : '?'}autoplay=1`} title="Astra AI Automation in 90 seconds" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="size-full" />
      ) : (
        <button onClick={play} className="group relative grid size-full place-items-center" aria-label="Play video">
          {VSL_POSTER && <img src={VSL_POSTER} alt="" className="absolute inset-0 size-full object-cover opacity-70" />}
          <span className="relative grid size-20 place-items-center rounded-full bg-accent text-[#061018] shadow-xl transition group-hover:scale-105"><Play className="size-8 translate-x-0.5" aria-hidden="true" /></span>
        </button>
      )}
    </div>
  );
}

export default function Assessment({ navigate }) {
  const v = useMemo(() => getVariant(), []);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    track('viewContent', { content_name: 'assessment_landing', content_category: 'assessment', content_ids: v.content ? [v.content] : undefined });
  }, [v.content]);
  const Cta = ({ className = '' }) => (
    <button onClick={() => setOpen(true)} className={`inline-flex min-h-14 items-center justify-center rounded-full bg-accent px-8 text-lg font-semibold text-[#061018] shadow-[0_10px_40px_-10px_rgba(110,157,192,0.8)] hover:bg-accent-strong ${className}`}>Check availability</button>
  );
  return (
    <FunnelShell callout={v.callout}>
      <section className="mx-auto max-w-3xl px-5 pt-6 text-center">
        <h1 className="text-4xl font-bold leading-tight text-fg sm:text-5xl">{v.h1}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">AI automation for Canadian clinics: 24/7 booking bot, intake and forms automation, patient outreach, admin automation.</p>
        <Vsl />
        <Cta className="mt-8 w-full sm:w-auto" />
        <p className="mt-3 text-sm text-muted">Free 30-minute call · Takes 60 seconds to check</p>
      </section>

      <section className="mx-auto mt-20 max-w-4xl px-5" aria-labelledby="get-title">
        <h2 id="get-title" className="text-center text-3xl font-semibold text-fg">What you get</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {OUTCOMES.map(([Icon, t, d]) => (
            <div key={t} className="card flex gap-4 p-5"><Icon className="mt-0.5 size-6 shrink-0 text-accent" aria-hidden="true" /><div><h3 className="font-semibold text-fg">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></div></div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-5">
        <div className="card relative overflow-hidden p-8 text-center">
          <div className="absolute -top-20 left-1/2 size-60 -translate-x-1/2 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
          <p className="relative font-display text-6xl font-bold text-fg">75%</p>
          <p className="relative mt-3 text-lg text-fg/90">One Astra client cut manual processing time by 75%: 12 hours a week down to 3. Results vary.</p>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-5" aria-labelledby="how-title">
        <h2 id="how-title" className="text-center text-3xl font-semibold text-fg">How it works</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {['Book a free assessment.', 'We map where your clinic loses time and give you a plain plan.', 'You approve, we build, and you pay only once results are proven.'].map((t, n) => (
            <li key={t} className="card p-5"><span className="font-display text-sm font-semibold text-accent">Step {n + 1}</span><p className="mt-2 text-fg/90">{t}</p></li>
          ))}
        </ol>
        <div className="mt-6 rounded-2xl border border-accent/40 bg-accent/10 p-6">
          <h3 className="font-semibold text-fg">The pay-after-results terms, in plain words</h3>
          <ul className="mt-3 space-y-2 text-sm text-fg/85">
            {['We agree on one measurable result and how it’s measured before work starts.', 'We measure after an agreed number of days, together with you.', 'If the result is met, the balance is due. If not, you don’t pay it.', 'Any software costs and deposit are listed upfront in your written plan.'].map(t => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />{t}</li>)}
          </ul>
          <a href="/terms#s4" className="mt-3 inline-block text-sm text-accent-strong underline">Full terms</a>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-5">
        <div className="card flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:text-left">
          <img src="/logo-mark@2x.png" alt="" width="72" height="72" className="size-18 rounded-2xl bg-ink p-2" />
          <div><h2 className="text-xl font-semibold text-fg">Who you’ll talk to</h2><p className="mt-1 text-muted">Alex Bi, founder of Astra AI Automation, based in British Columbia. Alex runs every assessment call personally.</p></div>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-5" aria-labelledby="ffaq-title">
        <h2 id="ffaq-title" className="text-center text-3xl font-semibold text-fg">Questions</h2>
        <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-panel">
          {FAQ.map(([q, a]) => (
            <details key={q} className="group p-5"><summary className="cursor-pointer list-none font-medium text-fg [&::-webkit-details-marker]:hidden">{q}</summary><p className="mt-2 text-sm leading-relaxed text-muted">{a}</p></details>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-5 text-center"><Cta className="w-full sm:w-auto" /></section>
      <Survey open={open} onClose={() => setOpen(false)} navigate={navigate} />
    </FunnelShell>
  );
}
