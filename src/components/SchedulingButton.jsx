import { useEffect, useRef, useState } from 'react';
import { CalendarCheck } from 'lucide-react';
import { BOOKING_EMBED_URL, BOOKING_URL } from '../config.js';
import { track } from '../analytics.js';

// Google's pop-up scheduling button, restyled to the brand (see .astra-gcal in
// index.css). Google's script is loaded only when the button scrolls into view.
// Until it loads (or if it is blocked) a normal link to the booking page shows.
const CSS = 'https://calendar.google.com/calendar/scheduling-button-script.css';
const JS = 'https://calendar.google.com/calendar/scheduling-button-script.js';
let loader;
function loadGoogle() {
  if (window.calendar?.schedulingButton) return Promise.resolve();
  loader ??= new Promise((resolve, reject) => {
    if (!document.querySelector(`link[href="${CSS}"]`)) {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = CSS; document.head.appendChild(l);
    }
    const s = document.createElement('script'); s.src = JS; s.async = true;
    s.onload = () => (window.calendar?.schedulingButton ? resolve() : reject(new Error('no_api')));
    s.onerror = () => { loader = undefined; reject(new Error('blocked')); };
    document.head.appendChild(s);
  });
  return loader;
}

export default function SchedulingButton({ label = 'Book a free assessment', url = BOOKING_EMBED_URL, className = '' }) {
  const wrap = useRef(null);
  const target = useRef(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    let done = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || done) return;
      done = true; io.disconnect();
      loadGoogle().then(() => {
        if (!target.current) return;
        window.calendar.schedulingButton.load({ url, color: '#6E9DC0', label, target: target.current });
        setReady(true);
      }).catch(() => { /* keep the plain link */ });
    }, { rootMargin: '200px' });
    io.observe(el);
    return () => io.disconnect();
  }, [url, label]);
  return (
    <div ref={wrap} onClickCapture={() => track('bookingIntent', { content_name: 'assessment_booking', content_category: 'assessment' })} className={`astra-gcal inline-flex ${className}`}>
      <span ref={target} />
      {!ready && (
        <a href={BOOKING_URL} className="inline-flex min-h-14 items-center gap-2 rounded-full bg-accent px-8 text-lg font-semibold text-[#061018] hover:bg-accent-strong">
          <CalendarCheck className="size-5" aria-hidden="true" />{label}
        </a>
      )}
    </div>
  );
}
