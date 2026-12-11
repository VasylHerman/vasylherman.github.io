import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://vasylherman.github.io',
  integrations: [sitemap()],
});
