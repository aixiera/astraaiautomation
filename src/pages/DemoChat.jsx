import { useEffect, useRef, useState } from 'react';
import { Bot, ShieldCheck } from 'lucide-react';
import BookButton from '../components/BookButton.jsx';
import { CONTACT_EMAIL } from '../config.js';
import './demo-chat.css';

// Live demo: Clearview Eye Care website chat booking bot (fictional clinic, example data only).
// Route: /demo. The n8n Chat Trigger production URL is read from VITE_N8N_CHAT_URL.
// Widget: @n8n/chat (npm, lazy-loaded so it only ships on /demo). It is licensed under n8n's
// Sustainable Use License (not MIT): fine for our own business website, not for resale.
const CHAT_URL = import.meta.env.VITE_N8N_CHAT_URL;
const PRIVACY_HREF = '/privacy#s6';

export default function DemoChat() {
  const [status, setStatus] = useState(CHAT_URL ? 'loading' : 'missing');
  const started = useRef(false);

  useEffect(() => {
    // Belt and braces with App.jsx (meta) and the X-Robots-Tag header in vercel.json.
    let robots = document.head.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.appendChild(robots);
    }
    robots.setAttribute('content', 'noindex, nofollow');

    if (!CHAT_URL || started.current) return;
    started.current = true;
    Promise.all([import('@n8n/chat'), import('@n8n/chat/style.css')])
      .then(([{ createChat }]) => {
        createChat({
          webhookUrl: CHAT_URL,
          target: '#clearview-chat',
          mode: 'fullscreen',
          showWelcomeScreen: false,
          loadPreviousSession: false,
          allowFileUploads: false,
          enableStreaming: false,
          initialMessages: [
            'I’m an AI assistant for Clearview Eye Care (a fictional demo clinic), not a person.',
            'Ask me about hours, eye exam prices or insurance, or book a visit. Please don’t enter real health information. [How chat data is handled](' + PRIVACY_HREF + ')',
          ],
          i18n: {
            en: {
              title: 'Clearview Eye Care',
              subtitle: 'AI booking assistant · demo',
              footer: '',
              getStarted: 'New conversation',
              inputPlaceholder: 'Type your question…',
              closeButtonTooltip: 'Close',
            },
          },
        });
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, []);

  return (
    <main id="main" className="demo-page mx-auto max-w-4xl px-4 pb-20 pt-28 sm:px-8 md:pt-36">
      <p className="tag tag--mint demo-eyebrow">
        <span className="pulse-dot pulse-dot--green" aria-hidden="true" />
        Live demo &middot; Clearview Eye Care (sample clinic, not real)
      </p>
      <h1 className="mt-4 text-[1.9rem] font-bold leading-tight text-fg sm:text-4xl">
        Try a 24/7 website booking assistant
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        Ask about hours or prices, then try booking an eye exam. This is the kind of assistant we set up for clinics:
        it answers patients any time of day, checks the calendar and books the visit.
      </p>

      <div className="demo-banner mt-6" role="note">
        <ShieldCheck className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <p>
          <strong>This is a demo with a fictional clinic.</strong> Please don’t enter real health information.
          Demo bookings go to a test calendar.
        </p>
      </div>

      <p className="mt-4 flex items-start gap-2 text-sm text-muted">
        <Bot className="mt-0.5 size-4 shrink-0 text-accent-strong" aria-hidden="true" />
        <span>
          You’re chatting with an AI assistant, not a person. Providers that process chat messages are listed in our{' '}
          <a className="text-accent-strong underline-offset-4 hover:underline" href={PRIVACY_HREF}>privacy policy</a>.
        </span>
      </p>

      <div className="demo-chat mt-5" role="region" aria-label="Clearview Eye Care demo chat">
        <div id="clearview-chat" className="h-full w-full" />
        {status !== 'ready' && (
          <p className="demo-chat__status">
            {status === 'missing' && 'The demo chat isn’t configured on this build.'}
            {status === 'loading' && 'Loading chat…'}
            {status === 'error' && (
              <>The chat couldn’t load. Please refresh the page, or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</>
            )}
          </p>
        )}
      </div>

      <p className="mt-3 text-sm text-muted">
        Try: <em>“What are your hours?”</em> · <em>“How much is an eye exam?”</em> · <em>“Book me an eye exam”</em>
      </p>

      <div className="mt-12 rounded-2xl border border-accent/40 bg-accent/10 p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-fg sm:text-2xl">Want this for your clinic?</h2>
        <p className="mt-2 max-w-xl text-fg/90">Live in 7 days. Results in 14. Or you don’t pay. Zero-risk.</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <BookButton />
          <a href="/" className="text-sm font-medium text-fg-2 underline-offset-4 hover:text-fg hover:underline">Back to home</a>
        </div>
      </div>
    </main>
  );
}
