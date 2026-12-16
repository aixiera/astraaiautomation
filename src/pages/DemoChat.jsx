import { useEffect, useRef, useState } from 'react';
import { Bot, CalendarCheck, CheckCircle2, ClipboardList, Mail, MessageCircleQuestion, Repeat, ShieldCheck, Send, Siren, Sparkles, Timer, UserCheck } from 'lucide-react';
import BookButton from '../components/BookButton.jsx';
import Picture from '../components/Picture.jsx';
import DemoVideoRow from '../components/DemoVideoRow.jsx';
import { CONTACT_EMAIL } from '../config.js';
import './demo-chat.css';

// Demos page. Route: /demo.
// Demo 1 is a live website chat booking bot (fictional clinic, example data only). The n8n Chat Trigger
// production URL is read from VITE_N8N_CHAT_URL. Demo 2 (intake form + nurture) is shown with its workflow.
// Widget: @n8n/chat (npm, lazy-loaded so it only ships on /demo). It is licensed under n8n's
// Sustainable Use License (not MIT): fine for our own business website, not for resale.
const CHAT_URL = import.meta.env.VITE_N8N_CHAT_URL;
const PRIVACY_HREF = '/privacy#s6';

const DEMO1 = [
  { icon: MessageCircleQuestion, text: 'Answers clinic questions from your FAQ.' },
  { icon: CalendarCheck, text: 'Books an exam: it checks the calendar for open times.' },
  { icon: Mail, text: 'Emails the patient a confirmation and the team an alert.' },
  { icon: Repeat, text: 'Moves or cancels a booking.' },
  { icon: Siren, text: 'Emergencies get a fixed safety message first.' },
];
const DEMO2 = [
  { icon: Mail, text: 'After a new booking, emails the patient a link to a 3-minute form.' },
  { icon: ClipboardList, text: 'The form has 20+ questions: patient details, health and medications, family history, insurance and email consent.' },
  { icon: Sparkles, text: 'An AI writes a short summary and adds tags like “New Patient”, “Diabetic” or “URGENT”.' },
  { icon: Send, text: 'Sends your team the summary automatically after the form is done.' },
];

function WhatItDoes({ items }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map(({ icon: Icon, text }) => (
        <li key={text} className="flex items-start gap-3 text-fg-2">
          <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-mint/10 text-mint ring-1 ring-mint/25"><Icon className="size-4" aria-hidden="true" /></span>
          <span className="pt-1">{text}</span>
        </li>
      ))}
    </ul>
  );
}

function Estimate({ children }) {
  return (
    <div className="demo-estimate mt-6" role="note">
      <Timer className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <div>
        <p className="demo-estimate__label">Estimate · time saved</p>
        <p>{children}</p>
        <p className="mt-2 text-xs text-muted">Our own estimate for a sample clinic, not a guarantee. Your numbers depend on your patient volume.</p>
      </div>
    </div>
  );
}

function Shot({ name, widths, width, height, alt, caption, full }) {
  return (
    <figure className="demo-shot mt-6">
      <a href={`/img/${name}-${full}.webp`} target="_blank" rel="noopener noreferrer" aria-label={`${alt} (opens the full-size image)`}>
        <Picture name={name} widths={widths} width={width} height={height} sizes="(min-width: 1024px) 960px, 100vw" alt={alt} className="h-auto w-full" />
      </a>
      <figcaption className="mt-2 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

export default function DemoChat() {
  const [status, setStatus] = useState(CHAT_URL ? 'loading' : 'missing');
  const started = useRef(false);

  useEffect(() => {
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
    <main id="main" className="demo-page mx-auto max-w-5xl px-4 pb-20 pt-28 sm:px-8 md:pt-36">
      <p className="tag tag--mint demo-eyebrow">
        <span className="pulse-dot pulse-dot--green" aria-hidden="true" />
        Demos &middot; Clearview Eye Care (sample clinic, not real)
      </p>
      <h1 className="mt-4 text-[1.9rem] font-bold leading-tight text-fg sm:text-4xl md:text-5xl">
        Two automations, built for a clinic
      </h1>
      <p className="mt-3 max-w-2xl text-muted">
        These are the kind of automations we set up for clinics. Demo 1 is a live 24/7 website booking assistant you can try
        right now. Demo 2 sends new patients an intake form and gives your team a short summary.
      </p>

      <div className="demo-banner mt-6" role="note">
        <ShieldCheck className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
        <p>
          <strong>Example data only, with a fictional clinic.</strong> Please don’t enter real health information.
          Demo bookings go to a test calendar, and the email addresses in the screenshots are blurred.
        </p>
      </div>

      <nav aria-label="Demos on this page" className="mt-6 flex flex-wrap gap-3 text-sm">
        <a href="#demo-1" className="rounded-full border border-line px-4 py-2 text-fg-2 hover:border-accent hover:text-fg">Demo 1 · Chat booking bot</a>
        <a href="#demo-2" className="rounded-full border border-line px-4 py-2 text-fg-2 hover:border-accent hover:text-fg">Demo 2 · Intake form + nurture</a>
      </nav>

      {/* Two demo videos, side by side (stacked on narrow screens). Links: DEMO_VIDEO_URLS in src/config.js. */}
      <DemoVideoRow />

      {/* ───────── Demo 1 ───────── */}
      <section id="demo-1" className="demo-section mt-14 scroll-mt-28" aria-labelledby="demo-1-title">
        <span className="eyebrow eyebrow--mint">Demo 1</span>
        <h2 id="demo-1-title" className="h2 max-w-3xl">Chat booking bot</h2>
        <p className="lead">Ask about hours or prices, then try booking an eye exam. It answers patients any time of day, checks the calendar and books the visit.</p>

        <h3 className="mt-8 text-lg font-semibold text-fg">What it does</h3>
        <WhatItDoes items={DEMO1} />
        <Estimate>
          Saves 5 min per patient. 5 min × 5 patients/day × 5 weekdays × 4 weeks ≈ <strong>500 min saved/month</strong>, which is <strong>≥ $1500 saved/month</strong>.
        </Estimate>

        <h3 className="mt-10 text-lg font-semibold text-fg">Try it live</h3>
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

        <h3 className="mt-10 text-lg font-semibold text-fg">Behind the scenes</h3>
        <Shot name="demo1-workflow" widths={[960, 1600]} width={1600} height={900} full={1600}
          alt="n8n workflow for the chat booking bot: a chat trigger, a session message cap, FAQ lookup from Google Sheets, an AI agent with a fallback model and memory, and Google Calendar, Sheets and Gmail steps to book, reschedule, cancel and notify"
          caption="The workflow in n8n: one chat message in, and the calendar, sheet and emails are handled for you." />
        <Shot name="demo1-sheet" widths={[796, 1592]} width={1592} height={848} full={1592}
          alt="Google Sheet of example appointments with columns for booking ID, client email, name, phone, appointment type, date, time and status. The email column is blurred. A caption says: in your sheet, see auto record new patient, patient details auto-save, AI writes short summary"
          caption="What lands in the clinic’s sheet: the new patient is recorded, details are saved automatically, and the AI writes a short summary. Example data; email addresses blurred." />
      </section>

      {/* ───────── Demo 2 ───────── */}
      <section id="demo-2" className="demo-section mt-16 scroll-mt-28" aria-labelledby="demo-2-title">
        <span className="eyebrow eyebrow--indigo">Demo 2</span>
        <h2 id="demo-2-title" className="h2 max-w-3xl">Intake form + nurture</h2>
        <p className="lead">After a patient books, they get a short intake form by email. Your team gets a tidy summary before the visit, so nobody re-types a clipboard.</p>

        <h3 className="mt-8 text-lg font-semibold text-fg">What it does</h3>
        <WhatItDoes items={DEMO2} />
        <Estimate>
          15 min × 3 new patients/day × 5 weekdays × 4 weeks = <strong>900 min saved/month</strong>, which is <strong>≥ $2000 saved/month</strong>.
        </Estimate>

        <h3 className="mt-10 text-lg font-semibold text-fg">Behind the scenes</h3>
        <Shot name="demo2-workflow" widths={[796, 1592]} width={1592} height={880} full={1592}
          alt="n8n workflow named Clearview Demo 2, intake form and nurture: a booking-created webhook, the intake form, a reminder if the form is not done, and an AI staff summary with tags emailed to the clinic team. A caption lists what it does and the estimated time saved"
          caption="The workflow in n8n: booking created, form sent, reminder if it isn’t done, then an AI summary for staff." />

        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-line bg-panel/50 p-5 text-sm text-fg-2">
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-mint" aria-hidden="true" />
          <p>
            The intake form goes to a patient by email right after they book, so it doesn’t have a public link to try.
            Want to see it with your own clinic’s questions? <a className="text-accent-strong underline-offset-4 hover:underline" href="/assessment/book">Book a free assessment</a>.
          </p>
        </div>
      </section>

      <div className="mt-14 rounded-2xl border border-accent/40 bg-accent/10 p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-fg sm:text-2xl">Want this for your clinic?</h2>
        <p className="mt-2 max-w-xl text-fg/90">Live in 7 days. Results in 14. Or a full refund.</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <BookButton />
          <a href="/blog/how-our-ai-booking-assistant-and-intake-automation-work" className="text-sm font-medium text-fg-2 underline-offset-4 hover:text-fg hover:underline">How these demos work</a>
          <a href="/" className="text-sm font-medium text-fg-2 underline-offset-4 hover:text-fg hover:underline">Back to home</a>
        </div>
      </div>
    </main>
  );
}
