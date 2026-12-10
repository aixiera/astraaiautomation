// Plain JS helpers shared by the React pages, routeMeta.js and the Node build scripts.
export const stripMd = t => String(t)
  .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
  .replace(/\*\*([^*]+)\*\*/g, '$1')
  .replace(/(^|[^*\w])\*([^*]+)\*(?![*\w])/g, '$1$2');

export function postWords(post) {
  const parts = [];
  for (const b of post.body) {
    if (b.h2) parts.push(b.h2);
    if (b.h3) parts.push(b.h3);
    if (b.p) parts.push(b.p);
    if (b.ul) parts.push(...b.ul);
    if (b.ol) parts.push(...b.ol);
    if (b.table) parts.push(...b.table.head, ...b.table.rows.flat());
  }
  for (const f of post.faq || []) parts.push(f.q, f.a);
  return stripMd(parts.join(' ')).split(/\s+/).filter(Boolean).length;
}
export const slugify = t => stripMd(t).toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
export const readingMinutes = post => Math.max(1, Math.round(postWords(post) / 200));
export const formatDate = iso => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

// Related posts: shared keywords and tag first, then newest.
export function relatedPosts(post, all, n = 3) {
  const kw = new Set((post.keywords || []).map(k => k.toLowerCase()));
  return all
    .filter(p => p.slug !== post.slug)
    .map((p, i) => ({ p, i, score: (p.keywords || []).filter(k => kw.has(k.toLowerCase())).length * 2 + (p.tag && p.tag === post.tag ? 1 : 0) }))
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, n)
    .map(x => x.p);
}
