import { ShieldCheck } from 'lucide-react';
import FadeContent from '../components/reactbits/FadeContent/FadeContent.jsx';

const PROMISES = [
  ['Appointment booking customer service bot 24/7', 'Every missed call gets a text back, and every chat message gets a reply, within 60 seconds, day or night. At least 2 new appointments booked by the bot in 14 days, or a full refund.'],
  ['Intake and forms data automation', 'No more retyping paperwork by day 7. If your staff still has to retype a single intake form after go-live, you get a full refund.'],
  ['Patient and community outreach', '5 overdue patients back in your chair within 14 days of go-live, or a full refund.'],
  ['Administrative automation to manage internal data', '5 hours of admin off your front desk every week, starting week 2, or a full refund.'],
];

const FINE_PRINT = [
  'The 7-day go-live starts once we have your system access, forms and patient list. Delays on your side pause the clock. The 14-day results window starts at go-live.',
  'One full refund per clinic, whichever promise we miss first, paid within 10 business days. You keep the system.',
  'Every count comes from your weekly report and your own calendar. "New appointments" means bookings made through our text-back or booking bot.',
  'The outreach promise needs an overdue list of 200+ patients (12+ months since last visit). The booking promise is for clinics that miss about 10+ calls a week. The booking promise is also missed if more than 1 in 20 missed calls don\u2019t get an automatic text back within 60 seconds.',
  'Texts only go to patients who\u2019ve consented, as Canada\u2019s anti-spam law requires.',
  'We guarantee the system works and hits these numbers. Your clinic\u2019s own results beyond that aren\u2019t promised.',
];

export default function Guarantee() {
  return (
    <section id="guarantee" className="section scroll-mt-24" aria-labelledby="guarantee-title">
      <FadeContent duration={0.6}>
        <span className="eyebrow">The guarantee</span>
        <h2 id="guarantee-title" className="h2">How the guarantee works</h2>
        <p className="lead">Live in 7 days. Results in 14. Or a full refund. And you keep everything we built.</p>
      </FadeContent>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {PROMISES.map(([name, promise]) => (
          <div key={name} className="card flex gap-4 p-5 sm:p-6">
            <ShieldCheck className="mt-0.5 size-6 shrink-0 text-accent-strong" aria-hidden="true" />
            <div>
              <h3 className="font-semibold text-fg">{name}</h3>
              <p className="mt-1.5 leading-relaxed text-fg-2">{promise}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-2xl border border-line bg-panel/70 p-5 sm:p-7">
        <h3 className="text-base font-semibold text-fg">The fine print</h3>
        <ul className="mt-3 list-disc space-y-2.5 pl-5 text-[0.95rem] leading-relaxed text-fg/90 marker:text-accent sm:text-base">
          {FINE_PRINT.map(t => <li key={t}>{t}</li>)}
        </ul>
      </div>
    </section>
  );
}
