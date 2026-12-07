import { useEffect, useState } from 'react';
import useReducedMotion from '../../hooks/useReducedMotion.js';

// Robust word rotator (replaces the React Bits RotatingText in the hero, which
// could render an empty pill mid-animation). Every word sits in the same grid
// cell, so the pill is always as wide as the longest word and never empty.
// Screen readers get the full list once; reduced motion shows the first word.
export default function WordCycle({ words, interval = 2400, className = '' }) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced || words.length < 2) return undefined;
    const t = setInterval(() => setI(n => (n + 1) % words.length), interval);
    return () => clearInterval(t);
  }, [reduced, words.length, interval]);
  return (
    <span className={`word-cycle ${className}`}>
      <span className="sr-only">{words.join(', ')}</span>
      {words.map((w, n) => (
        <span key={w} aria-hidden="true" className={`word-cycle__item${n === (reduced ? 0 : i) ? ' is-active' : ''}`}>{w}</span>
      ))}
    </span>
  );
}