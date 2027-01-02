// Rebuild favicon, app icons, logo rasters and OG images from the KB monogram.
// Usage: node scripts/generate-brand-icons.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { kbMarkSvg } from '../src/brand/kbMark.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const svg = Buffer.from(kbMarkSvg());

writeFileSync(join(pub, 'favicon.svg'), `${kbMarkSvg()}\n`);

async function png(size, { flatten = false } = {}) {
  let img = sharp(svg, { density: 384 }).resize(size, size);
  if (flatten) img = img.flatten({ background: '#000000' }).removeAlpha();
  return img.png().toBuffer();
}

async function writePng(name, size, opts) {
  writeFileSync(join(pub, name), await png(size, opts));
}

function icoFromPngs(images) {
  const count = images.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(count, 4);
  const entries = [];
  let offset = 6 + 16 * count;
  for (const { size, buf } of images) {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(buf.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += buf.length;
  }
  return Buffer.concat([header, ...entries, ...images.map(i => i.buf)]);
}

const ogImageSvg = `<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#07090c"/>
  <text x="340" y="292" font-family="Inter, ui-sans-serif, sans-serif" font-weight="800" font-size="72" fill="#EEEEEE">Kairui Bi</text>
  <text x="340" y="352" font-family="Inter, ui-sans-serif, sans-serif" font-weight="600" font-size="34" fill="#6e9dc0">AI automation for Canadian clinics</text>
  <text x="340" y="404" font-family="Inter, ui-sans-serif, sans-serif" font-weight="500" font-size="30" fill="#a9b6c3">Fewer missed calls. Less admin.</text>
  <rect x="0" y="614" width="1200" height="16" fill="#6e9dc0"/>
</svg>`;

const ogBlogLeftSvg = `<?xml version="1.0"?>
<svg xmlns="http://www.w3.org/2000/svg" width="696" height="630">
  <rect width="696" height="630" fill="#0e1621"/>
  <rect x="72" y="118" width="56" height="4" fill="#6e9dc0"/>
  <text x="156" y="196" font-family="Inter, ui-sans-serif, sans-serif" font-weight="700" font-size="22" letter-spacing="3" fill="#8fbbdb">KAIRUI BI</text>
  <text x="72" y="300" font-family="Inter, ui-sans-serif, sans-serif" font-weight="800" font-size="64" fill="#EEEEEE">AI for Canadian</text>
  <text x="72" y="372" font-family="Inter, ui-sans-serif, sans-serif" font-weight="800" font-size="64" fill="#EEEEEE">clinics</text>
  <text x="72" y="450" font-family="Inter, ui-sans-serif, sans-serif" font-weight="500" font-size="28" fill="#a9b6c3">Guides from founder Kairui Bi</text>
  <text x="72" y="530" font-family="Inter, ui-sans-serif, sans-serif" font-weight="600" font-size="24" fill="#7fd1c4">kairuibi.com</text>
</svg>`;

await writePng('favicon-32.png', 32);
await writePng('favicon-48x48.png', 48);
await writePng('favicon-64.png', 64);
await writePng('favicon-96x96.png', 96);
await writePng('favicon-192x192.png', 192);
await writePng('favicon-512x512.png', 512);
await writePng('apple-touch-icon.png', 180, { flatten: true });
await writePng('logo-mark.png', 128);
await writePng('logo-mark@2x.png', 256);
await writePng('logo-512.png', 512, { flatten: true });
await writePng('logo-original.png', 1254, { flatten: true });
await writePng('brand-logo.png', 1254, { flatten: true });

const icoSizes = [16, 32, 48];
const icoImages = [];
for (const size of icoSizes) icoImages.push({ size, buf: await png(size) });
writeFileSync(join(pub, 'favicon.ico'), icoFromPngs(icoImages));

const ogMark = await png(196);
writeFileSync(
  join(pub, 'og-image.png'),
  await sharp(Buffer.from(ogImageSvg))
    .composite([{ input: ogMark, left: 96, top: 196 }])
    .png()
    .toBuffer()
);

const photo = await sharp(join(pub, 'img/og-blog.jpg'))
  .extract({ left: 696, top: 0, width: 504, height: 630 })
  .toBuffer();
const blogMark = await png(64);
const left = await sharp(Buffer.from(ogBlogLeftSvg))
  .composite([{ input: blogMark, left: 72, top: 148 }])
  .png()
  .toBuffer();
writeFileSync(
  join(pub, 'img/og-blog.jpg'),
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#0e1621' } })
    .composite([
      { input: left, left: 0, top: 0 },
      { input: photo, left: 696, top: 0 },
    ])
    .jpeg({ quality: 88, progressive: true })
    .toBuffer()
);

console.log('Wrote KB favicon, logo rasters and OG images.');
