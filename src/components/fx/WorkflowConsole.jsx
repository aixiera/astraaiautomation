import { useEffect, useState } from 'react';
import { PhoneMissed, MessageSquareText, CalendarCheck, ClipboardCheck, BellRing, Check } from 'lucide-react';
import useReducedMotion from '../../hooks/useReducedMotion.js';

// Hero visual: an "automation run" console that ticks through one patient's
// journey. Border beam adapted from Magic UI (MIT). Illustrative only.
const STEPS = [
  { icon: PhoneMissed, title: 'Missed call after hours', meta: '21:42 \u00b7 text-back sent in 4 s' },
  { icon: MessageSquareText, title: 'AI assistant answers', meta: '21:42 \u00b7 "Do you direct-bill?"' },
  { icon: CalendarCheck, title: 'Eye exam booked', meta: '21:43 \u00b7 Thu 3:30 pm' },
  { icon: ClipboardCheck, title: 'Intake form completed', meta: '21:51 \u00b7 filed, no retyping' },
  { icon: BellRing, title: 'Reminder scheduled', meta: 'Wed 09:00 \u00b7 by text' },
];

export default function WorkflowConsole() {
  const reduced = useReducedMotion();
  const [n, setN] = useState(1);
  useEffect(() => {
    if (reduced) return undefined;
    const t = setTimeout(() => setN(v => (v > STEPS.length + 1 ? 1 : v + 1)), n > STEPS.length ? 2200 : 1150);
    return () => clearTimeout(t);
  }, [n, reduced]);
  const step = reduced ? STEPS.length + 1 : n;
  const shown = Math.min(step, STEPS.length);
  const finished = step > STEPS.length;
  return (
    <div className="beam relative w-full rounded-3xl shadow-2xl shadow-black/60">
      <div className="relative overflow-hidden rounded-3xl border border-line bg-panel/95 backdrop-blur">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-white/15" /><span className="size-2.5 rounded-full bg-white/15" /><span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <span className="truncate font-mono text-[11px] tracking-wider text-muted">kairui://front-desk-autopilot</span>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-300"><span className="pulse-dot pulse-dot--green" aria-hidden="true" />LIVE</span>
        </div>
        <ol className="space-y-2.5 p-4 sm:p-5" aria-label="Example: one after-hours patient, handled automatically">
          {STEPS.map(({ icon: Icon, title, meta }, i) => {
            const state = i < shown - 1 || (i === shown - 1 && finished) ? 'done' : i === shown - 1 ? 'run' : 'queued';
            return (
              <li key={title} className={`console-row is-${state}`}>
                <span className="console-icon"><Icon className="size-4" aria-hidden="true" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-medium text-fg">{title}</span>
                  <span className="block truncate font-mono text-[11px] text-muted">{meta}</span>
                </span>
                <span className="console-status" aria-label={state === 'done' ? 'done' : state === 'run' ? 'running' : 'queued'}>
                  {state === 'done' ? <Check className="size-4" aria-hidden="true" /> : state === 'run' ? <span className="spinner" aria-hidden="true" /> : <span className="font-mono text-[10px] text-muted">QUEUED</span>}
                </span>
              </li>
            );
          })}
        </ol>
        <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 font-mono text-[11px] text-muted">
          <span>{finished ? STEPS.length : shown - 1}/{STEPS.length} done &middot; 0 staff minutes</span>
          <span className="uppercase tracking-[0.14em]">Illustrative</span>
        </div>
      </div>
    </div>
  );
}