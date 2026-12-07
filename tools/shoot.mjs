// Headless review with the installed Microsoft Edge (playwright-core; no browser download).
// Usage: node tools/shoot.mjs <tag>   (expects `vite preview` on :4179)
// Writes full-page PNGs plus first-screen JPEGs to screens/ and prints checks.
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';

const tag = process.argv[2] || 'r';
const base = 'http://127.0.0.1:4179';
mkdirSync('screens', { recursive: true });
const browser = await chromium.launch({ channel: 'msedge' });
const issues = [];
const notes = [];

async function open(name, path, vp, thumb) {
  const { isMobile, ...viewport } = vp;
  const ctx = await browser.newContext({ viewport, isMobile: !!isMobile, hasTouch: !!isMobile, deviceScaleFactor: 1 });
  // Never send real form emails or tracking calls from tests.
  await ctx.route(/formsubmit\.co|facebook\.(net|com)/, r => r.abort());
  // Stand-ins for Google Calendar, so tests stay offline and book nothing.
  await ctx.route(/calendar\.app\.google/, r => r.fulfill({ contentType: 'text/html', body: '<title>Google booking stub</title>' }));
  await ctx.route(/calendar\.google\.com/, r => r.fulfill({ contentType: r.request().resourceType() === 'script' ? 'text/javascript' : r.request().resourceType() === 'stylesheet' ? 'text/css' : 'text/html', body: '' }));
  const page = await ctx.newPage();
  page.on('pageerror', e => issues.push(`${name}: ${e.message}`));
  page.on('console', m => m.type() === 'error' && !/api\/|formsubmit|facebook|calendar\.|404/i.test(m.text() + ' ' + (m.location()?.url || '')) && issues.push(`${name} console: ${m.text()} @ ${m.location()?.url || ''}`));
  await page.goto(base + path, { waitUntil: 'networkidle' });
  return { ctx, page };
}

async function scrollThrough(page) {
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 500) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(100); }
  await page.waitForTimeout(600);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(500);
}

const pages = [
  ['desktop-home', '/', { width: 1440, height: 900 }],
  ['mobile-home', '/', { width: 390, height: 844, isMobile: true }],
  ['desktop-assessment', '/assessment', { width: 1280, height: 900 }],
  ['mobile-assessment', '/assessment?utm_content=c03_optometry', { width: 390, height: 844, isMobile: true }],
  ['desktop-book', '/assessment/book', { width: 1280, height: 900 }],
  ['mobile-book', '/assessment/book', { width: 390, height: 844, isMobile: true }],
  ['desktop-privacy', '/privacy', { width: 1280, height: 900 }],
  ['desktop-terms', '/terms', { width: 1280, height: 900 }],
  ['desktop-thank-you', '/thank-you', { width: 1280, height: 900 }],
  ['mobile-404', '/nope', { width: 390, height: 844, isMobile: true }],
];
for (const [name, path, vp] of pages) {
  const { ctx, page } = await open(name, path, vp);
  await scrollThrough(page);
  const r = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    title: document.title,
    h1: document.querySelectorAll('h1').length,
    book: [...document.querySelectorAll('a')].filter(a => /Book a free assessment/.test(a.textContent)).map(a => a.getAttribute('href')),
    navTabs: document.querySelectorAll('header nav a, header [role="navigation"] a').length,
    imgsNoAlt: [...document.querySelectorAll('img')].filter(i => !i.hasAttribute('alt')).length,
    fbq: typeof window.fbq,
  }));
  if (r.overflow > 1) issues.push(`${name}: horizontal overflow ${r.overflow}px`);
  if (r.h1 !== 1) issues.push(`${name}: ${r.h1} h1 elements`);
  if (r.imgsNoAlt) issues.push(`${name}: ${r.imgsNoAlt} img without alt`);
  if (r.fbq !== 'undefined') issues.push(`${name}: Meta pixel loaded while tracking is off`);
  notes.push(`${name}: "${r.title}" · book buttons ${r.book.length} → ${[...new Set(r.book)].join(', ') || '-'}`);
  if (/home|assessment$/.test(name) && r.book.some(h => h !== '/assessment/book')) issues.push(`${name}: a Book button does not go to /assessment/book (${r.book.join(', ')})`);
  await page.screenshot({ path: `screens/${tag}-${name}.png`, fullPage: true });
  await ctx.close();
}

// Booking-first funnel (v3): Book CTAs open /assessment/book and the optional
// survey never leaves the page or hides the calendar (no /api in vite preview).
async function runPrep(clinic, role) {
  const { ctx, page } = await open('prep', '/', { width: 1280, height: 900 });
  await page.getByRole('link', { name: /Book a free assessment/ }).first().click();
  await page.waitForURL(u => u.pathname === '/assessment/book', { timeout: 8000 });
  await page.locator('iframe[title*="Google Calendar"]').first().waitFor({ timeout: 8000 });
  const before = await page.locator('iframe[title*="Google Calendar"]').count();
  await page.getByLabel('Clinic type').selectOption({ label: clinic });
  await page.getByLabel('Your role').selectOption({ label: role });
  await page.getByLabel('First name').fill('Test');
  await page.getByLabel('Work email').fill('test@example.com');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Send my answers' }).click();
  await page.getByText('prep for your call').waitFor({ timeout: 8000 });
  const r = { path: new URL(page.url()).pathname, before, after: await page.locator('iframe[title*="Google Calendar"]').count() };
  await ctx.close();
  return r;
}
for (const [clinic, role] of [['Optometry / eye care', 'Owner'], ['Not a clinic', 'Front-desk or other staff']]) {
  const r = await runPrep(clinic, role);
  notes.push(`optional survey (${clinic}, ${role}) → stayed on ${r.path}, calendar before/after ${r.before}/${r.after}`);
  if (r.path !== '/assessment/book' || !r.before || !r.after) issues.push(`optional survey (${clinic}) left the booking page or hid the calendar`);
}

// Booking page: inline Google Calendar embed + pop-up button fallback link.
{
  const { ctx, page } = await open('book', '/assessment/book', { width: 1280, height: 900 });
  const r = await page.evaluate(() => ({
    iframe: document.querySelector('iframe[title*="Google Calendar"]')?.getAttribute('src') || '',
    lazy: document.querySelector('iframe')?.getAttribute('loading'),
    link: [...document.querySelectorAll('a')].some(a => a.href.startsWith('https://calendar.app.google/')),
  }));
  notes.push(`book page: embed ${r.iframe ? 'yes' : 'NO'} (loading=${r.lazy}), booking link ${r.link ? 'yes' : 'NO'}`);
  if (!r.iframe.includes('calendar.google.com/calendar/appointments/schedules/') || r.lazy !== 'eager' || !r.link) issues.push('booking page is missing the embed or the booking link');
  await page.screenshot({ path: `screens/${tag}-book.png`, fullPage: true });
  await ctx.close();
}

// Small first-screen thumbnails for remote review.
for (const [name, path, vp] of [['thumb-desktop', '/', { width: 1440, height: 900 }], ['thumb-mobile', '/', { width: 390, height: 844, isMobile: true }], ['thumb-book', '/assessment/book', { width: 1440, height: 900 }], ['thumb-mobile-book', '/assessment/book', { width: 390, height: 844, isMobile: true }]]) {
  const { ctx, page } = await open(name, path, vp, true);
  await page.waitForTimeout(1500);
  const buf = await page.screenshot({ type: 'jpeg', quality: 82 });
  writeFileSync(`screens/${tag}-${name}.jpg`, buf);
  await ctx.close();
}
await browser.close();
console.log(notes.join('\n'));
console.log(issues.length ? 'ISSUES:\n' + issues.join('\n') : 'CHECKS PASSED: no page errors, no overflow, one h1 per page, pixel off, funnel routes correct.');
