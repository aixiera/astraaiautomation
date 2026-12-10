import { useEffect, useMemo, useState } from 'react';
import { CalendarClock, ClipboardList, BellRing, Database, Check, Play } from 'lucide-react';
import FunnelShell from './FunnelShell.jsx';
import { getVariant } from './variants.js';
import { track } from '../analytics.js';
import { VSL_URL, VSL_POSTER } from '../config.js';

const OUTCOMES = [
  [CalendarClock, 'Appointment booking customer service bot 24/7', 'Every missed call gets a text back, and every chat message gets a reply, within 60 seconds, day or night. At least 2 new appointments booked by the bot in 14 days, or a full refund.'],
  [ClipboardList, 'Intake and forms data automation', 'No more retyping paperwork by day 7. If your staff still has to retype a single intake form after go-live, you get a full refund.'],
  [BellRing, 'Patient and community outreach', '5 overdue patients back in your chair within 14 days of go-live, or a full refund.'],
  [Database, 'Administrative automation to manage internal data', '5 hours of admin off your front desk every week, starting week 2, or a full refund.'],
];
const FAQ = [
  ['Is it really free?', 'Yes. The assessment is a free 15-minute call. You leave with a clear view of how all four will work in your clinic, whether or not you work with us.'],
  ['What is the 7/14-day guarantee?', 'Live in 7 days. Results in 14. Or a full refund. And you keep everything we built. Each of our four automations has its own promise; the fine print below explains how the guarantee works.'],
  ['What systems do you work with?', 'We check your booking and practice software on the call. Where a direct connection isn’t possible, we use secure forms or booking links.'],
  ['Is patient data safe?', 'Data stays in accounts your clinic owns. We work with each clinic to meet PIPEDA and provincial privacy requirements, and agree how information is handled and where it is stored before any work starts.'],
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
  useEffect(() => {
    track('viewContent', { content_name: 'assessment_landing', content_category: 'assessment', content_ids: v.content ? [v.content] : undefined });
  }, [v.content]);
  const Cta = ({ className = '' }) => (
    <a href="/assessment/book" className={`inline-flex min-h-14 items-center justify-center rounded-full bg-accent px-8 text-lg font-semibold text-[#061018] shadow-[0_10px_40px_-10px_rgba(110,157,192,0.8)] hover:bg-accent-strong ${className}`}>Book a free assessment</a>
  );
  return (
    <FunnelShell callout={v.callout}>
      <section className="mx-auto max-w-3xl px-5 pt-6 text-center">
        <h1 className="text-4xl font-bold leading-tight text-fg sm:text-5xl">{v.h1}</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted">AI automation for Canadian clinics: appointment booking customer service bot 24/7, intake and forms data automation, patient and community outreach, and administrative automation to manage internal data.</p>
        <Vsl />
        <Cta className="mt-8 w-full sm:w-auto" />
        <p className="mt-3 text-sm text-muted">Free 15-minute call · Pick a time in under a minute</p>
      </section>

      <section className="mx-auto mt-20 max-w-4xl px-5" aria-labelledby="get-title">
        <h2 id="get-title" className="text-center text-3xl font-semibold text-fg">What you get</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {OUTCOMES.map(([Icon, t, d]) => (
            <div key={t} className="card flex gap-4 p-5"><Icon className="mt-0.5 size-6 shrink-0 text-accent" aria-hidden="true" /><div><h3 className="font-semibold text-fg">{t}</h3><p className="mt-1 text-sm text-muted"><span className="font-semibold text-accent-strong">Result guarantee: </span>{d}</p></div></div>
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
          {['Book a free assessment.', 'We map where your clinic loses time and give you a plain plan.', 'You approve, we build, and you\u2019re live within 7 days.'].map((t, n) => (
            <li key={t} className="card p-5"><span className="font-display text-sm font-semibold text-accent">Step {n + 1}</span><p className="mt-2 text-fg/90">{t}</p></li>
          ))}
        </ol>
        <div className="mt-6 rounded-2xl border border-accent/40 bg-accent/10 p-6">
          <h3 className="font-semibold text-fg">How the guarantee works</h3>
          <ul className="mt-3 space-y-2 text-sm text-fg/85">
            {['The 7-day go-live starts once we have your system access, forms and patient list. Delays on your side pause the clock. The 14-day results window starts at go-live.', 'One full refund per clinic, whichever promise we miss first, paid within 10 business days. You keep the system.', 'Every count comes from your weekly report and your own calendar. "New appointments" means bookings made through our text-back or booking bot.', 'The outreach promise needs an overdue list of 200+ patients (12+ months since last visit). The booking promise is for clinics that miss about 10+ calls a week. The booking promise is also missed if more than 1 in 20 missed calls don\u2019t get an automatic text back within 60 seconds.', 'Texts only go to patients who\u2019ve consented, as Canada\u2019s anti-spam law requires.', 'We guarantee the system works and hits these numbers. Your clinic\u2019s own results beyond that aren\u2019t promised.'].map(t => <li key={t} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />{t}</li>)}
          </ul>
          <a href="/#guarantee" className="mt-3 inline-block text-sm text-accent-strong underline">See the full guarantee</a>
        </div>
      </section>

      <section className="mx-auto mt-16 max-w-3xl px-5">
        <div className="card flex flex-col items-center gap-5 p-6 text-center sm:flex-row sm:text-left">
          <img src="/logo-mark@2x.png" alt="" width="72" height="72" className="size-18 rounded-2xl bg-ink p-2" />
          <div><h2 className="text-xl font-semibold text-fg">Who you’ll talk to</h2><p className="mt-1 text-muted">Kairui Bi, founder of Astra AI Automation, based in Canada. Kairui runs every assessment call personally.</p></div>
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
    </FunnelShell>
  );
}
