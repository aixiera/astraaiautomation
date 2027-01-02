// Converts markdown posts (with front matter) into src/content/posts.generated.js.
//   node scripts/build-posts.mjs [dir]      default dir: content/posts
// Runs automatically before every build. To import posts from elsewhere:
//   node scripts/build-posts.mjs "F:\coding\astra-seo\posts"   (reads that folder; also copy the .md files into content/posts to keep them in the repo)
// Front matter: title, slug (default: file name), description, date (YYYY-MM-DD), updated, tag, keywords, faq[].
// Supported markdown: ## and ### headings, paragraphs, - / 1. lists, | tables |, [links](url), **bold**, *italic*.
// Links to https://astraaiautomation.com/... or https://kairuibi.com/... are turned into site-relative links.
import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, basename, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = resolve(process.argv[2] || join(root, 'content', 'posts'));
const out = join(root, 'src', 'content', 'posts.generated.js');

const unq = v => { const m = String(v).trim().match(/^(["'])([\s\S]*)\1$/); return m ? m[2].replace(/\\"/g, '"') : String(v).trim(); };
function parseValue(v) {
  v = v.trim();
  if (v.startsWith('[') && v.endsWith(']')) return v.slice(1, -1).split(',').map(x => unq(x)).filter(Boolean);
  return unq(v);
}

export function parseFrontMatter(text, file) {
  const m = text.replace(/^\uFEFF/, '').match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing front matter (--- ... ---)`);
  const lines = m[1].split(/\r?\n/);
  const data = {};
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith('#')) { i++; continue; }
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!kv) throw new Error(`${file}: cannot read front matter line: ${line}`);
    const [, key, rest] = kv;
    i++;
    if (rest !== '') { data[key] = parseValue(rest); continue; }
    const items = [];
    while (i < lines.length && /^\s*-\s*/.test(lines[i])) {
      const first = lines[i].replace(/^\s*-\s*/, '');
      i++;
      const mm = first.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
      if (mm) {
        const obj = { [mm[1]]: parseValue(mm[2]) };
        while (i < lines.length && /^\s+[A-Za-z_][\w-]*:/.test(lines[i]) && !/^\s*-\s/.test(lines[i])) {
          const k = lines[i].match(/^\s+([A-Za-z_][\w-]*):\s*(.*)$/);
          obj[k[1]] = parseValue(k[2]);
          i++;
        }
        items.push(obj);
      } else items.push(parseValue(first));
    }
    data[key] = items;
  }
  return { data, body: m[2] };
}

export function mdToBlocks(md) {
  const blocks = [];
  let para = [];
  let list = null;
  const flushP = () => { if (para.length) { blocks.push({ p: para.join(' ') }); para = []; } };
  const flushL = () => { if (list) { blocks.push(list); list = null; } };
  let table = null;
  const cells = l => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
  const flushT = () => {
    if (!table) return;
    const rows = table.filter(l => !/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l)).map(cells);
    if (rows.length) blocks.push({ table: { head: rows[0], rows: rows.slice(1) } });
    table = null;
  };
  for (const raw of md.replace(/\r/g, '').split('\n')) {
    const line = raw.trimEnd();
    if (!line.trim()) { flushP(); flushL(); flushT(); continue; }
    let m;
    if ((m = line.match(/^(#{1,6})\s+(.*)$/))) {
      flushP(); flushL();
      const n = m[1].length;
      if (n > 1) blocks.push(n === 2 ? { h2: m[2].trim() } : { h3: m[2].trim() });
      continue;
    }
    if (/^\s*\|/.test(line)) {
      flushP(); flushL();
      if (!table) table = [];
      table.push(line);
      continue;
    }
    if (table) flushT();
    if (/^\s*([-*_])\1{2,}\s*$/.test(line)) { flushP(); flushL(); continue; }
    if ((m = line.match(/^\s*[-*+]\s+(.*)$/))) {
      flushP();
      if (!list || !list.ul) { flushL(); list = { ul: [] }; }
      list.ul.push(m[1].trim());
      continue;
    }
    if ((m = line.match(/^\s*\d+[.)]\s+(.*)$/))) {
      flushP();
      if (!list || !list.ol) { flushL(); list = { ol: [] }; }
      list.ol.push(m[1].trim());
      continue;
    }
    if (list && /^\s+\S/.test(raw)) { const arr = list.ul || list.ol; arr[arr.length - 1] += ' ' + line.trim(); continue; }
    flushL();
    para.push(line.trim());
  }
  flushP(); flushL(); flushT();
  return blocks;
}

function toPost(file) {
  const parsed = parseFrontMatter(readFileSync(file, 'utf8'), basename(file));
  const data = parsed.data;
  const body = parsed.body.replace(/\]\(https?:\/\/(?:www\.)?(?:astraaiautomation|kairuibi)\.com(?=[/#)])/g, '](').replace(/\]\(\)/g, '](/)');
  const slug = data.slug || basename(file, '.md');
  const need = ['title', 'description', 'date'];
  for (const k of need) if (!data[k]) throw new Error(`${basename(file)}: front matter "${k}" is required`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw new Error(`${basename(file)}: slug must be lowercase letters, numbers and hyphens (got "${slug}")`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(data.date))) throw new Error(`${basename(file)}: date must be YYYY-MM-DD`);
  if (/!\[[^\]]*\]\(/.test(body)) console.warn(`${basename(file)}: images in markdown are not supported yet and will show as text`);
  if (data.description.length > 165) console.warn(`${basename(file)}: description is ${data.description.length} characters (aim for under 160)`);
  const keywords = Array.isArray(data.keywords) ? data.keywords : String(data.keywords || '').split(',').map(s => s.trim()).filter(Boolean);
  const faq = (data.faq || []).map(f => { if (!f.q || !f.a) throw new Error(`${basename(file)}: each faq item needs q and a`); return { q: f.q, a: f.a }; });
  let blocks = mdToBlocks(body);
  // The page renders front-matter faq itself (and as FAQ JSON-LD), so drop a duplicate "## FAQ" section from the body.
  if (faq.length) {
    const i = blocks.findIndex(b => b.h2 && /^(faq|frequently asked questions)$/i.test(b.h2.trim()));
    if (i >= 0) { let j = i + 1; while (j < blocks.length && !blocks[j].h2) j++; blocks = [...blocks.slice(0, i), ...blocks.slice(j)]; }
  }
  const post = { slug, title: String(data.title), description: String(data.description), date: String(data.date), tag: data.tag || data.cluster || 'Article', keywords, body: blocks };
  if (data.author) post.author = String(data.author);
  if (data.primaryKeyword) post.primaryKeyword = String(data.primaryKeyword);
  if (data.updated) post.updated = String(data.updated);
  if (data.h1) post.h1 = String(data.h1); // optional page heading when it differs from the title tag
  if (data.titleTag) post.titleTag = String(data.titleTag); // optional exact <title> when the default would add " - Kairui Bi"
  if (data.breadcrumb) post.breadcrumb = String(data.breadcrumb); // optional BreadcrumbList name for the post
  if (faq.length) post.faq = faq;
  return post;
}

const files = existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.md') && f.toLowerCase() !== 'readme.md').sort().map(f => join(dir, f)) : [];
const posts = files.map(toPost);
writeFileSync(out, `// GENERATED by scripts/build-posts.mjs from content/posts/*.md. Do not edit by hand.\nexport const MD_POSTS = ${JSON.stringify(posts, null, 2)};\n`);
console.log(`build-posts: ${posts.length} markdown post(s) from ${dir}`);
