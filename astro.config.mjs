// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Основной домен после ребрендинга. Старый smart-travel.kz → 301 на этот (см. README).
export default defineConfig({
  site: 'https://makantravel.kz',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  image: {
    layout: 'constrained',
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
