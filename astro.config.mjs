import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://gabrewer.com',
  output: 'static',
  // Without an adapter, Astro emits instant HTML redirects for GitHub Pages.
  redirects: {
    '/useful_links': { status: 301, destination: '/links/' },
    '/useful_links/5': { status: 301, destination: '/links/5/' },
    '/misleading-error-in-cluster-validation-wizard': {
      status: 301,
      destination: '/blog/misleading-error-in-cluster-validation-wizard/',
    },
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
