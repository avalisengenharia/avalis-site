// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { paginasNoindex } from './src/data/indexacao.mjs';

import { DOMINIO } from './src/data/site.mjs';
const SITE_URL = DOMINIO;

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'always',
  build: { format: 'directory' },
  compressHTML: true,
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      // Páginas noindex nunca entram no sitemap.
      filter: (page) => {
        const path = new URL(page).pathname;
        return !paginasNoindex.includes(path);
      },
      changefreq: 'monthly',
    }),
  ],
});
