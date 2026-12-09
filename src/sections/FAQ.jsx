import { Plus } from 'lucide-react';
import FadeContent from '../components/reactbits/FadeContent/FadeContent.jsx';
import { CONTACT_EMAIL } from '../config.js';

const FAQS = [
  ['What happens on the free assessment?', 'A 15-minute Google Meet call. We look at where your front desk loses time, then tell you which task to automate first and what it would be worth.'],
  ['Will this replace my receptionist?', 'No. It takes the repetitive work off their plate so they can focus on patients in the clinic. Anything unusual goes to them.'],
  ['Does it work with our clinic software?', 'Usually, yes. We check your booking and records systems on the free call. If a direct connection isn’t possible, we use secure forms or booking links instead.'],
  ['What does it cost?', 'The assessment is free. Our price is $1,000 one-time, with our guarantee: 10 booked new patients in 15 days, or your $1,000 back, and we keep working free until you hit 10.'],
  ['How long until it’s running?', 'It depends on your systems and the task. Your written plan includes a launch date before any work starts.'],
  ['Is patient information safe?', 'We follow PIPEDA and Canadian privacy law, keep data in accounts you own, and agree how information is handled before we start.'],
  ['Do you work with clinics across Canada?', 'Yes. We’re based in Canada and work with clinics across the country.'],
];

export default function FAQ() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <FadeContent duration={0.6}>
          <span className="eyebrow">FAQ</span>
          <h2 id="faq-title" className="h2">Common questions</h2>
          <p className="lead">Something else? Email <a className="text-accent-strong underline-offset-4 hover:underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
        </FadeContent>
        <div className="divide-y divide-line rounded-2xl border border-line bg-panel">
          {FAQS.map(([q, a]) => (
            <details key={q} className="group p-5 sm:p-6 [&>summary]:rounded-lg">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-medium text-fg sm:text-lg [&::-webkit-details-marker]:hidden">
                {q}
                <Plus className="size-5 shrink-0 text-accent transition group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
