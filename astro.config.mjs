import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Served from the user site repo (mhasan-cmt.github.io), so no `base` is needed.
export default defineConfig({
  site: 'https://mhasan-cmt.github.io',
  integrations: [sitemap()],
});
