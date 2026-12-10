import { CalendarClock, ClipboardList, BellRing, Database } from 'lucide-react';
import MagicBento from '../components/reactbits/MagicBento/MagicBento.jsx';
import LazyScene from '../components/fx/LazyScene.jsx';
import FadeContent from '../components/reactbits/FadeContent/FadeContent.jsx';
import { useEffect, useState } from 'react';
import useReducedMotion from '../hooks/useReducedMotion.js';

const SERVICES = [
  {
    icon: CalendarClock, title: 'Appointment booking customer service bot 24/7',
    promise: 'Every missed call gets a text back, and every chat message gets a reply, within 60 seconds, day or night. At least 2 new appointments booked by the bot in 14 days, or a full refund.',
    colSpan: 2,
  },
  {
    icon: ClipboardList, title: 'Intake and forms data automation',
    promise: 'No more retyping paperwork by day 7. If your staff still has to retype a single intake form after go-live, you get a full refund.',
  },
  {
    icon: BellRing, title: 'Patient and community outreach',
    promise: '5 overdue patients back in your chair within 14 days of go-live, or a full refund.',
  },
  {
    icon: Database, title: 'Administrative automation to manage internal data',
    promise: '5 hours of admin off your front desk every week, starting week 2, or a full refund.',
    colSpan: 2,
  },
];

function ServiceCard({ icon: Icon, title, promise }) {
  return (
    <div className="flex h-full flex-col gap-6 p-1 text-left">
      <div>
        <span className="grid size-12 place-items-center rounded-2xl bg-accent/15 text-accent-strong ring-1 ring-accent/30"><Icon className="size-6" aria-hidden="true" /></span>
        <h3 className="mt-5 text-xl font-semibold text-fg sm:text-2xl">{title}</h3>
        <p className="mt-2 max-w-lg leading-relaxed text-fg/90"><span className="font-semibold text-accent-strong">Result guarantee: </span>{promise}</p>
      </div>
    </div>
  );
}

export default function Services() {
  const reduced = useReducedMotion();
  const [cols, setCols] = useState(3);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const on = () => setCols(mq.matches ? 1 : 3);
    on(); mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return (
    <div className="band band-deep">
      <LazyScene
        scene="waves"
        minWidth={768}
        preset="silk"
        color="#6e9dc0"
        backgroundColor="#00000000"
        opacity={0.5}
        fade="edges"
        fadeSize={0.6}
        interactive={false}
        intro={false}
        fallback={<div className="waves-static absolute inset-0" />}
      />
    <section id="services" className="section" aria-labelledby="services-title">
      <FadeContent duration={0.6}>
        <span className="eyebrow">What we automate</span>
        <h2 id="services-title" className="h2 max-w-3xl">Four jobs your front desk shouldn’t have to do by hand.</h2>
        <p className="lead">All four, together, one simple one-time price.</p>
      </FadeContent>
      <div className="mt-12">
        <MagicBento
          items={SERVICES.map((s, i) => ({ id: i, title: s.title, colSpan: cols === 1 ? 1 : s.colSpan, content: <ServiceCard {...s} /> }))}
          columns={cols}
          rowHeight={cols === 1 ? 300 : 300}
          gap={18}
          radius={22}
          theme="dark"
          glowColor="110, 157, 192"
          textAutoHide={false}
          enableStars={false}
          enableTilt={false}
          enableMagnetism={false}
          clickEffect={false}
          intro={false}
          disableAnimations={reduced}
        />
      </div>
    </section>
    </div>
  );
}
