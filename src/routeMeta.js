// Per-route titles, descriptions, canonical, robots, Open Graph image and JSON-LD.
// Shared by App.jsx (client navigation) and scripts/prerender-routes.mjs (build), so the HTML crawlers
// get matches what visitors see. Posts come from src/content/posts.js.
import { POSTS } from './content/posts.js';
import { stripMd } from './content/postUtils.js';
import { MONEY, MONEY_PATH } from './content/moneyPage.js';

export const SITE = 'https://astraaiautomation.com';
export const ORG_ID = `${SITE}/#organization`;
export const PERSON_ID = `${SITE}/#kairui`;
export const OG_IMAGE = `${SITE}/og-image.png`;
export const BLOG_OG_IMAGE = `${SITE}/img/og-blog.jpg`;
export const BLOG_OG_ALT = 'Kairui Bi, founder of Astra AI Automation, with the text AI for Canadian clinics';
export const DEFAULT_TITLE = 'AI Automation for Canadian Clinics | Astra AI';
export const DEFAULT_DESCRIPTION = 'Astra builds AI booking, intake and reminder automation for Canadian clinics, starting with optometry. Live in 7 days. Results in 14. Or a full refund.';

export const TITLES = {
  '/': DEFAULT_TITLE,
  '/assessment': 'Free 15-Minute AI Assessment for Clinics | Astra',
  '/assessment/book': 'Book Your Free Assessment | Astra AI Automation',
  '/assessment/thanks': 'Booking Confirmed | Astra AI Automation',
  '/thank-you': 'Thank you | Astra AI Automation',
  '/privacy': 'Privacy Policy | Astra AI Automation',
  '/terms': 'Terms of Service | Astra AI Automation',
  '/demo': 'Live AI Booking and Intake Demo for Clinics | Astra',
  '/blog': 'AI for Canadian Clinics: Guides and Reviews | Astra',
  [MONEY_PATH]: MONEY.title,
};

export const DESCRIPTIONS = {
  '/': DEFAULT_DESCRIPTION,
  '/assessment': 'Book a free 15-minute assessment. We look at where your clinic loses patients at the front desk and tell you plainly if automation would help.',
  '/assessment/book': 'Pick a time for your free 15-minute assessment with Kairui Bi at Astra AI Automation.',
  '/assessment/thanks': 'Your assessment booking is confirmed.',
  '/thank-you': 'Thanks for getting in touch with Astra AI Automation.',
  '/privacy': 'How Astra AI Automation collects, uses and protects personal information.',
  '/terms': 'The terms for using the Astra AI Automation website and services.',
  '/demo': 'Try two live demos with fake data: a chat assistant that books appointments, and an intake form with an AI summary and follow-up emails.',
  '/blog': 'Plain-English guides on AI front desks, privacy in Canada, and how our clinic booking assistant works. Written by founder Kairui Bi.',
  [MONEY_PATH]: MONEY.description,
};

export const INDEXED = new Set(['/', '/assessment', '/privacy', '/terms', '/demo', '/blog', MONEY_PATH]);
const NOINDEX_NOFOLLOW = new Set(['/assessment/thanks']);

export const postPath = slug => `/blog/${slug}`;
// "<post title> - Astra AI" when that fits in 60 characters, otherwise the post title alone.
const postTitle = t => (`${t} - Astra AI`.length <= 60 ? `${t} - Astra AI` : t);
for (const p of POSTS) {
  TITLES[postPath(p.slug)] = p.titleTag || postTitle(p.title);
  DESCRIPTIONS[postPath(p.slug)] = p.description;
  INDEXED.add(postPath(p.slug));
}

export const POST_BY_PATH = Object.fromEntries(POSTS.map(p => [postPath(p.slug), p]));

const abs = path => `${SITE}${path === '/' ? '/' : path}`;
const PUBLISHER = { '@type': 'Organization', '@id': ORG_ID, name: 'Astra AI Automation', url: SITE, logo: { '@type': 'ImageObject', url: `${SITE}/logo-512.png` } };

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
    areaServed: { '@type': 'Country', name: 'Canada' },
    ...(post.keywords?.length ? { keywords: post.keywords.join(', ') } : {}),
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: [BLOG_OG_IMAGE],
    author: { '@type': 'Person', '@id': PERSON_ID, name: 'Kairui Bi', url: abs('/blog') },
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

export const moneyJsonLd = () => [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': abs(MONEY_PATH) + '#service',
    name: 'AI Receptionist and Front Desk for Clinics in Canada',
    alternateName: ['AI Receptionist for Clinics', 'AI Front Desk for Clinics', 'AI Medical Receptionist Canada'],
    serviceType: 'AI front desk automation: booking, intake, outreach and administrative automation',
    description: MONEY.description,
    url: abs(MONEY_PATH),
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'Canada' },
    audience: { '@type': 'Audience', audienceType: 'Canadian clinics, starting with optometry' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: MONEY.faq.map(f => ({ '@type': 'Question', name: stripMd(f.q), acceptedAnswer: { '@type': 'Answer', text: stripMd(f.a) } })),
  },
  breadcrumbJsonLd([['Home', '/'], ['AI front desk for clinics', MONEY_PATH]]),
];

export const blogJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'Astra AI Automation blog',
  url: abs('/blog'),
  inLanguage: 'en-CA',
  publisher: PUBLISHER,
  blogPost: POSTS.map(p => ({ '@type': 'BlogPosting', headline: p.title, url: abs(postPath(p.slug)), datePublished: p.date })),
});

// The ProfessionalService and Person blocks live in index.html (site-wide), so they are not repeated here.
export function jsonLdFor(path) {
  const post = POST_BY_PATH[path];
  if (post) {
    return [
      articleJsonLd(post),
      breadcrumbJsonLd([['Home', '/'], ['Blog', '/blog'], [post.breadcrumb || post.title, postPath(post.slug)]]),
      ...(post.faq?.length ? [faqJsonLd(post)] : []),
    ];
  }
  if (path === '/blog') return [blogJsonLd(), breadcrumbJsonLd([['Home', '/'], ['Blog', '/blog']])];
  if (path === MONEY_PATH) return moneyJsonLd();
  if (path === '/demo') return [breadcrumbJsonLd([['Home', '/'], ['Demo', '/demo']])];
  return [];
}

export function pageMeta(path) {
  const post = POST_BY_PATH[path];
  const blogy = post || path === '/blog';
  return {
    title: TITLES[path] ?? 'Page not found | Astra AI Automation',
    description: DESCRIPTIONS[path] || DEFAULT_DESCRIPTION,
    canonical: abs(path),
    robots: INDEXED.has(path) ? 'index, follow' : NOINDEX_NOFOLLOW.has(path) ? 'noindex, nofollow' : 'noindex, follow',
    ogType: post ? 'article' : 'website',
    image: blogy ? BLOG_OG_IMAGE : OG_IMAGE,
    imageAlt: blogy ? BLOG_OG_ALT : 'Astra AI Automation: AI automation for Canadian clinics',
    jsonLd: jsonLdFor(path),
  };
}
