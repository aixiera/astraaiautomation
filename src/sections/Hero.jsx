import { ArrowDown, Check, PhoneMissed, MessageSquareText, MapPin } from 'lucide-react';
import SplitText from '../components/reactbits/SplitText/SplitText.jsx';
import RotatingText from '../components/reactbits/RotatingText/RotatingText.jsx';
import GradientText from '../components/reactbits/GradientText/GradientText.jsx';
import AnimatedContent from '../components/reactbits/AnimatedContent/AnimatedContent.jsx';
import TiltedCard from '../components/reactbits/TiltedCard/TiltedCard.jsx';
import GlassSurface from '../components/reactbits/GlassSurface/GlassSurface.jsx';
import LazyBackground from '../components/LazyBackground.jsx';
import BookButton from '../components/BookButton.jsx';
import useReducedMotion from '../hooks/useReducedMotion.js';

function ChatDemo() {
  return (
    <div className="relative flex h-full w-full flex-col justify-center rounded-3xl border border-line bg-panel/90 p-5 text-left shadow-2xl shadow-black/50 sm:p-6">
      <div className="mb-4 flex items-center justify-between text-xs text-muted">
        <span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-emerald-400" />Clinic website assistant</span>
        <span>Tue · 9:42 pm</span>
      </div>
      <div className="space-y-3 text-sm">
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-accent/90 px-4 py-2.5 text-[#061018]">Hi, can I book an eye exam for my son this week?</p>
        <p className="w-fit max-w-[88%] rounded-2xl rounded-bl-md bg-panel-2 px-4 py-2.5 text-fg">Yes! Dr. Lee has Thursday 3:30 pm or Friday 10:00 am. Which works?</p>
        <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-accent/90 px-4 py-2.5 text-[#061018]">Thursday please.</p>
        <p className="w-fit max-w-[88%] rounded-2xl rounded-bl-md bg-panel-2 px-4 py-2.5 text-fg">Booked. I’ve emailed the intake form and a reminder for Wednesday.</p>
      </div>
      <p className="mt-4 text-[11px] uppercase tracking-[0.16em] text-muted/80">Illustrative example</p>
    </div>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 md:pt-40">
      <LazyBackground
        type="aurora"
        colorStops={['#3f6f93', '#6e9dc0', '#1b2d3d']}
        amplitude={0.9}
        blend={0.6}
        speed={0.4}
        opacity={0.55}
        mouseInteraction={false}
        intro={false}
        dpr={1}
        fallback="radial-gradient(80% 60% at 50% 0%, rgba(110,157,192,0.28), transparent 70%)"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 sm:px-8 md:pb-24 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <span className="eyebrow rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 normal-case tracking-normal">
            <MapPin className="size-3.5" aria-hidden="true" /> Built in BC for Canadian clinics
          </span>
          <h1 className="text-4xl font-bold leading-[1.05] sm:text-5xl md:text-6xl">
            <SplitText text="Fewer missed calls." tag="span" splitType="words" textAlign="left" duration={0.7} delay={60} className="block" />
            <GradientText colors={['#8fbbdb', '#e6f0f7', '#6e9dc0']} animationSpeed={10} className="!mx-0 block">Less admin.</GradientText>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            AI automation for{' '}
            <RotatingText
              texts={['optometry', 'dental', 'physiotherapy', 'chiropractic', 'other']}
              rotationInterval={2600}
              auto={!reduced}
              splitBy="words"
              mainClassName="!inline-flex !flex-nowrap rounded-lg bg-accent/15 px-2 py-0.5 align-baseline font-semibold text-accent-strong"
            />{' '}
            clinics across Canada. Patients book any time. Your team gets hours back each week.
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <BookButton size="lg" />
            <a href="/#services" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-fg/80 hover:text-fg">
              See what we automate <ArrowDown className="size-4" aria-hidden="true" />
            </a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {['Free 30-minute assessment', 'Pay full price only after results', 'BC PIPA & PIPEDA aligned'].map(t => (
              <li key={t} className="flex items-center gap-2"><Check className="size-4 text-accent" aria-hidden="true" />{t}</li>
            ))}
          </ul>
        </div>
        <AnimatedContent distance={30} duration={0.8} className="relative mx-auto w-full max-w-md">
          <TiltedCard containerHeight="440px" imageHeight="440px" imageWidth="100%" containerWidth="100%" rotateAmplitude={6} scaleOnHover={1.02} showTooltip={false} flipOnClick={false} glare={0.12} shadow={0.25} intro={false} radius={24}>
            <ChatDemo />
          </TiltedCard>
          <div className="absolute -bottom-12 -left-2 sm:-left-12">
            <GlassSurface width={250} height={68} borderRadius={18} refraction={false} backgroundOpacity={0.6} blur={12}>
              <div className="flex items-center gap-3 px-3 text-left">
                <span className="grid size-9 place-items-center rounded-xl bg-rose-500/15 text-rose-300"><PhoneMissed className="size-4" aria-hidden="true" /></span>
                <span className="text-xs leading-snug text-fg"><b className="block text-sm">After-hours call</b>answered, booked, confirmed</span>
              </div>
            </GlassSurface>
          </div>
          <div className="absolute -right-3 -top-5 hidden sm:block">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/90 px-3 py-1.5 text-xs text-fg shadow-lg"><MessageSquareText className="size-3.5 text-accent" aria-hidden="true" />Replies in seconds, 24/7</span>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
