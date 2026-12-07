import Logo from '../components/Logo.jsx';
import { openPrivacyChoices } from '../components/ConsentBanner.jsx';
import { trackingConfigured } from '../tracking/consent.js';

// Distraction-free layout for ad traffic: no nav, only privacy/terms links.
export default function FunnelShell({ children, callout }) {
  return (
    <div className="relative min-h-screen">
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[560px]" aria-hidden="true" />
      {callout && <div className="bg-accent px-4 py-2 text-center text-sm font-semibold text-[#061018]">{callout}</div>}
      <header className="relative mx-auto flex max-w-5xl items-center justify-between px-5 py-5"><Logo linked={false} /></header>
      <main id="main" className="relative">{children}</main>
      <footer className="mt-16 border-t border-line px-5 py-8 text-center text-xs text-muted">
        <a href="/privacy" className="hover:text-fg">Privacy policy</a><span className="mx-2">·</span>
        <a href="/terms" className="hover:text-fg">Terms</a>
        {trackingConfigured() && <><span className="mx-2">·</span><button onClick={openPrivacyChoices} className="hover:text-fg">Privacy choices</button></>}
        <p className="mt-2">Astra AI Automation, BC, Canada</p>
      </footer>
    </div>
  );
}
