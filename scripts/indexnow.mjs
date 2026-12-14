// IndexNow ping (Bing, Yandex and others). Run AFTER a deploy is live:
//   node scripts/indexnow.mjs            -> dry run: prints the URLs that would be sent
//   node scripts/indexnow.mjs --submit   -> POSTs them to https://api.indexnow.org/IndexNow
// The key file must be reachable at https://astraaiautomation.com/f0614200b4e437690bf0d2ca70c13c34.txt (it is in public/).
// Pass specific URLs to send only those:  node scripts/indexnow.mjs --submit https://astraaiautomation.com/blog
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOST = 'astraaiautomation.com';
const KEY = 'f0614200b4e437690bf0d2ca70c13c34';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const submit = args.includes('--submit');
let urls = args.filter(a => a.startsWith('https://'));
if (!urls.length) {
  const xml = readFileSync(join(root, 'dist', 'sitemap.xml'), 'utf8');
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
}
const body = { host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls };
console.log(`indexnow: ${urls.length} URL(s)${submit ? '' : ' (dry run, add --submit to send)'}`);
if (!submit) { console.log(urls.join('\n')); process.exit(0); }
const res = await fetch('https://api.indexnow.org/IndexNow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) });
console.log('indexnow response:', res.status, res.statusText); // 200 or 202 = accepted
process.exit(res.ok ? 0 : 1);
