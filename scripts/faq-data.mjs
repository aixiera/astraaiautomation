// Reads the FAQ question/answer pairs from the React components that render them, so the FAQPage JSON-LD
// written by scripts/prerender-routes.mjs matches the visible FAQ text exactly.
//   home:        src/sections/FAQ.jsx        const FAQS = [['Question?', 'Answer.'], ...]
//   /assessment: src/funnel/Assessment.jsx   const FAQ = [['Question?', 'Answer.'], ...]
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

export function readFaqArray(relFile, constName) {
  const src = readFileSync(join(root, relFile), 'utf8');
  const start = src.indexOf('const ' + constName + ' = [');
  if (start < 0) throw new Error('faq-data: ' + constName + ' not found in ' + relFile);
  const open = src.indexOf('[', start);
  const end = src.indexOf('\n];', open);
  if (end < 0) throw new Error('faq-data: end of ' + constName + ' not found in ' + relFile);
  const literal = src.slice(open, end + 3);
  // Own source file: evaluate the array literal (plain strings only).
  const arr = new Function('return ' + literal)();
  const pairs = arr.map(p => {
    if (!Array.isArray(p) || p.length !== 2 || typeof p[0] !== 'string' || typeof p[1] !== 'string') throw new Error('faq-data: unexpected FAQ entry in ' + relFile);
    return [p[0], p[1]];
  });
  if (!pairs.length) throw new Error('faq-data: no Q&A pairs in ' + relFile);
  return pairs;
}

export const HOME_FAQ = readFaqArray('src/sections/FAQ.jsx', 'FAQS');
export const ASSESSMENT_FAQ = readFaqArray('src/funnel/Assessment.jsx', 'FAQ');
