// Post-build step. The site is a client-rendered React app (the built index.html has an empty #root),
// so this writes real per-page HTML for /assessment, /demo, /blog, /aiedit, /privacy, /terms and every post: title, description, canonical,
// Open Graph / Twitter tags, robots, JSON-LD (Article, BreadcrumbList, FAQPage) and a plain-HTML copy of the
// content inside #root (for /demo, /blog and posts; the other routes get head tags only). Crawlers and link previews that don't run JavaScript see the content; in a browser
// React replaces it on load. It also regenerates dist/sitemap.xml from the route list.
// Vercel (cleanUrls) serves dist/blog.html at /blog and dist/blog/<slug>.html at /blog/<slug>.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pageMeta, postPath, SITE } from '../src/routeMeta.js';
import { POSTS, POST_BY_SLUG } from '../src/content/posts.js';
import { MONEY, MONEY_PATH } from '../src/content/moneyPage.js';
import { AIEDIT, AIEDIT_PATH } from '../src/content/aieditPage.js';
import { formatDate, readingMinutes, slugify } from '../src/content/postUtils.js';
import { HOME_FAQ, ASSESSMENT_FAQ } from './faq-data.mjs';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const base = readFileSync(join(dist, 'index.html'), 'utf8');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = t => esc(t)
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/(^|[^*\w])\*([^*]+)\*(?![*\w])/g, '$1<em>$2</em>');

function replaceOnce(html, re, to, label) {
  if (!re.test(html)) throw new Error(`prerender: ${label} not found in index.html`);
  return html.replace(re, () => to(html.match(re)));
}

function blocksHtml(blocks) {
  return blocks.map(b => {
    if (b.h2) return `<h2 id="${slugify(b.h2)}">${inline(b.h2)}</h2>`;
    if (b.table) return `<table><thead><tr>${b.table.head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    if (b.h3) return `<h3>${inline(b.h3)}</h3>`;
    if (b.ul) return `<ul>${b.ul.map(t => `<li>${inline(t)}</li>`).join('')}</ul>`;
    if (b.ol) return `<ol>${b.ol.map(t => `<li>${inline(t)}</li>`).join('')}</ol>`;
    return `<p>${inline(b.p)}</p>`;
  }).join('\n');
}

function snapshot(path) {
  if (![MONEY_PATH, AIEDIT_PATH, '/demo', '/blog'].includes(path) && !path.startsWith('/blog/')) return null; // other routes: head tags only
  if (path === '/blog') {
    return `<main id="main"><h1>AI for Canadian clinics: guides and reviews</h1><p>Plain-English guides on AI front desks, privacy in Canada, and how our clinic booking assistant works. Written by founder Kairui Bi.</p><ul>${POSTS.map(p => `<li><a href="${postPath(p.slug)}">${esc(p.title)}</a> <p>${esc(p.description)}</p></li>`).join('')}</ul><p><a href="/assessment/book">Book a free assessment</a> · <a href="/demo">Try the live demo</a></p></main>`;
  }
  if (path === AIEDIT_PATH) {
    const hero = AIEDIT.hero.en;
    const zh = AIEDIT.hero.zh;
    const who = `<h2>${esc(AIEDIT.who.h2)}</h2>${AIEDIT.who.cards.map(c => `<h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>`).join('')}<p>${esc(AIEDIT.who.platforms)}</p>`;
    const pain = `<h2>${esc(AIEDIT.pain.h2)}</h2><ul>${AIEDIT.pain.items.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;
    const offer = `<h2>${esc(AIEDIT.offer.h2)}</h2><p>${esc(AIEDIT.offer.lead)}</p>${AIEDIT.offer.items.map(c => `<h3>${esc(c.title)}</h3><p>${esc(c.text)}</p>`).join('')}<h3>${esc(AIEDIT.offer.behindTitle)}</h3><ol>${AIEDIT.offer.behind.map(c => `<li><strong>${esc(c.title)}</strong> ${esc(c.text)}</li>`).join('')}</ol>`;
    const process = `<h2 id="how-it-works">${esc(AIEDIT.process.h2)}</h2><ol>${AIEDIT.process.steps.map(s => `<li><h3>${esc(s.title)}</h3><p>${inline(s.text)}</p></li>`).join('')}</ol>`;
    const outcome = `<h2>${esc(AIEDIT.outcome.h2)}</h2><p>${esc(AIEDIT.outcome.lead)}</p><ul>${AIEDIT.outcome.items.map(c => `<li><strong>${esc(c.title)}</strong> ${esc(c.text)}</li>`).join('')}</ul><p>${esc(AIEDIT.outcome.after)}</p>`;
    const pricing = `<h2>${esc(AIEDIT.pricing.h2)}</h2>${AIEDIT.pricing.paragraphs.map(p => `<p>${esc(p)}</p>`).join('')}`;
    const faq = `<h2>${esc(AIEDIT.faqHeading)}</h2>${AIEDIT.faq.map(f => `<h3>${esc(f.q)}</h3><p>${inline(f.a)}</p>`).join('')}`;
    const demo = AIEDIT.demoVideo;
    const demoId = (demo.youtubeId || '').trim();
    const demoBlock = demoId
      ? `<h2>${esc(demo.heading)}</h2><p><a href="https://www.youtube-nocookie.com/embed/${esc(demoId)}" title="${esc(demo.iframeTitle)}">${esc(demo.playLabel)}</a></p>`
      : `<h2>${esc(demo.heading)}</h2><p>${esc(demo.placeholder)}</p>`;
    return `<main id="main">${demoBlock}<nav aria-label="Breadcrumb"><a href="/">Home</a> / ${esc(AIEDIT.breadcrumb)}</nav><article><h1>${esc(hero.h1)}</h1><p>${inline(hero.lead)}</p><p><a href="${esc(AIEDIT.mailto)}">${esc(hero.cta)}</a></p><p>${esc(hero.note)} <a href="#how-it-works">${esc(hero.secondary)}</a></p>
<h2 lang="zh-Hans">${esc(zh.h2)}</h2><p lang="zh-Hans">${esc(zh.lead)}</p><p><a href="${esc(zh.mailto)}">${esc(zh.cta)}</a></p><p lang="zh-Hans">${esc(zh.note)}</p>
${who}
${pain}
${offer}
${process}
${outcome}
${pricing}
${faq}</article><h2>${esc(AIEDIT.close.h2)}</h2><p>${esc(AIEDIT.close.text)}</p><p><a href="${esc(AIEDIT.mailto)}">${esc(AIEDIT.close.cta)}</a></p><p>${esc(AIEDIT.close.signoff)} · <a href="${esc(AIEDIT.mailto)}">${esc(AIEDIT.close.email)}</a></p><p>${esc(AIEDIT.close.area)} Read the <a href="/privacy">${esc(AIEDIT.close.privacyLabel)}</a> ${esc(AIEDIT.close.blogLead)} <a href="/blog">${esc(AIEDIT.close.blogLabel)}</a>.</p></main>`;
  }
  if (path === MONEY_PATH) {
    const faq = `<h2>Frequently asked questions</h2>${MONEY.faq.map(f => `<h3>${inline(f.q)}</h3><p>${inline(f.a)}</p>`).join('')}`;
    return `<main id="main"><nav aria-label="Breadcrumb"><a href="/">Home</a> / AI front desk for clinics</nav><article><h1>${esc(MONEY.h1)}</h1><p>${inline(MONEY.answer)}</p>
${blocksHtml(MONEY.body)}
${faq}</article><p><a href="/assessment/book">Book a free assessment</a> · <a href="/demo">Try the live demo</a></p></main>`;
  }
  if (path === '/demo') {
    return `<main id="main"><h1>Two automations, built for a clinic</h1><p>Example data only, with a fictional clinic (Clearview Eye Care).</p>
<h2>Demo 1: Chat booking bot</h2><ul><li>Answers clinic questions from your FAQ.</li><li>Books an exam: it checks the calendar for open times.</li><li>Emails the patient a confirmation and the team an alert.</li><li>Moves or cancels a booking.</li><li>Emergencies get a fixed safety message first.</li></ul>
<h2>Demo 2: Intake form + nurture</h2><ul><li>After a new booking, emails the patient a link to a 3-minute form.</li><li>The form has 20+ questions: patient details, health and medications, family history, insurance and email consent.</li><li>An AI writes a short summary and adds tags like “New Patient”, “Diabetic” or “URGENT”.</li><li>Sends your team the summary automatically after the form is done.</li></ul>
<p><a href="/assessment/book">Book a free assessment</a> · <a href="/blog">Read the blog</a></p></main>`;
  }
  const post = POST_BY_SLUG[path.replace('/blog/', '')];
  const faq = post.faq?.length ? `<h2>Frequently asked questions</h2>${post.faq.map(f => `<h3>${inline(f.q)}</h3><p>${inline(f.a)}</p>`).join('')}` : '';
  return `<main id="main"><nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog">Blog</a></nav><article><h1>${esc(post.h1 || post.title)}</h1><p>By Kairui Bi, founder of Astra AI Automation · <time datetime="${post.date}">${formatDate(post.date)}</time> · ${readingMinutes(post)} min read</p>\n${blocksHtml(post.body)}\n${faq}</article><p><a href="/assessment/book">Book a free assessment</a> · <a href="/demo">Try the live demo</a> · <a href="/blog">More posts</a></p></main>`;
}

function render(path) {
  const m = pageMeta(path);
  let h = base;
  h = replaceOnce(h, /<title>[^<]*<\/title>/, () => `<title>${esc(m.title)}</title>`, 'title');
  h = replaceOnce(h, /(<meta name="description" content=")[^"]*(")/, r => `${r[1]}${esc(m.description)}${r[2]}`, 'description');
  h = replaceOnce(h, /(<link rel="canonical" href=")[^"]*(")/, r => `${r[1]}${esc(m.canonical)}${r[2]}`, 'canonical');
  h = replaceOnce(h, /(<meta property="og:type" content=")[^"]*(")/, r => `${r[1]}${m.ogType}${r[2]}`, 'og:type');
  h = replaceOnce(h, /(<meta property="og:title" content=")[^"]*(")/, r => `${r[1]}${esc(m.title)}${r[2]}`, 'og:title');
  h = replaceOnce(h, /(<meta property="og:description" content=")[^"]*(")/, r => `${r[1]}${esc(m.description)}${r[2]}`, 'og:description');
  h = replaceOnce(h, /(<meta property="og:url" content=")[^"]*(")/, r => `${r[1]}${esc(m.canonical)}${r[2]}`, 'og:url');
  h = replaceOnce(h, /(<meta property="og:image" content=")[^"]*(")/, r => `${r[1]}${m.image}${r[2]}`, 'og:image');
  h = replaceOnce(h, /(<meta property="og:image:alt" content=")[^"]*(")/, r => `${r[1]}${esc(m.imageAlt)}${r[2]}`, 'og:image:alt');
  h = replaceOnce(h, /(<meta name="twitter:image" content=")[^"]*(")/, r => `${r[1]}${m.image}${r[2]}`, 'twitter:image');
  h = replaceOnce(h, /(<meta name="twitter:title" content=")[^"]*(")/, r => `${r[1]}${esc(m.title)}${r[2]}`, 'twitter:title');
  h = replaceOnce(h, /(<meta name="twitter:description" content=")[^"]*(")/, r => `${r[1]}${esc(m.description)}${r[2]}`, 'twitter:description');
  if (snapshot(path)) h = h.replace(/(<noscript>\s*)<h1>([^<]*)<\/h1>/, '$1<p><strong>$2</strong></p>');
  if (path === AIEDIT_PATH) {
    h = h.replace(/<noscript>[\s\S]*?<\/noscript>/, `<noscript>\n      <p><strong>${esc(AIEDIT.hero.en.h1)}</strong></p>\n      <p>${esc(AIEDIT.description)}</p>\n      <p><a href="${esc(AIEDIT.mailto)}">${esc(AIEDIT.hero.en.cta)}</a></p>\n    </noscript>`);
  }
  let extra = `<meta name="robots" content="${m.robots}" />`;
  for (const obj of m.jsonLd) extra += `\n    <script type="application/ld+json" data-prerendered>${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
  const snap = snapshot(path);
  if (snap) extra += `\n    <style>#root>main{max-width:46rem;margin:0 auto;padding:7rem 1.25rem 4rem;line-height:1.7}#root>main a{color:#8fbbdb}#root>main h1{font-size:2rem;line-height:1.2;margin:0 0 1rem}#root>main h2{font-size:1.4rem;margin:2rem 0 .5rem}#root>main li{margin:.4rem 0}</style>`;
  if (m.ogType === 'article') extra += `\n    <meta property="article:published_time" content="${POST_BY_SLUG[path.replace('/blog/', '')].date}" />\n    <meta property="article:author" content="Kairui Bi" />`;
  h = replaceOnce(h, /<\/head>/, () => `    ${extra}\n  </head>`, 'head end');
  if (snap) h = replaceOnce(h, /<div id="root"><\/div>/, () => `<div id="root">${snap}</div>`, 'root');
  return h;
}

const routes = ['/assessment', '/demo', '/blog', MONEY_PATH, AIEDIT_PATH, '/privacy', '/terms', ...POSTS.map(p => postPath(p.slug))];
for (const r of routes) {
  const file = join(dist, `${r.slice(1)}.html`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, render(r));
}

const urls = [
  ['/', '2026-12-07'], ['/assessment', '2026-12-07'], ['/demo', '2026-12-09'], ['/blog', POSTS.map(p => p.updated || p.date).sort().at(-1) || '2026-12-09'], [MONEY_PATH, MONEY.updated], [AIEDIT_PATH, AIEDIT.updated],
  ...POSTS.map(p => [postPath(p.slug), p.updated || p.date]),
  ['/privacy', '2026-12-07'], ['/terms', '2026-12-07'],
];
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([p, d]) => `  <url><loc>${SITE}${p === '/' ? '/' : p}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`;
writeFileSync(join(dist, 'sitemap.xml'), xml);
console.log(`prerender: wrote ${routes.length} route files and sitemap.xml`);

// FAQPage JSON-LD for pages whose FAQ lives in a React component (home, /assessment). The Q&As are read from
// the component source by scripts/faq-data.mjs, so the schema always matches the visible questions.
const faqPageLd = faq => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const ldTag = obj => '<script type="application/ld+json" data-prerendered>' + JSON.stringify(obj).replace(/</g, '\\u003c') + '<\/script>';
function addFaqSchema(file, faq) {
  let h = readFileSync(file, 'utf8');
  if (h.includes('"FAQPage"')) throw new Error('prerender: ' + file + ' already has FAQPage');
  if (!h.includes('</head>')) throw new Error('prerender: no </head> in ' + file);
  h = h.replace('</head>', () => '  ' + ldTag(faqPageLd(faq)) + '\n  </head>');
  writeFileSync(file, h);
}
addFaqSchema(join(dist, 'index.html'), HOME_FAQ);
addFaqSchema(join(dist, 'assessment.html'), ASSESSMENT_FAQ);
