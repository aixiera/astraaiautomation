import { Eye, Smile, Activity, Bone, HandHeart, Leaf, Ear, Stethoscope } from 'lucide-react';
import LogoLoop from '../components/reactbits/LogoLoop/LogoLoop.jsx';
import useReducedMotion from '../hooks/useReducedMotion.js';

const TYPES = [
  ['Optometry', Eye], ['Dental', Smile], ['Physiotherapy', Activity], ['Chiropractic', Bone],
  ['Massage therapy', HandHeart], ['Naturopathy', Leaf], ['Audiology', Ear], ['Family practice', Stethoscope],
];

export default function ClinicStrip() {
  const reduced = useReducedMotion();
  return (
    <div className="border-y border-line bg-panel/50 py-6">
      <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">Made for clinics like yours</p>
      <LogoLoop
        logos={TYPES.map(([name, Icon]) => ({
          node: <span className="inline-flex items-center gap-2 whitespace-nowrap text-base font-medium text-fg/80"><Icon className="size-5 text-accent" aria-hidden="true" />{name}</span>,
          title: name,
        }))}
        speed={reduced ? 0 : 40}
        logoHeight={24}
        gap={56}
        pauseOnHover
        fadeOut
        intro={false}
        draggable={false}
        ariaLabel="Clinic types we serve"
      />
    </div>
  );
}
