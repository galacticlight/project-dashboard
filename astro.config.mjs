import { defineConfig } from 'astro/config';
// SITE and BASE are set by the deploy workflow (base path /project-dashboard/); defaults suit local preview.
export default defineConfig({
  site: process.env.SITE || 'https://galacticlight.github.io',
  base: process.env.BASE || '/',
  output: 'static',
});
