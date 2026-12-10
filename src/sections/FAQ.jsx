import { Plus } from 'lucide-react';
import FadeContent from '../components/reactbits/FadeContent/FadeContent.jsx';
import { CONTACT_EMAIL } from '../config.js';

const FAQS = [
  ['What happens on the free assessment?', 'A 15-minute Google Meet call. We look at where your front desk loses time, then show you how all four will work in your clinic.'],
  ['Will this replace my receptionist?', 'No. It takes the repetitive work off their plate so they can focus on patients in the clinic. Anything unusual goes to them.'],
  ['Does it work with our clinic software?', 'Usually, yes. We check your booking and records systems on the free call. If a direct connection isn’t possible, we use secure forms or booking links instead.'],
  ['What does it cost?', 'One one-time price, shared on your free call. Live in 7 days, results in 14, or a full refund. And you keep everything we built. Your clinic pays its own texting and AI tool accounts directly, about $15\u201340 CAD a month. We set them up.'],
  ['How long until it’s running?', 'We go live within 7 days once we have your system access, forms and patient list. The 14-day results window starts at go-live.'],
  ['Is patient information safe?', 'We work with each clinic to meet PIPEDA and provincial privacy requirements, keep data in accounts you own, and agree how information is handled and where it is stored before we start.'],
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
