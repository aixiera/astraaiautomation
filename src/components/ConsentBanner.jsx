import { useEffect, useState } from 'react';
import { getConsent, setConsent, trackingConfigured } from '../tracking/consent.js';

// Shown only when a Meta Pixel is configured. Nothing loads before "Accept".
export default function ConsentBanner() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!trackingConfigured()) return;
    if (!getConsent()) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener('astra:privacy-choices', reopen);
    return () => window.removeEventListener('astra:privacy-choices', reopen);
  }, []);
  if (!open) return null;
  const choose = v => { setConsent(v); setOpen(false); };
  return (
    <div role="dialog" aria-live="polite" aria-label="Tracking choices" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-2xl rounded-2xl border border-line bg-panel/95 p-5 shadow-2xl backdrop-blur sm:inset-x-6">
      <p className="text-sm leading-relaxed text-fg/90">
        We’d like to use the Meta Pixel and Conversions API to measure our ads. This shares page visits and form events (never your answers) with Meta.{' '}
        <a href="/privacy#s7" className="text-accent-strong underline">Details</a>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button onClick={() => choose('granted')} className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-[#061018] hover:bg-accent-strong">Accept</button>
        <button onClick={() => choose('denied')} className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-fg hover:border-accent">Reject</button>
      </div>
    </div>
  );
}

export const openPrivacyChoices = () => window.dispatchEvent(new Event('astra:privacy-choices'));
