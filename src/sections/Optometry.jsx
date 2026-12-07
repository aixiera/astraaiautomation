import { Sunrise, Sun, Sunset, Moon } from 'lucide-react';
import Carousel from '../components/reactbits/Carousel/Carousel.jsx';
import AnimatedContent from '../components/reactbits/AnimatedContent/AnimatedContent.jsx';

const DAY = [
  { time: '7:30 am', icon: Sunrise, title: 'Before opening', stat: ['3 bookings overnight', '5 intake forms complete'], text: 'Overnight bookings are already in the schedule. Intake forms for today’s exams are complete.' },
  { time: '11:00 am', icon: Sun, title: 'Busy front desk', stat: ['“Open Saturday?” answered', '“Direct billing?” answered'], text: 'While staff help patients in person, the assistant answers “Are you open Saturday?” and “Do you take my insurance?”' },
  { time: '4:30 pm', icon: Sunset, title: 'Recall run', stat: ['Annual recalls sent', 'Replies routed to staff'], text: 'Patients due for their annual exam get a friendly text with a booking link. Replies go to your team.' },
  { time: '9:45 pm', icon: Moon, title: 'After hours', stat: ['Child’s eye exam booked', 'Reminder scheduled'], text: 'A parent books a child’s eye exam from their phone. Confirmation and reminder are sent automatically.' },
];

export default function Optometry() {
  const slides = DAY.map(({ time, icon: Icon, title, text, stat }) => (
    <div key={time} className="flex h-full flex-col justify-between rounded-[22px] border border-line bg-gradient-to-br from-panel-2 to-ink p-7 text-left sm:p-9">
      <div className="flex items-center justify-between">
        <span className="font-display text-3xl font-bold text-fg sm:text-4xl">{time}</span>
        <span className="grid size-12 place-items-center rounded-2xl bg-accent/15 text-accent-strong"><Icon className="size-6" aria-hidden="true" /></span>
      </div>
      <ul className="space-y-2">
        {stat.map(s => <li key={s} className="flex items-center gap-2.5 rounded-xl border border-line bg-ink/60 px-3.5 py-2.5 text-sm text-fg/90"><span className="size-2 rounded-full bg-emerald-400" aria-hidden="true" />{s}</li>)}
      </ul>
      <div>
        <h3 className="text-xl font-semibold text-fg">{title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{text}</p>
      </div>
    </div>
  ));
  return (
    <section className="relative border-y border-line bg-panel/40" aria-labelledby="opto-title">
      <div className="section grid items-center gap-12 lg:grid-cols-2">
        <AnimatedContent distance={24} duration={0.7}>
          <span className="eyebrow">Lead example · Optometry</span>
          <h2 id="opto-title" className="h2">A day at an optometry clinic, with the busywork handled.</h2>
          <p className="lead">Eye clinics juggle exam bookings, contact-lens pickups and yearly recalls. Swipe through a typical day. Dental, physio and other clinics follow the same pattern.</p>
          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-muted/80">Illustrative scenario</p>
        </AnimatedContent>
        <div className="mx-auto w-full max-w-md">
          <Carousel items={slides} baseWidth="100%" aspectRatio={1.05} effect="slide" frame={false} theme="dark" arrows indicator="dots" autoplay={false} loop radius={22} />
        </div>
      </div>
    </section>
  );
}
