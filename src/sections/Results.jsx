import { useRef, useState } from 'react';
import { Factory, Clock, Lock, Scale, Users, KeyRound } from 'lucide-react';
import CountUp from '../components/reactbits/CountUp/CountUp.jsx';
import Counter from '../components/reactbits/Counter/Counter.jsx';
import ElasticSlider from '../components/reactbits/ElasticSlider/ElasticSlider.jsx';
import FadeContent from '../components/reactbits/FadeContent/FadeContent.jsx';
import AnimatedContent from '../components/reactbits/AnimatedContent/AnimatedContent.jsx';
import LazyScene from '../components/fx/LazyScene.jsx';

const SHARE = 0.5; // estimate: half of repetitive admin automated

function Calculator() {
  const [hours, setHours] = useState(15);
  const [rate, setRate] = useState(28);
  const savedWeek = hours * SHARE;
  const yearly = Math.round(savedWeek * rate * 48);
  return (
    <div className="card card-solid p-6 sm:p-8">
      <h3 className="text-xl font-semibold text-fg">Estimate your clinic’s savings</h3>
      <p className="mt-1 text-sm text-muted">Move the sliders to match your front desk.</p>
      <div className="mt-6 space-y-6">
        <div>
          <div className="flex justify-between text-sm"><span className="text-fg/90">Admin hours per week</span><b className="text-accent-strong">{hours} h</b></div>
          <div className="mt-2 text-accent"><ElasticSlider value={hours} onChange={setHours} startingValue={2} maxValue={60} isStepped stepSize={1} leftIcon={null} rightIcon={null} valuePosition="none" thumb maxStretch={10} bounce={0.15} rangeColor="#6e9dc0" ariaLabel="Admin hours per week" /></div>
        </div>
        <div>
          <div className="flex justify-between text-sm"><span className="text-fg/90">Staff cost per hour</span><b className="text-accent-strong">${rate}</b></div>
          <div className="mt-2 text-accent"><ElasticSlider value={rate} onChange={setRate} startingValue={18} maxValue={60} isStepped stepSize={1} leftIcon={null} rightIcon={null} valuePosition="none" thumb maxStretch={10} bounce={0.15} rangeColor="#6e9dc0" ariaLabel="Staff cost per hour in Canadian dollars" /></div>
        </div>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4" aria-live="polite">
        <div className="rounded-xl bg-ink/70 p-4">
          <span className="text-xs uppercase tracking-wider text-muted">Hours back / week</span>
          <div className="mt-1 font-display text-3xl font-bold text-fg"><Counter value={savedWeek} decimals={1} fontSize={30} locale="en-CA" motionBlur={false} intro={false} duration={0.35} /></div>
        </div>
        <div className="rounded-xl bg-ink/70 p-4">
          <span className="text-xs uppercase tracking-wider text-muted">Value / year (CAD)</span>
          <div className="mt-1 font-display text-3xl font-bold text-fg"><Counter value={yearly} prefix="$" fontSize={30} locale="en-CA" motionBlur={false} intro={false} duration={0.35} /></div>
        </div>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">Estimate only. Assumes half of these hours are automated over 48 working weeks. Your real number comes from the free assessment.</p>
    </div>
  );
}

const TRUST = [
  { icon: KeyRound, title: 'Your data, your accounts', text: 'Everything runs in accounts your clinic owns. Leave any time and keep it all.' },
  { icon: Scale, title: 'PIPEDA & Canadian privacy law', text: 'We work with each clinic to meet PIPEDA and provincial privacy requirements. How data is handled, and where it is stored, is agreed in writing first.' },
  { icon: Users, title: 'Staff stay in charge', text: 'Clinical or unusual questions go straight to your team. Nothing is sent without your approval.' },
  { icon: Lock, title: 'Least access needed', text: 'We only request the access a task requires, and remove it at handover.' },
];

export default function Results() {
  // The laser beam splashes onto the top edge of this block (surfaceRef).
  const proofRef = useRef(null);
  return (
    <section id="results" className="relative isolate overflow-hidden" aria-labelledby="results-title">
      <LazyScene
        scene="laser"
        minWidth={1024}
        surfaceRef={proofRef}
        beamPosition={0.72}
        color="#6e9dc0"
        intensity={1.25}
        beamWidth={1.2}
        flare={1.1}
        spread={1.2}
        fog={0.12}
        dust={0.8}
        streaks={1}
        dots={0.5}
        pulse={0.8}
        speed={0.9}
        mouseInteraction={false}
        intro
        dpr={1.25}
        fallback={<div className="laser-static absolute inset-0" />}
      />
      <div className="results-scrim pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="section relative z-10">
      <FadeContent duration={0.6}>
        <span className="eyebrow eyebrow--ice">Results</span>
        <h2 id="results-title" className="h2 max-w-3xl">Proven on real paperwork.</h2>
      </FadeContent>
      <div ref={proofRef} className="proof-block mt-20 grid gap-6 pt-6 lg:mt-28 lg:grid-cols-2">
        <AnimatedContent distance={24} duration={0.7} className="card card-solid relative overflow-hidden p-6 sm:p-8">
          <div className="absolute -right-16 -top-16 size-56 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
          <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-xs text-muted"><Factory className="size-3.5" aria-hidden="true" />Case study · paper manufacturer</span>
          <div className="mt-6 flex items-end gap-2 font-display font-bold text-fg">
            <CountUp to={75} duration={1.6} className="text-7xl leading-none sm:text-8xl" />
            <span className="pb-2 text-4xl text-accent-strong sm:text-5xl">%</span>
          </div>
          <p className="mt-2 text-lg text-fg">less manual processing time</p>
          <div className="mt-8 flex items-center gap-4 rounded-xl bg-ink/70 p-4">
            <Clock className="size-6 text-accent" aria-hidden="true" />
            <div className="flex items-baseline gap-3 font-display">
              <span className="text-2xl text-muted line-through decoration-rose-400/70">12 h</span>
              <span className="text-muted">→</span>
              <span className="text-3xl font-bold text-fg">3 h</span>
              <span className="text-sm text-muted">per week</span>
            </div>
          </div>
          <p className="mt-6 leading-relaxed text-muted">We automated a paper manufacturer’s repetitive manual processing. Clinics run on the same kind of forms and records, so the same approach applies. Results vary.</p>
        </AnimatedContent>
        <Calculator />
      </div>
      <div id="trust" className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TRUST.map(({ icon: Icon, title, text }) => (
          <div key={title} className="card card-solid p-6">
            <Icon className="size-6 text-accent" aria-hidden="true" />
            <h3 className="mt-4 text-lg font-semibold text-fg">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>
      </div>
    </section>
  );
}
