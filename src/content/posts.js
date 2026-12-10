import { MD_POSTS } from './posts.generated.js';

// Blog posts. The 6 launch posts are markdown files in content/posts/ (see its README).
// The site (routes, titles, meta tags, JSON-LD, sitemap and the blog index) is built from this list,
// so nothing else needs editing.
//
// body blocks:  { h2: 'Heading' }  { h3: 'Subheading' }  { p: 'Paragraph' }  { ul: ['Item'] }  { ol: ['Item'] }  { table: { head: ['A'], rows: [['x']] } }
// Optional fields: keywords: ['a', 'b'], faq: [{ q: 'Question?', a: 'Answer.' }], updated: 'YYYY-MM-DD'.
// Easier for long posts: drop a markdown file with front matter into content/posts/ (see its README).
// Inline links inside text: [label](/path)  (internal paths or full https:// URLs).
// Dates are ISO (YYYY-MM-DD). Keep description to about 150 characters.
// House rule: no invented statistics, client names, testimonials or citations. Write from what we built.

// Hand-written posts (optional). Prefer markdown files in content/posts/ for anything long.
// Example:
// { slug: 'my-post', title: 'My post', description: 'About 150 characters.', date: '2026-12-20', tag: 'Guide',
//   keywords: ['a', 'b'], faq: [{ q: 'Question?', a: 'Answer.' }],
//   body: [{ p: 'Intro.' }, { h2: 'Heading' }, { ul: ['One', 'Two'] }] },
const HAND_POSTS = [];

// Markdown posts (content/posts/*.md) are converted by scripts/build-posts.mjs into posts.generated.js.
// See content/posts/README.md for the front-matter format.
const all = [...HAND_POSTS, ...MD_POSTS];
const seen = new Set();
for (const p of all) {
  if (seen.has(p.slug)) throw new Error(`Duplicate blog slug: ${p.slug}`);
  seen.add(p.slug);
}
// Newest first (stable for equal dates).
export const POSTS = all.map((p, i) => [p, i]).sort((a, b) => (b[0].date.localeCompare(a[0].date)) || (a[1] - b[1])).map(x => x[0]);
export const POST_BY_SLUG = Object.fromEntries(POSTS.map(p => [p.slug, p]));
