import { useEffect, useState } from 'react';
import useReducedMotion from '../../hooks/useReducedMotion.js';

// Word rotator that can never show an empty pill.
// - Every word sits in the same grid cell, so the pill is always as wide as the
//   longest word (plus a min-width floor) and never changes size.
// - The incoming word starts fading in immediately; the outgoing word holds for
//   150 ms before it fades out, so at every instant at least one word is >= ~50 % opaque.
// - Reduced motion shows the first word and never rotates.
// Screen readers get the full list once.
export default function WordCycle({ words, interval = 2600, className = '' }) {
  const reduced = useReducedMotion();
  const [{ cur, prev }, setState] = useState({ cur: 0, prev: -1 });
  useEffect(() => {
    if (reduced || words.length < 2) return undefined;
    const t = setInterval(() => setState(s => ({ cur: (s.cur + 1) % words.length, prev: s.cur })), interval);
    return () => clearInterval(t);
  }, [reduced, words.length, interval]);
  const longest = Math.max(...words.map(w => w.length));
  const active = reduced ? 0 : cur;
  return (
    <span className={`word-cycle ${className}`} style={{ minWidth: `${Math.ceil(longest * 0.82)}ch` }} data-active={active}>
      <span className="sr-only">{words.join(', ')}</span>
      {words.map((w, n) => (
        <span key={w} aria-hidden="true" className={`word-cycle__item${n === active ? ' is-active' : n === prev && !reduced ? ' is-leaving' : ''}`}>{w}</span>
      ))}
    </span>
  );
}
