import { ArrowDown, ShieldCheck } from 'lucide-react';
import LazyScene from '../components/fx/LazyScene.jsx';
import BookButton from '../components/BookButton.jsx';
import WordCycle from '../components/fx/WordCycle.jsx';
import WorkflowConsole from '../components/fx/WorkflowConsole.jsx';
import Marquee from '../components/fx/Marquee.jsx';

const AUTOMATIONS = ['24/7 booking assistant', 'Missed-call text-back', 'Online intake forms', 'Recall reminders', 'No-show follow-up', 'Daily admin reports', 'Data entry between systems'];
const PROOF = [['15 min', 'free assessment call'], ['$0', 'until results are proven'], ['24/7', 'patients can book']];

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 md:pt-36">
      <LazyScene
        scene="ascii"
        minWidth={768}
        colors={['#10283a', '#3f6f93', '#6e9dc0', '#cfe3f2']}
        shape="horizon"
        characters=" .:-=+*#%@"
        cellSize={15}
        density={0.85}
        glyphOpacity={0.5}
        gradientOpacity={0.28}
        glow={0.15}
        flicker={0.15}
        grain={0.05}
        flow={0.4}
        speed={0.7}
        mouseInteraction
        clickEffect="wave"
        intro
        fallback={<div className="hero-static absolute inset-0" />}
      />
      <div className="hero-scrim pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-12 sm:px-8 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
        <div>
          <p className="tag rise"><span className="pulse-dot" aria-hidden="true" />Zero-risk guarantee &middot; Built in Canada</p>
          <h1 className="rise rise-2 mt-6 text-[2.35rem] font-bold leading-[1.04] text-fg sm:text-6xl lg:text-[4rem]">
            If we don&rsquo;t get you <span className="text-accent-strong">10&nbsp;clients in 15&nbsp;days</span>, you pay nothing. <span className="text-gradient">Zero-risk.</span>
          </h1>
          <p className="rise rise-3 mt-6 max-w-xl text-lg leading-relaxed text-fg-2">
            AI automation for{' '}
            <WordCycle words={['optometry', 'dental', 'physio', 'chiropractic']} className="rounded-md bg-accent/15 px-1.5 font-semibold text-accent-strong" />{' '}
            clinics across Canada: 24/7 booking, intake forms, patient outreach and admin.
          </p>
          <div className="rise rise-4 mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <BookButton size="lg" />
            <a href="/#services" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-fg/80 hover:text-fg">
              See what we automate <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
          <p className="rise rise-4 mt-3 flex items-start gap-2 text-sm text-muted">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
            <span>Free 15-minute call. The guarantee is agreed in writing before we start. <a href="/terms#s4" className="underline underline-offset-4 hover:text-fg">Terms</a></span>
          </p>
          <dl className="rise rise-5 mt-10 grid max-w-lg grid-cols-3 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {PROOF.map(([n, l]) => (
              <div key={l} className="flex flex-col bg-ink/85 px-4 py-3">
                <dt className="order-2 mt-0.5 text-xs leading-snug text-muted">{l}</dt>
                <dd className="order-1 font-mono text-xl text-fg">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rise rise-3 relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="hero-orb" aria-hidden="true" />
          <WorkflowConsole />
        </div>
      </div>
      <div className="relative mx-auto max-w-6xl px-5 pb-8 sm:px-8">
        <p className="sr-only">What we automate:</p>
        <Marquee items={AUTOMATIONS} />
      </div>
    </section>
  );
}