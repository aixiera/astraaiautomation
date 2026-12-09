import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Hero from './sections/Hero.jsx';
import ClinicStrip from './sections/ClinicStrip.jsx';
import Problem from './sections/Problem.jsx';
import Services from './sections/Services.jsx';
import Optometry from './sections/Optometry.jsx';
import Clinicians from './sections/Clinicians.jsx';
import Showcase from './sections/Showcase.jsx';
import Method from './sections/Method.jsx';
import Guarantee from './sections/Guarantee.jsx';
import Results from './sections/Results.jsx';
import FAQ from './sections/FAQ.jsx';
import Contact from './sections/Contact.jsx';
import FinalCTA from './sections/FinalCTA.jsx';
import ConsentBanner from './components/ConsentBanner.jsx';
import { initAnalytics, trackPageView } from './analytics.js';
import { captureAttribution } from './tracking/consent.js';

const Privacy = lazy(() => import('./pages/Privacy.jsx'));
const Terms = lazy(() => import('./pages/Terms.jsx'));
const ThankYou = lazy(() => import('./pages/ThankYou.jsx'));
const DemoChat = lazy(() => import('./pages/DemoChat.jsx'));
const Assessment = lazy(() => import('./funnel/Assessment.jsx'));
const Book = lazy(() => import('./funnel/Book.jsx'));
const Thanks = lazy(() => import('./funnel/Thanks.jsx'));

const TITLES = {
  '/': 'Astra AI Automation | AI automation for Canadian clinics',
  '/privacy': 'Privacy policy | Astra AI Automation',
  '/terms': 'Terms of service | Astra AI Automation',
  '/thank-you': 'Thank you | Astra AI Automation',
  '/assessment': 'Free AI opportunity assessment | Astra AI Automation',
  '/assessment/book': 'Book your free assessment | Astra AI Automation',
  '/assessment/thanks': 'Thank you | Astra AI Automation',
  '/demo': 'Live demo: Clearview Eye Care booking assistant | Astra AI Automation',
};

const DESCRIPTIONS = {
  '/': 'AI automation for Canadian clinics. Live in 7 days. Results in 14. Or a full refund.',
  '/assessment': 'Free AI opportunity assessment for Canadian clinics. Live in 7 days. Results in 14. Or a full refund.',
  '/assessment/book': 'Book a free 15-minute AI opportunity assessment on Google Meet.',
  '/privacy': 'How Astra AI Automation handles personal information under PIPEDA, Canadian privacy law and CASL.',
  '/terms': 'Terms for using astraaiautomation.com and requesting a free assessment.',
  '/demo': 'Live demo of an AI website booking assistant for a fictional sample clinic. Example data only.',
};
const INDEXED = new Set(['/', '/assessment', '/privacy', '/terms']);

function setMeta(path) {
  const set = (sel, attr, val) => { let el = document.head.querySelector(sel); if (!el) { el = document.createElement(sel.startsWith('link') ? 'link' : 'meta'); const m = sel.match(/\[(\w+)="([^"]+)"\]/); el.setAttribute(m[1], m[2]); document.head.appendChild(el); } el.setAttribute(attr, val); };
  set('meta[name="description"]', 'content', DESCRIPTIONS[path] || DESCRIPTIONS['/']);
  set('link[rel="canonical"]', 'href', `https://astraaiautomation.com${path === '/' ? '/' : path}`);
  set('meta[name="robots"]', 'content', INDEXED.has(path) ? 'index, follow' : path === '/demo' ? 'noindex, nofollow' : 'noindex, follow');
}

const clean = p => (p.replace(/\/+$/, '') || '/');

export default function App() {
  const [path, setPath] = useState(() => clean(window.location.pathname));

  const navigate = useCallback(to => {
    window.history.pushState({}, '', to);
    setPath(clean(new URL(to, window.location.origin).pathname));
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => { captureAttribution(); initAnalytics(); }, []);
  useEffect(() => {
    document.title = TITLES[path] ?? 'Page not found | Astra AI Automation';
    setMeta(path);
    trackPageView();
  }, [path]);
  useEffect(() => {
    const onPop = () => setPath(clean(window.location.pathname));
    // Intercept internal page links (not hash links) for instant navigation.
    const onClick = e => {
      const a = e.target.closest?.('a[href^="/"]');
      if (!a || a.target || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const url = new URL(a.href);
      if (url.pathname === window.location.pathname && url.hash) return;
      if (TITLES[clean(url.pathname)] && !url.hash) { e.preventDefault(); navigate(url.pathname + url.search); }
    };
    window.addEventListener('popstate', onPop);
    document.addEventListener('click', onClick);
    return () => { window.removeEventListener('popstate', onPop); document.removeEventListener('click', onClick); };
  }, [navigate]);

  const funnel = path.startsWith('/assessment');
  let page;
  if (path === '/assessment') page = <Assessment navigate={navigate} />;
  else if (path === '/assessment/book') page = <Book />;
  else if (path === '/assessment/thanks') page = <Thanks />;
  else if (path === '/') {
    page = (
      <main id="main">
        <Hero />
        <ClinicStrip />
        <div className="band band-ember"><Problem /></div>
        <Services />
        <div className="band band-mist"><Optometry /></div>
        <Clinicians />
        <div className="band band-indigo"><Method /></div>
        <Guarantee />
        <Showcase />
        <Results />
        <div className="band band-mist"><FAQ /></div>
        <div className="band band-deep"><Contact navigate={navigate} /></div>
        <FinalCTA />
      </main>
    );
  } else if (path === '/privacy') page = <Privacy />;
  else if (path === '/terms') page = <Terms />;
  else if (path === '/thank-you') page = <ThankYou />;
  else if (path === '/demo') page = <DemoChat />;
  else page = (
    <main id="main" className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 pt-28 text-center">
      <h1 className="text-5xl font-bold text-fg">Page not found</h1>
      <p className="mt-4 text-muted">That page doesn’t exist.</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a href="/" className="rounded-full bg-accent px-5 py-3 font-semibold text-[#061018]">Back to home</a>
        <a href="/assessment/book" className="rounded-full border border-line px-5 py-3 font-semibold text-fg hover:border-accent">Book a free assessment</a>
      </div>
    </main>
  );

  return (
    <div className="min-h-screen overflow-x-clip">
      {!funnel && <Header />}
      <Suspense fallback={<div className="min-h-screen" />}>{page}</Suspense>
      {!funnel && <Footer />}
      <ConsentBanner />
    </div>
  );
}
