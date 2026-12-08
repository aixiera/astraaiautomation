import { ShieldCheck, UserCheck, KeyRound } from 'lucide-react';
import LazyScene from '../components/fx/LazyScene.jsx';
import FadeContent from '../components/reactbits/FadeContent/FadeContent.jsx';
import BookButton from '../components/BookButton.jsx';

const POINTS = [
  { icon: UserCheck, text: 'Clinical or unusual questions go straight to your team.' },
  { icon: ShieldCheck, text: 'Nothing is sent to a patient without your approval.' },
  { icon: KeyRound, text: 'Everything runs in accounts your clinic owns.' },
];
const PHOTO_ALT = 'A smiling clinician in a white coat with a stethoscope and crossed arms (illustrative stock photo)';

export default function Clinicians() {
  return (
    <div className="band band-steel">
      <section id="clinicians" className="section" aria-labelledby="clinicians-title">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <FadeContent duration={0.6}>
            <span className="eyebrow eyebrow--mint">Clinician-first</span>
            <h2 id="clinicians-title" className="h2 max-w-xl">Your clinicians stay with patients. We handle the admin.</h2>
            <p className="lead">Booking, intake and follow-up run quietly in the background, so the people who deliver care can focus on care.</p>
            <ul className="mt-8 space-y-4">
              {POINTS.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-fg-2">
                  <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-mint/10 text-mint ring-1 ring-mint/25"><Icon className="size-4" aria-hidden="true" /></span>
                  <span className="pt-1">{text}</span>
                </li>
              ))}
            </ul>
            <div className="mt-9"><BookButton /></div>
          </FadeContent>
          <figure className="mx-auto w-full max-w-md lg:max-w-none">
            <div className="clinician-frame relative aspect-[4/5] overflow-hidden rounded-3xl border border-line">
              {/* Static photo: always present, and the only thing shown for reduced motion / low-end / phones. */}
              <img src="/media/clinician.webp" alt={PHOTO_ALT} width="1000" height="1250" loading="lazy" decoding="async" className="clinician-photo absolute inset-0 h-full w-full object-cover" />
              <LazyScene
                scene="dither"
                interactive
                src="/media/clinician.webp"
                fit="cover"
                pattern="bayer"
                pixelSize={3}
                levels={2}
                inkColor="#07101a"
                paperColor="#9cc3df"
                contrast={1.25}
                revealRadius={170}
                softness={0.55}
                linger={1.4}
                wander
                clickBurst
                className="clinician-dither"
              />
            </div>
            <figcaption className="mt-3 text-xs text-muted">Illustrative stock photo by RDNE Stock project / Pexels. Move your cursor over it.</figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
