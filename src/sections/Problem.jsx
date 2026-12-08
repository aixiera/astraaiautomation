import { PhoneOff, FileStack, CalendarX } from 'lucide-react';
import SpotlightCard from '../components/reactbits/SpotlightCard/SpotlightCard.jsx';
import FadeContent from '../components/reactbits/FadeContent/FadeContent.jsx';

const PAINS = [
  { icon: PhoneOff, title: 'Missed calls', text: 'Calls after hours or during a busy front desk go unanswered. Many of those patients book elsewhere.' },
  { icon: FileStack, title: 'Paperwork by hand', text: 'Staff retype forms, chase missing details and copy data between systems instead of helping patients.' },
  { icon: CalendarX, title: 'Recalls that slip', text: 'Annual exams and follow-ups get forgotten. Empty appointment slots cost revenue you already earned.' },
];

export default function Problem() {
  return (
    <section className="section" aria-labelledby="problem-title">
      <FadeContent duration={0.6}>
        <span className="eyebrow eyebrow--amber">The real cost</span>
        <h2 id="problem-title" className="h2 max-w-3xl">Admin work is quietly costing your clinic patients.</h2>
      </FadeContent>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {PAINS.map(({ icon: Icon, title, text }) => (
          <SpotlightCard key={title} theme="dark" spotlightColor="rgba(232,194,122,0.28)" intensity={0.12} borderGlow={0.3} flare={false} className="!rounded-2xl !border !border-line !bg-panel !p-7">
            <span className="grid size-11 place-items-center rounded-xl bg-amber/10 text-amber ring-1 ring-amber/25"><Icon className="size-5" aria-hidden="true" /></span>
            <h3 className="mt-5 text-xl font-semibold text-fg">{title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{text}</p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}
