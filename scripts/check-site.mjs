// Post-build QA: run `npm run build && npm run check:site`.
// Verifies word counts, unique metadata, headings, canonicals, links, images and banned terms.
import fs from 'node:fs';
import path from 'node:path';

const DIST = 'dist';
const cfg = JSON.parse(fs.readFileSync('scripts/check-config.json', 'utf8'));
const pages = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name.endsWith('.html')) pages.push(p);
  }
})(DIST);

const strip = (h) => h.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/g, ' ');
const words = (t) => (t.match(/[A-Za-z0-9][A-Za-z0-9'’.-]*/g) || []).length;
const exists = (url) => {
  const clean = url.split('#')[0].split('?')[0];
  const p = path.join(DIST, clean);
  return fs.existsSync(p) && (fs.statSync(p).isFile() || fs.existsSync(path.join(p, 'index.html')));
};

let errors = 0;
const err = (m) => { errors++; console.log('  ✗ ' + m); };
const titles = new Map(), descs = new Map();
const rows = [];

for (const file of pages.sort()) {
  const html = fs.readFileSync(file, 'utf8');
  const route = '/' + path.relative(DIST, file).replace(/index\.html$/, '').replace(/\\/g, '/');
  const is404 = route.includes('404');
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  const canon = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  const main = (html.match(/<main[\s\S]*<\/main>/) || [''])[0];
  const wc = words(strip(main));
  rows.push({ route, words: wc, title: title?.length, desc: desc?.length });

  if (!title) err(`${route}: missing <title>`);
  if (!desc) err(`${route}: missing meta description`);
  if (h1s !== 1) err(`${route}: expected 1 h1, found ${h1s}`);
  if (!is404) {
    if (titles.has(title)) err(`${route}: duplicate title with ${titles.get(title)}`);
    if (descs.has(desc)) err(`${route}: duplicate description with ${descs.get(desc)}`);
    titles.set(title, route); descs.set(desc, route);
    if (canon !== cfg.origin + route) err(`${route}: canonical is ${canon}`);
    if (/name="robots" content="noindex/.test(html)) err(`${route}: unexpected noindex`);
  }
  const min = cfg.minWords[route] ?? (cfg.servicePages.includes(route) ? cfg.minWords.service : 0);
  if (wc < min) err(`${route}: ${wc} words, target ${min}`);

  for (const m of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) if (!exists(m[1])) err(`${route}: broken reference ${m[1]}`);
  for (const m of html.matchAll(/srcset="([^"]*)"/g)) for (const part of m[1].split(',')) { const u = part.trim().split(' ')[0]; if (u.startsWith('/') && !exists(u)) err(`${route}: missing srcset image ${u}`); }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) { if (!/\balt[=\s>]/.test(m[0])) err(`${route}: img without alt`); if (!/\bwidth="/.test(m[0]) && !/class="lb|src=""/.test(m[0])) err(`${route}: img without dimensions`); }
  for (const term of cfg.banned) if (new RegExp(term, 'i').test(strip(html))) err(`${route}: contains banned term "${term}"`);
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch { err(`${route}: invalid JSON-LD`); } }
  if (/"(telephone|streetAddress|aggregateRating|review|openingHours)"/.test(html) && !cfg.allowBusinessDetails) err(`${route}: schema contains unverified business details`);
}
for (const f of ['sitemap-index.xml', 'robots.txt', '404.html']) if (!fs.existsSync(path.join(DIST, f))) err(`missing ${f}`);

console.table(rows);
console.log(errors ? `\n${errors} problem(s) found.` : `\nAll checks passed for ${pages.length} pages.`);
process.exit(errors ? 1 : 0);
