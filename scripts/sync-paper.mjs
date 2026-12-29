// Copies the latest paper into public/papers/pi-chaos/ and adapts the HTML version to the blog.
//   source: ../paper.pdf, ../site/pi-chaos/index.html, ../site/pi-chaos/figures/
//   target: public/papers/pi-chaos/{paper.pdf,index.html,figures/,paper.css}, public/vendor/mathjax/
// Run with:  npm run sync-paper   (from the blog/ folder)
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const blog = resolve(here, '..');
const paperDir = resolve(blog, '..');
const srcHtmlDir = join(paperDir, 'site', 'pi-chaos');
const out = join(blog, 'public', 'papers', 'pi-chaos');
const STORY = '/posts/how-a-mandelbrot-picture-turned-into-a-law-of-chaos/';

for (const p of [join(paperDir, 'paper.pdf'), join(srcHtmlDir, 'index.html'), join(srcHtmlDir, 'figures')]) {
  if (!existsSync(p)) { console.error(`missing: ${p}`); process.exit(1); }
}
mkdirSync(out, { recursive: true });
rmSync(join(out, 'figures'), { recursive: true, force: true });
cpSync(join(paperDir, 'paper.pdf'), join(out, 'paper.pdf'));
cpSync(join(srcHtmlDir, 'figures'), join(out, 'figures'), { recursive: true });

// Self-host MathJax 3.2.2 (same version the page asks for): the bundle, its fonts and TeX extensions.
const mj = join(blog, 'node_modules', 'mathjax', 'es5');
const mjOut = join(blog, 'public', 'vendor', 'mathjax', 'es5');
rmSync(join(blog, 'public', 'vendor', 'mathjax'), { recursive: true, force: true });
for (const rel of ['tex-chtml.js', 'output/chtml/fonts/woff-v2', 'input/tex/extensions', 'ui']) {
  cpSync(join(mj, rel), join(mjOut, rel), { recursive: true });
}
cpSync(join(blog, 'node_modules', 'mathjax', 'LICENSE'), join(blog, 'public', 'vendor', 'mathjax', 'LICENSE'));

let html = readFileSync(join(srcHtmlDir, 'index.html'), 'utf8');
const swaps = [
  [/<link rel="stylesheet" href="\.\.\/style\.css">/, '<link rel="stylesheet" href="/papers/pi-chaos/paper.css">\n<link rel="icon" href="/favicon.svg" type="image/svg+xml">'],
  [/https:\/\/cdn\.jsdelivr\.net\/npm\/mathjax@3\.2\.2\/es5\/tex-chtml\.js/, '/vendor/mathjax/es5/tex-chtml.js'],
  [/<header class="site">[\s\S]*?<\/header>/,
    '<header class="site"><a class="brand" href="/"><span class="mark">AB</span>Research notes</a>' +
    '<nav><a href="/">Home</a><a href="/stories/">Stories</a><a href="/articles/">Articles</a><a href="/papers/">Papers</a><a href="/about/">About</a><a class="ext" href="https://anurawg.in">anurawg.in</a></nav></header>'],
  [/<p class="crumbs">[\s\S]*?<\/p>/, '<p class="crumbs"><a href="/">Home</a> / <a href="/papers/">Papers</a> / Full text</p>'],
  [/href="\.\.\/project\/"/g, `href="${STORY}"`],
  [/href="\.\.\/"/g, 'href="/"'],
];
for (const [re, to] of swaps) {
  if (!re.test(html)) console.warn(`note: pattern not found, left as is: ${re}`);
  html = html.replace(re, to);
}
writeFileSync(join(out, 'index.html'), html);
if (/cdn\.jsdelivr|\.\.\/style\.css/.test(html)) console.warn('warning: external or old references remain in index.html');
console.log('synced paper.pdf, index.html, figures/ and MathJax into public/');
