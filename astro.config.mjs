import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://prezzo-ristrutturazione-cucina.it',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
