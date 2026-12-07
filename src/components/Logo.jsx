export default function Logo({ className = '', linked = true }) {
  const Tag = linked ? 'a' : 'span';
  return (
    <Tag {...(linked ? { href: '/', 'aria-label': 'Astra AI Automation home' } : {})} className={`inline-flex items-center gap-2.5 ${className}`}>
      <img src="/logo-mark.png" srcSet="/logo-mark.png 1x, /logo-mark@2x.png 2x" width="36" height="36" alt={linked ? '' : 'Astra AI Automation'} className="size-9 shrink-0" />
      <span className="font-display text-[15px] font-semibold leading-tight text-fg">Astra AI<span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-accent-strong">Automation</span></span>
    </Tag>
  );
}
