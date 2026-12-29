// Checks every internal link, image, script and #anchor in dist/. Also lists external resources
// that a page would load at runtime (scripts, styles, images, fonts), which should be none.
// Run after `npm run build`:  npm run check-links
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } })(dist);
const html = files.filter((f) => f.endsWith('.html'));
const css = files.filter((f) => f.endsWith('.css'));
const idCache = new Map();
const ids = (file) => {
  if (!idCache.has(file)) {
    const t = readFileSync(file, 'utf8');
    idCache.set(file, new Set([...t.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]).concat([...t.matchAll(/\sname="([^"]+)"/g)].map((m) => m[1]))));
  }
  return idCache.get(file);
};
const target = (base, url) => {
  let p = url.startsWith('/') ? join(dist, decodeURIComponent(url)) : resolve(dirname(base), decodeURIComponent(url));
  if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
  return p;
};
let broken = 0, checked = 0;
const external = new Set(), externalLinks = new Set();
for (const f of html) {
  const t = readFileSync(f, 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, (s) => s.replace(/(?:href|src)=/g, 'x='));
  for (const m of t.matchAll(/<(a|link|img|script|source|iframe)\b[^>]*?\s(href|src)="([^"]*)"/g)) {
    const [, tag, , url] = m;
    if (/^(mailto:|tel:|data:|javascript:)/.test(url)) continue;
    if (/^(https?:)?\/\//.test(url)) {
      if (tag === 'a' || (tag === 'link' && /rel="(canonical|alternate)"/.test(m[0]))) externalLinks.add(url.split('#')[0]);
      else external.add(`${relative(dist, f)} -> <${tag}> ${url}`);
      continue;
    }
    checked++;
    const [path, hash] = url.split('#');
    const file = path === '' ? f : target(f, path.split('?')[0]);
    if (!existsSync(file)) { broken++; console.log(`BROKEN  ${relative(dist, f)} -> ${url}`); continue; }
    if (hash && file.endsWith('.html') && !ids(file).has(decodeURIComponent(hash))) { broken++; console.log(`NO ANCHOR  ${relative(dist, f)} -> ${url}`); }
  }
}
for (const f of css) {
  for (const m of readFileSync(f, 'utf8').matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
    const url = m[1];
    if (url.startsWith('data:') || url.startsWith('#')) continue;
    if (/^(https?:)?\/\//.test(url)) { external.add(`${relative(dist, f)} -> url(${url})`); continue; }
    checked++;
    if (!existsSync(target(f, url.split(/[?#]/)[0]))) { broken++; console.log(`BROKEN  ${relative(dist, f)} -> ${url}`); }
  }
}
console.log(`\n${html.length} HTML files, ${checked} internal references checked, ${broken} broken.`);
console.log(`External resources loaded at runtime: ${external.size ? '\n  ' + [...external].join('\n  ') : 'none'}`);
console.log(`External links (clicked, not loaded): ${[...externalLinks].length}`);
process.exit(broken ? 1 : 0);
