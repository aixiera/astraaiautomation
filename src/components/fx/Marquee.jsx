// CSS-only infinite marquee (pattern adapted from Magic UI "Marquee", MIT).
// The duplicate row is aria-hidden; reduced motion stops it and wraps the items.
export default function Marquee({ items, className = '' }) {
  const row = hidden => (
    <ul className="marquee__track" aria-hidden={hidden ? 'true' : undefined}>
      {items.map(t => (
        <li key={t} className="marquee__item"><span className="marquee__dot" aria-hidden="true" />{t}</li>
      ))}
    </ul>
  );
  return <div className={`marquee ${className}`}>{row(false)}{row(true)}</div>;
}