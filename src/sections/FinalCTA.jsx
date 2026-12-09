import LazyBackground from '../components/LazyBackground.jsx';
import BookButton from '../components/BookButton.jsx';
import GradientText from '../components/reactbits/GradientText/GradientText.jsx';
import { CONTACT_EMAIL } from '../config.js';

export default function FinalCTA() {
  return (
    <section className="relative isolate mx-auto my-10 max-w-6xl overflow-hidden rounded-[32px] border border-line px-6 py-20 text-center sm:mx-8 sm:px-12 md:py-28 xl:mx-auto">
      <LazyBackground type="silk" color="#2c4a63" sheenColor="#9cc3e0" speed={2.5} scale={1} noiseIntensity={1.2} mouseInteraction={false} clickRipple={false} intro={false} dpr={1}
        fallback="linear-gradient(135deg,#1c3347,#0b1118 60%,#24405a)" />
      <div className="absolute inset-0 bg-ink/45" aria-hidden="true" />
      <div className="relative">
        <h2 className="mx-auto max-w-3xl text-3xl font-bold leading-tight text-fg sm:text-5xl">
          Find the hours your clinic is losing. <GradientText colors={['#8fbbdb', '#ffffff', '#6e9dc0']} animationSpeed={9} className="!mx-0 inline">Free.</GradientText>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg text-fg/80">A 15-minute call with a clear answer on how all four will work in your clinic.</p>
        <BookButton size="lg" className="mt-9" />
        <p className="mt-5 text-sm text-fg/70">No cost. No obligation. Live in 7 days. Results in 14. Or your $1,000 back.</p>
        <p className="mt-1 text-sm text-fg/60">Or email <a className="underline-offset-4 hover:underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
      </div>
    </section>
  );
}
