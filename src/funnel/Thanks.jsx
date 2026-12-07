import { useState } from 'react';
import { MessageSquare, Mail, Link2, Check } from 'lucide-react';
import FunnelShell from './FunnelShell.jsx';
import { CONTACT_EMAIL } from '../config.js';

const PAGE = 'https://astraaiautomation.com/assessment';

export default function Thanks() {
  const role = new URLSearchParams(window.location.search).get('r') === 'role';
  const [copied, setCopied] = useState(false);
  const text = `This free AI assessment could save our front desk hours each week: ${PAGE}`;
  return (
    <FunnelShell>
      <section className="mx-auto max-w-xl px-5 pt-6 text-center">
        <h1 className="text-3xl font-bold text-fg sm:text-4xl">{role ? 'Thanks! One more step.' : 'Thanks for your interest.'}</h1>
        {role ? (
          <>
            <p className="mt-4 text-lg text-muted">The assessment works best with the clinic owner or practice manager. Send them this page:</p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <a href={`sms:?&body=${encodeURIComponent(text)}`} className="card flex items-center justify-center gap-2 p-4 text-fg hover:border-accent"><MessageSquare className="size-5 text-accent" aria-hidden="true" />Text</a>
              <a href={`mailto:?subject=${encodeURIComponent('Free AI assessment for our clinic')}&body=${encodeURIComponent(text)}`} className="card flex items-center justify-center gap-2 p-4 text-fg hover:border-accent"><Mail className="size-5 text-accent" aria-hidden="true" />Email</a>
              <button onClick={() => navigator.clipboard?.writeText(PAGE).then(() => setCopied(true))} className="card flex items-center justify-center gap-2 p-4 text-fg hover:border-accent">{copied ? <Check className="size-5 text-accent" aria-hidden="true" /> : <Link2 className="size-5 text-accent" aria-hidden="true" />}{copied ? 'Copied' : 'Copy link'}</button>
            </div>
          </>
        ) : (
          <p className="mt-4 text-lg text-muted">Right now we focus on clinics in Canada, so we’re not the right fit yet. Questions? Email <a className="text-accent-strong underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
        )}
      </section>
    </FunnelShell>
  );
}
