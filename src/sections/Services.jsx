import { CalendarClock, ClipboardList, BellRing, Database } from 'lucide-react';
import MagicBento from '../components/reactbits/MagicBento/MagicBento.jsx';
import LazyScene from '../components/fx/LazyScene.jsx';
import FadeContent from '../components/reactbits/FadeContent/FadeContent.jsx';
import { useEffect, useState } from 'react';
import useReducedMotion from '../hooks/useReducedMotion.js';

const SERVICES = [
  {
    icon: CalendarClock, title: '24/7 booking & FAQ assistant',
    text: 'Answers common questions and books appointments on your website and phone line, day or night.',
    example: 'A patient asks at 10 pm if you direct-bill their insurance, then books an eye exam.',
    colSpan: 2,
  },
  {
    icon: ClipboardList, title: 'Intake & forms',
    text: 'Patients fill in forms before they arrive. Answers land in your system with no retyping.',
    example: 'New-patient history is ready before the exam starts.',
  },
  {
    icon: BellRing, title: 'Patient outreach',
    text: 'Recalls and reminders go out on schedule by text or email, so fewer no-shows and lapsed patients.',
    example: 'Annual eye-exam recalls sent automatically, replies routed to the front desk.',
  },
  {
    icon: Database, title: 'Admin data automation',
    text: 'Data entry, daily reports and copy-paste between systems, handled for you.',
    example: 'A morning summary of bookings, cancellations and open slots.',
    colSpan: 2,
  },
];

function ServiceCard({ icon: Icon, title, text, example }) {
  return (
    <div className="flex h-full flex-col justify-between gap-6 p-1 text-left">
      <div>
        <span className="grid size-12 place-items-center rounded-2xl bg-accent/15 text-accent-strong ring-1 ring-accent/30"><Icon className="size-6" aria-hidden="true" /></span>
        <h3 className="mt-5 text-xl font-semibold text-fg sm:text-2xl">{title}</h3>
        <p className="mt-2 max-w-md leading-relaxed text-muted">{text}</p>
      </div>
      <p className="rounded-xl border border-line bg-ink/60 px-4 py-3 text-sm text-fg/85"><span className="font-semibold text-accent-strong">Example: </span>{example}</p>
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
        <p className="lead">Start with one. Add more once the first one pays for itself.</p>
      </FadeContent>
      <div className="mt-12">
        <MagicBento
          items={SERVICES.map((s, i) => ({ id: i, title: s.title, colSpan: cols === 1 ? 1 : s.colSpan, content: <ServiceCard {...s} /> }))}
          columns={cols}
          rowHeight={cols === 1 ? 310 : 345}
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
