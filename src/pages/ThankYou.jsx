import { CalendarCheck2, MailCheck } from 'lucide-react';
import FadeContent from '../components/reactbits/FadeContent/FadeContent.jsx';
import { CONTACT_EMAIL } from '../config.js';

export default function ThankYou() {
  const fromForm = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('source') === 'form';
  // Optional page. Google Calendar can't redirect here after a booking, so it
  // fires no Schedule event; contact-form submits already fired 'Contact'.
  const Icon = fromForm ? MailCheck : CalendarCheck2;
  return (
    <main id="main" className="mx-auto flex min-h-[80vh] max-w-2xl flex-col items-center justify-center px-5 pt-28 text-center">
      <FadeContent duration={0.6}>
        <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-accent/15 text-accent-strong ring-1 ring-accent/40"><Icon className="size-8" aria-hidden="true" /></span>
        <h1 className="mt-6 text-4xl font-bold text-fg sm:text-5xl">{fromForm ? 'Request received.' : 'You’re booked.'}</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          {fromForm
            ? 'Thanks. We’ll reply within one business day to set up your free assessment.'
            : 'Thanks for booking your free assessment. A calendar invite with the meeting link is on its way to your inbox.'}
        </p>
        <div className="mt-8 rounded-2xl border border-line bg-panel p-6 text-left text-sm text-muted">
          <p className="font-semibold text-fg">To get the most from the call:</p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            <li>Note the tasks your front desk repeats most each week.</li>
            <li>Roughly count missed calls or after-hours enquiries.</li>
            <li>List the booking and records software you use.</li>
          </ul>
        </div>
        <p className="mt-6 text-sm text-muted">Need to change something? Email <a className="text-accent-strong hover:underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
        <a href="/" className="mt-8 inline-block rounded-full border border-line px-5 py-3 text-sm text-fg hover:border-accent">Back to home</a>
      </FadeContent>
    </main>
  );
}
