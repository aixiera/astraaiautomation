import { PhoneCall, Map, Wrench, LineChart, ShieldCheck, ArrowRight } from 'lucide-react';
import ScrollStack, { ScrollStackItem } from '../components/reactbits/ScrollStack/ScrollStack.jsx';
import FadeContent from '../components/reactbits/FadeContent/FadeContent.jsx';
import BookButton from '../components/BookButton.jsx';
import { useEffect, useState } from 'react';

const STEPS = [
  { icon: PhoneCall, n: '01', title: 'Discovery call', text: 'A free 15-minute call. We learn where your team’s hours go and show you how all four will work in your clinic.' },
  { icon: Map, n: '02', title: 'Map the solution', text: 'You get a written plan: what we build, the result we’ll measure, the price and the timeline.' },
  { icon: Wrench, n: '03', title: 'Implement', text: 'We build it inside your existing tools and test it with your staff before patients see it.' },
  { icon: LineChart, n: '04', title: 'Measure results', text: 'After an agreed number of days, we compare hours and bookings against where you started.' },
];

export default function Method() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const on = () => setMobile(mq.matches);
    on(); mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return (
    <section id="how-it-works" className="section" aria-labelledby="method-title">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <FadeContent duration={0.6}>
            <span className="eyebrow eyebrow--indigo">How it works</span>
            <h2 id="method-title" className="h2">Four steps</h2>
            <p className="lead">You see the plan and the target before any work starts.</p>
            <div className="mt-8 rounded-2xl border border-accent/40 bg-accent/10 p-6">
              <div className="flex items-center gap-3 text-accent-strong"><ShieldCheck className="size-6" aria-hidden="true" /><span className="font-display text-lg font-semibold">One simple price</span></div>
              <p className="mt-3 leading-relaxed text-fg/90">One simple one-time price. Live in 7 days, results in 14, or a full refund. And you keep everything we built.</p>
              <p className="mt-2 text-sm leading-relaxed text-fg-2">Your clinic pays its own texting and AI tool accounts directly, about $15–40 CAD a month. We set them up.</p>
              <a href="/demo" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-strong underline-offset-4 hover:underline">Try the live demo <ArrowRight className="size-3.5" aria-hidden="true" /></a>
            </div>
            <BookButton className="mt-8" />
          </FadeContent>
        </div>
        <ScrollStack useWindowScroll smoothScroll={false} itemDistance={40} itemStackDistance={16} stackPosition="20%" itemScale={mobile ? 0.01 : 0.03} baseScale={mobile ? 0.98 : 0.92} dimAmount={0.15} holdDistance={60}>
          {STEPS.map(({ icon: Icon, n, title, text }) => (
            <ScrollStackItem key={n}>
              <div className="flex items-start gap-5">
                <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-accent/15 text-accent-strong sm:size-12"><Icon className="size-5 sm:size-6" aria-hidden="true" /></span>
                <div>
                  <span className="text-sm font-semibold text-indigo">Step {n}</span>
                  <h3 className="mt-1 text-2xl font-semibold text-fg">{title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{text}</p>
                </div>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}
