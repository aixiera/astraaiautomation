import { Mail, CalendarCheck } from 'lucide-react';
import FunnelShell from './FunnelShell.jsx';
import BookingEmbed from '../components/BookingEmbed.jsx';
import SchedulingButton from '../components/SchedulingButton.jsx';
import { BOOKING_READY, BOOKING_URL, CONTACT_EMAIL } from '../config.js';

// Booking page for qualified leads. The survey normally sends them straight to
// Google's booking page; this page offers the pop-up button and an inline embed.
export default function Book() {
  let name = '';
  try { name = JSON.parse(sessionStorage.getItem('astra_lead') || '{}').name || ''; } catch { /* ignore */ }
  return (
    <FunnelShell>
      <section className="mx-auto max-w-2xl px-5 pt-6 text-center">
        <h1 className="text-3xl font-bold text-fg sm:text-4xl">{name ? `Good news, ${name}. ` : ''}You qualify for a free assessment.</h1>
        <p className="mx-auto mt-4 text-lg text-muted">30 minutes on Google Meet. Pick a time and you’ll get a calendar invite right away.</p>
        <p className="mx-auto mt-3 text-sm text-muted">Please book with the same email you entered, so we can match your answers to your booking.</p>
        {BOOKING_READY ? (
          <>
            <SchedulingButton label="Pick a time" className="mt-8" />
            <p className="mt-4 text-sm text-muted">Or choose a time right here:</p>
            <BookingEmbed className="mt-4 text-left" />
            <a href={BOOKING_URL} className="mt-3 inline-block text-sm text-accent-strong underline">Open the booking page instead</a>
          </>
        ) : (
          <div className="card mt-8 p-8">
            <p className="text-fg">We’ll email you times within one business day. Prefer to reach out first?</p>
            <a href={`mailto:${CONTACT_EMAIL}?subject=Free%20assessment`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-[#061018]"><Mail className="size-4" aria-hidden="true" />Email us</a>
          </div>
        )}
        <div className="card mt-8 p-6 text-left">
          <h2 className="text-base font-semibold text-fg">Helpful to have handy</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted">
            <li>The front-desk tasks that take the most time each week</li>
            <li>Your practice management and booking software</li>
            <li>The forms patients fill in before a visit</li>
          </ul>
        </div>
      </section>
    </FunnelShell>
  );
}
