// @ts-check

import mdx from '@astrojs/mdx';
import expressiveCode from 'astro-expressive-code';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

import partytown from '@astrojs/partytown';
import { buildSitemapLastmodMap } from './src/lib/sitemap-lastmod.mjs';

const sitemapLastmod = buildSitemapLastmodMap();

// astro-expressive-code's external /_astro/ec.*.css isn't served by the Astro 7
// dev server (404), so inline the code-block styles in dev; builds keep the
// cacheable external stylesheet.
const isDev = process.argv.includes('dev');

// https://astro.build/config
export default defineConfig({
    site: 'https://insidert.com',
  redirects: {
    '/blog': '/notes',
    '/blog/[slug]': '/notes/[slug]',
  },
  integrations: [expressiveCode({ emitExternalStylesheet: !isDev }), mdx({
    components: {
      Callout: './src/components/article/Callout.astro',
    },
  }), sitemap({
    filter: (page) => !page.includes('/success') && !page.includes('/blog'),
    serialize(item) {
      const pathname = decodeURIComponent(new URL(item.url).pathname);
      const lastmod = sitemapLastmod.get(pathname);
      if (lastmod) item.lastmod = lastmod;
      return item;
    },
  }), partytown({
    config: {
      forward: ['dataLayer.push'],
    },
  })],
});