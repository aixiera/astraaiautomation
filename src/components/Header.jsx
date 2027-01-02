import { useEffect, useState } from 'react';
import PillNav from './reactbits/PillNav/PillNav.jsx';
import CardNav from './reactbits/CardNav/CardNav.jsx';
import GlassSurface from './reactbits/GlassSurface/GlassSurface.jsx';
import Logo from './Logo.jsx';
import LogoMark from './LogoMark.jsx';
import BookButton from './BookButton.jsx';
import { NAV, bookingHref } from '../config.js';

// Page links (/demo, /blog) are real routes; the rest are anchors on the home page.
const byLabel = (...labels) => labels.map(l => NAV.find(n => n.label === l)).filter(Boolean);

export default function Header() {
  const [active, setActive] = useState('');
  const [open, setOpen] = useState(false);
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const pageActive = path === '/demo' ? '/demo' : path.startsWith('/blog') ? '/blog' : null;

  useEffect(() => {
    const ids = NAV.map(n => n.href.split('#')[1]).filter(Boolean);
    const io = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive('/#' + e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-[#061018]">Skip to content</a>
      {/* Desktop: 7 items fit from 1024px up */}
      <div className="mx-auto hidden max-w-6xl px-5 pt-4 lg:block">
        <GlassSurface width="100%" height={68} borderRadius={22} refraction={false} backgroundOpacity={0.55} blur={14} className="!w-full">
          <div className="flex w-full items-center justify-between gap-3 px-4">
            <Logo electric />
            <PillNav items={NAV} activeHref={pageActive ?? active} theme="dark" surface="solid" layout="joined" size="sm" intro={false} indicator="none" collapse="never" highlightColor="#6e9dc0" highlightTextColor="#061018" barColor="rgba(255,255,255,0.04)" textColor="#d7e1ea" ariaLabel="Main navigation" />
            <BookButton size="sm" />
          </div>
        </GlassSurface>
      </div>
      {/* Mobile and tablet */}
      <div className="px-3 pt-3 lg:hidden">
        <CardNav
          logo={<LogoMark className="h-full w-auto" />}
          logoHref="/"
          logoAlt="Kairui Bi home"
          items={[
            { label: 'Explore', description: 'What we automate and how', links: byLabel('Services', 'How it works', 'Results') },
            { label: 'See it', description: 'Demos and articles', links: byLabel('Demo', 'Blog') },
            { label: 'Get started', description: 'Questions and contact', links: byLabel('FAQ', 'Contact') },
          ]}
          cta={{ label: 'Book a free assessment', href: bookingHref }}
          theme="dark"
          intro={false}
          cardHeight={150}
          open={open}
          onOpenChange={setOpen}
          onLinkClick={() => setOpen(false)}
          accentColor="#6e9dc0"
          ariaLabel="Mobile navigation"
        />
      </div>
    </header>
  );
}
