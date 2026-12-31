import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { legacyRedirects } from './src/data/legacy-redirects.mjs';

export default defineConfig({
  site: 'https://gabrewer.com',
  output: 'static',
  // Without an adapter, Astro emits instant HTML redirects for GitHub Pages.
  redirects: legacyRedirects,
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
