import Logo from './Logo.jsx';
import { CONTACT_EMAIL, NAV } from '../config.js';
import { openPrivacyChoices } from './ConsentBanner.jsx';
import { trackingConfigured } from '../tracking/consent.js';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-panel/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo electric />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">AI automation for Canadian clinics. Based in Canada.</p>
          <a href={`mailto:${CONTACT_EMAIL}`} className="mt-3 inline-block text-sm text-accent-strong hover:underline">{CONTACT_EMAIL}</a>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold text-fg">Site</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">{NAV.map(n => <li key={n.href}><a className="hover:text-fg" href={n.href}>{n.label}</a></li>)}<li><a className="hover:text-fg" href="/ai-front-desk-for-clinics">AI front desk for clinics</a></li><li><a className="hover:text-fg" href="/assessment">Free assessment</a></li></ul>
        </nav>
        <div>
          <h2 className="text-sm font-semibold text-fg">Legal</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><a className="hover:text-fg" href="/privacy">Privacy policy</a></li>
            <li><a className="hover:text-fg" href="/terms">Terms of service</a></li>
            {trackingConfigured() && <li><button className="hover:text-fg" onClick={openPrivacyChoices}>Privacy choices</button></li>}
          </ul>
        </div>
      </div>
      <p className="border-t border-line px-5 py-6 text-center text-xs text-muted">© {new Date().getFullYear()} Astra AI Automation · Canada</p>
    </footer>
  );
}
