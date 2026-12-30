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
import Guides from './sections/Guides.jsx';
import Contact from './sections/Contact.jsx';
import FinalCTA from './sections/FinalCTA.jsx';
import ConsentBanner from './components/ConsentBanner.jsx';
import { initAnalytics, trackPageView } from './analytics.js';
import { captureAttribution } from './tracking/consent.js';
import { TITLES, POST_BY_PATH, pageMeta } from './routeMeta.js';

const Privacy = lazy(() => import('./pages/Privacy.jsx'));
const Terms = lazy(() => import('./pages/Terms.jsx'));
const ThankYou = lazy(() => import('./pages/ThankYou.jsx'));
const DemoChat = lazy(() => import('./pages/DemoChat.jsx'));
const AiFrontDesk = lazy(() => import('./pages/AiFrontDesk.jsx'));
const AiEdit = lazy(() => import('./pages/AiEdit.jsx'));
const Blog = lazy(() => import('./pages/Blog.jsx'));
const BlogPost = lazy(() => import('./pages/BlogPost.jsx'));
const Assessment = lazy(() => import('./funnel/Assessment.jsx'));
const Book = lazy(() => import('./funnel/Book.jsx'));
const Thanks = lazy(() => import('./funnel/Thanks.jsx'));

function setMeta(path) {
  const m = pageMeta(path);
  const set = (sel, attr, val) => { let el = document.head.querySelector(sel); if (!el) { el = document.createElement(sel.startsWith('link') ? 'link' : 'meta'); const k = sel.match(/\[(\w+)="([^"]+)"\]/); el.setAttribute(k[1], k[2]); document.head.appendChild(el); } el.setAttribute(attr, val); };
  set('meta[name="description"]', 'content', m.description);
  set('link[rel="canonical"]', 'href', m.canonical);
  set('meta[name="robots"]', 'content', m.robots);
  set('meta[property="og:type"]', 'content', m.ogType);
  set('meta[property="og:title"]', 'content', m.title);
  set('meta[property="og:description"]', 'content', m.description);
  set('meta[property="og:url"]', 'content', m.canonical);
  set('meta[name="twitter:title"]', 'content', m.title);
  set('meta[name="twitter:description"]', 'content', m.description);
  set('meta[property="og:image"]', 'content', m.image);
  set('meta[property="og:image:alt"]', 'content', m.imageAlt);
  set('meta[name="twitter:image"]', 'content', m.image);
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
    document.title = pageMeta(path).title;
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
        <Guides />
        <div className="band band-mist"><FAQ /></div>
        <div className="band band-deep"><Contact navigate={navigate} /></div>
        <FinalCTA />
      </main>
    );
  } else if (path === '/privacy') page = <Privacy />;
  else if (path === '/terms') page = <Terms />;
  else if (path === '/thank-you') page = <ThankYou />;
  else if (path === '/demo') page = <DemoChat />;
  else if (path === '/blog') page = <Blog />;
  else if (path === '/ai-front-desk-for-clinics') page = <AiFrontDesk />;
  else if (path === '/aiedit') page = <AiEdit />;
  else if (POST_BY_PATH[path]) page = <BlogPost key={path} post={POST_BY_PATH[path]} />;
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
