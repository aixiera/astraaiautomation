import { SHOWCASE, SHOWCASE_OPTIONS } from '../config/showcase.js';
import CircularCarousel from '../components/reactbits/CircularCarousel/CircularCarousel.jsx';
import FadeContent from '../components/reactbits/FadeContent/FadeContent.jsx';
import useRichMotion from '../hooks/useRichMotion.js';

// Circular carousel (React Bits) on capable devices; on phones, low-end devices and
// reduced motion it becomes a plain swipeable photo strip (no 3D, no autoplay).
export default function Showcase() {
  const rich = useRichMotion(768);
  if (!SHOWCASE.length) return null;
  const credits = [...new Set(SHOWCASE.map(p => p.credit).filter(Boolean))];
  return (
    <div className="band band-deep" id="showcase-band">
      <section id="showcase" className="section" aria-labelledby="showcase-title">
        <FadeContent duration={0.6}>
          <span className="eyebrow eyebrow--indigo">Built for clinics</span>
          <h2 id="showcase-title" className="h2 max-w-3xl">From the exam room to the front desk.</h2>
          <p className="lead">Every part of a clinic day has admin attached. We take it off your team, one workflow at a time.</p>
        </FadeContent>
        <div className="mt-12">
          {rich ? (
            <div className="showcase-stage relative h-[26rem] md:h-[30rem]">
              <CircularCarousel
                items={SHOWCASE}
                preset={SHOWCASE_OPTIONS.preset}
                cardWidth={SHOWCASE_OPTIONS.cardWidth}
                aspectRatio={SHOWCASE_OPTIONS.aspectRatio}
                gap={SHOWCASE_OPTIONS.gap}
                speed={SHOWCASE_OPTIONS.speed}
                autoplay="drift"
                fadeColor="#08111a"
                cornerRadius={18}
                captions
                className="text-fg"
              />
            </div>
          ) : (
            <ul className="showcase-strip" aria-label="Clinic photos">
              {SHOWCASE.map(p => (
                <li key={p.src} className="showcase-strip__item">
                  <img src={p.src} alt={p.alt} width="800" height="1000" loading="lazy" decoding="async" className="h-full w-full rounded-2xl object-cover" />
                  <p className="mt-3 text-sm font-semibold text-fg">{p.title}<span className="block font-normal text-muted">{p.subtitle}</span></p>
                </li>
              ))}
            </ul>
          )}
        </div>
        <p className="mt-6 text-xs text-muted">Illustrative stock photos by {credits.join(', ')}.</p>
      </section>
    </div>
  );
}
