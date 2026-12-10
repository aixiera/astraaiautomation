// Per-route titles, descriptions and indexing rules. Shared by App.jsx (client) and
// scripts/prerender-routes.mjs (build), so the HTML crawlers see matches what visitors see.
import { POSTS } from './content/posts.js';
import { stripMd } from './content/postUtils.js';

export const SITE = 'https://astraaiautomation.com';
export const OG_IMAGE = `${SITE}/og-image.png`;
export const DEFAULT_TITLE = 'Astra AI Automation | AI automation for Canadian clinics';
export const DEFAULT_DESCRIPTION = 'AI automation for Canadian clinics. Live in 7 days. Results in 14. Or a full refund.';

export const TITLES = {
  '/': DEFAULT_TITLE,
  '/privacy': 'Privacy policy | Astra AI Automation',
  '/terms': 'Terms of service | Astra AI Automation',
  '/thank-you': 'Thank you | Astra AI Automation',
  '/assessment': 'Free AI opportunity assessment | Astra AI Automation',
  '/assessment/book': 'Book your free assessment | Astra AI Automation',
  '/assessment/thanks': 'Thank you | Astra AI Automation',
  '/demo': 'Demos: AI booking assistant and patient intake for clinics | Astra AI Automation',
  '/blog': 'Blog: AI automation and local SEO for Canadian clinics | Astra AI Automation',
};

export const DESCRIPTIONS = {
  '/': DEFAULT_DESCRIPTION,
  '/assessment': 'Free AI opportunity assessment for Canadian clinics. Live in 7 days. Results in 14. Or a full refund.',
  '/assessment/book': 'Book a free 15-minute AI opportunity assessment on Google Meet.',
  '/privacy': 'How Astra AI Automation handles personal information under PIPEDA, Canadian privacy law and CASL.',
  '/terms': 'Terms for using astraaiautomation.com and requesting a free assessment.',
  '/demo': 'Two clinic automation demos with example data: a live 24/7 website booking assistant, and an intake form with AI summary and nurture emails.',
  '/blog': 'Plain-language notes for Canadian clinic owners: how AI booking and intake automation works, what changes at the front desk, and practical local SEO.',
};

export const INDEXED = new Set(['/', '/assessment', '/privacy', '/terms', '/demo', '/blog']);

export const postPath = slug => `/blog/${slug}`;
for (const p of POSTS) {
  TITLES[postPath(p.slug)] = `${p.title} | Astra AI Automation`;
  DESCRIPTIONS[postPath(p.slug)] = p.description;
  INDEXED.add(postPath(p.slug));
}

export const POST_BY_PATH = Object.fromEntries(POSTS.map(p => [postPath(p.slug), p]));

const abs = path => `${SITE}${path === '/' ? '/' : path}`;
const PUBLISHER = { '@type': 'Organization', name: 'Astra AI Automation', url: SITE, logo: { '@type': 'ImageObject', url: `${SITE}/logo-512.png` } };

export function articleJsonLd(post) {
  const url = abs(postPath(post.slug));
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    inLanguage: 'en-CA',
    ...(post.keywords?.length ? { keywords: post.keywords.join(', ') } : {}),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: [OG_IMAGE],
    author: { '@type': 'Person', name: 'Alex', jobTitle: 'Founder', worksFor: { '@type': 'Organization', name: 'Astra AI Automation', url: SITE } },
    publisher: PUBLISHER,
  };
}

export const breadcrumbJsonLd = crumbs => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

export const faqJsonLd = post => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: post.faq.map(f => ({ '@type': 'Question', name: stripMd(f.q), acceptedAnswer: { '@type': 'Answer', text: stripMd(f.a) } })),
});

export const blogJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Astra AI Automation blog',
  url: abs('/blog'),
  inLanguage: 'en-CA',
  publisher: PUBLISHER,
  blogPost: POSTS.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: abs(postPath(p.slug)), datePublished: p.date })),
});

export function jsonLdFor(path) {
  const post = POST_BY_PATH[path];
  if (post) {
    return [
      articleJsonLd(post),
      breadcrumbJsonLd([['Home', '/'], ['Blog', '/blog'], [post.title, postPath(post.slug)]]),
      ...(post.faq?.length ? [faqJsonLd(post)] : []),
    ];
  }
  if (path === '/blog') return [blogJsonLd(), breadcrumbJsonLd([['Home', '/'], ['Blog', '/blog']])];
  return [];
}

export function pageMeta(path) {
  const post = POST_BY_PATH[path];
  return {
    title: TITLES[path] ?? 'Page not found | Astra AI Automation',
    description: DESCRIPTIONS[path] || DEFAULT_DESCRIPTION,
    canonical: abs(path),
    robots: INDEXED.has(path) ? 'index, follow' : 'noindex, follow',
    ogType: post ? 'article' : 'website',
    jsonLd: jsonLdFor(path),
  };
}
