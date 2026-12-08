import LazyScene from './fx/LazyScene.jsx';

// `electric` adds the React Bits Electric Logo effect around the mark (desktop, motion allowed,
// capable devices only). The static <img> is always rendered underneath as the fallback.
export default function Logo({ className = '', linked = true, electric = false }) {
  const Tag = linked ? 'a' : 'span';
  return (
    <Tag {...(linked ? { href: '/', 'aria-label': 'Astra AI Automation home' } : {})} className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="relative inline-grid size-9 shrink-0 place-items-center">
        <img src="/logo-mark.png" srcSet="/logo-mark.png 1x, /logo-mark@2x.png 2x" width="36" height="36" alt={linked ? '' : 'Astra AI Automation'} className="relative z-[1] size-9" />
        {electric && (
          <LazyScene
            scene="electric"
            minWidth={768}
            rootMargin="0px"
            inset="-inset-5"
            className="!overflow-visible electric-mark"
            src="/logo-mark@2x.png"
            color="#cfe3f2"
            glowColor="#6e9dc0"
            scale={0.47}
            intensity={0.65}
            glow={0.7}
            thickness={1.1}
            strands={2}
            bend={0.5}
            crackle={1}
            arcs={1}
            flicker={0.4}
            speed={2}
            interactive={false}
            theme="dark"
          />
        )}
      </span>
      <span className="font-display text-[15px] font-semibold leading-tight text-fg">Astra AI<span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-accent-strong">Automation</span></span>
    </Tag>
  );
}
