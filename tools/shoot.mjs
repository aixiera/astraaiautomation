// Full-page screenshots with the installed Microsoft Edge (playwright-core, no browser download).
// Usage: node tools/shoot.mjs <tag>   (expects `vite preview` on :4179)
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';

const tag = process.argv[2] || 'r';
const base = 'http://127.0.0.1:4179';
mkdirSync('screens', { recursive: true });
const browser = await chromium.launch({ channel: 'msedge' });
const shots = [
  ['desktop-home', '/', { width: 1440, height: 900 }],
  ['mobile-home', '/', { width: 390, height: 844, isMobile: true, deviceScaleFactor: 1 }],
  ['mobile-assessment', '/assessment?utm_content=c03_optometry', { width: 390, height: 844, isMobile: true }],
  ['desktop-assessment', '/assessment', { width: 1280, height: 900 }],
  ['desktop-privacy', '/privacy', { width: 1280, height: 900 }],
];
const errors = [];
for (const [name, path, vp] of shots) {
  const { isMobile, deviceScaleFactor, ...viewport } = vp;
  const ctx = await browser.newContext({ viewport, isMobile: !!isMobile, hasTouch: !!isMobile, deviceScaleFactor: deviceScaleFactor || 1 });
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push(`${name}: ${e.message}`));
  page.on('console', m => m.type() === 'error' && errors.push(`${name} console: ${m.text()}`));
  await page.goto(base + path, { waitUntil: 'networkidle' });
  // Scroll through so in-view animations run, then back to top.
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 500) { await page.evaluate(v => window.scrollTo(0, v), y); await page.waitForTimeout(120); }
  await page.waitForTimeout(800);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(600);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (overflow > 1) errors.push(`${name}: horizontal overflow ${overflow}px`);
  await page.screenshot({ path: `screens/${tag}-${name}.png`, fullPage: true });
  if (name === 'mobile-assessment') {
    await page.getByRole('button', { name: 'Check availability' }).first().click();
    await page.waitForTimeout(500);
    await page.screenshot({ path: `screens/${tag}-mobile-survey.png` });
  }
  await ctx.close();
}
await browser.close();
console.log(errors.length ? 'ISSUES:\n' + errors.join('\n') : 'No page errors or overflow.');
