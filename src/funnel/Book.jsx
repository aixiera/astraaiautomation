import { useEffect } from 'react';
import { Mail, CalendarCheck, Video, ShieldCheck, ExternalLink } from 'lucide-react';
import FunnelShell from './FunnelShell.jsx';
import IntakeForm from './IntakeForm.jsx';
import BookingEmbed from '../components/BookingEmbed.jsx';
import PrecallVideo from '../components/PrecallVideo.jsx';
import DemoVideoRow from '../components/DemoVideoRow.jsx';
import SchedulingButton from '../components/SchedulingButton.jsx';
import { track } from '../analytics.js';
import { BOOKING_READY, BOOKING_URL, CONTACT_EMAIL } from '../config.js';

// Booking-first page (v3). Every Book button lands here. The Google Calendar
// schedule is visible immediately; the prep survey beside it is optional and
// never blocks or redirects booking.
const FACTS = [[CalendarCheck, 'Free, 15 minutes'], [Video, 'Google Meet'], [ShieldCheck, 'Zero-risk guarantee · one-time price']];

export default function Book() {
  useEffect(() => {
    track('viewContent', { content_name: 'assessment_booking', content_category: 'assessment' });
  }, []);
  return (
    <FunnelShell>
      <section className="mx-auto max-w-6xl px-5 pt-2 sm:px-8">
        <div className="max-w-3xl">
          <p className="tag"><span className="pulse-dot" aria-hidden="true" />Pick a time &middot; instant invite</p>
          <h1 className="mt-5 text-4xl font-bold leading-[1.05] text-fg sm:text-5xl">Book your free assessment.</h1>
          <p className="mt-4 text-lg text-muted">We guarantee results in 14 days after delivery. You and I both win, or you don&rsquo;t pay!</p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg/85">
            {FACTS.map(([Icon, t]) => <li key={t} className="flex items-center gap-2"><Icon className="size-4 text-accent" aria-hidden="true" />{t}</li>)}
          </ul>
          <PrecallVideo />
          <DemoVideoRow />
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-start">
          <div>
            {BOOKING_READY ? (
              <>
                <div className="beam rounded-3xl border border-line bg-panel p-2 shadow-2xl shadow-black/50">
                  <BookingEmbed loading="eager" height={700} className="rounded-2xl text-left" />
                </div>
                <div className="mt-4 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                  <SchedulingButton label="Book a free assessment" />
                  <a href={BOOKING_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-sm text-accent-strong underline underline-offset-4">
                    Open the booking page in a new tab <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </>
            ) : (
              <div className="card p-8">
                <p className="text-fg">We&rsquo;ll email you times within one business day. Prefer to reach out first?</p>
                <a href={`mailto:${CONTACT_EMAIL}?subject=Free%20assessment`} className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-[#061018]"><Mail className="size-4" aria-hidden="true" />Email us</a>
              </div>
            )}
          </div>
          <aside className="lg:sticky lg:top-6">
            <IntakeForm />
          </aside>
        </div>
      </section>
    </FunnelShell>
  );
}