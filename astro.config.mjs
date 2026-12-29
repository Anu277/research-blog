// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeWrapTables from './src/lib/rehype-wrap-tables.mjs';

export default defineConfig({
  site: 'https://blog.anurawg.in',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [mdx(), sitemap()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [[rehypeKatex, { output: 'html', strict: false }], rehypeWrapTables],
    }),
  },
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
});
