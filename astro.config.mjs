// @ts-check
import { defineConfig } from 'astro/config';

// Site URL for GitHub Pages. If you add a custom domain later
// (e.g. retronelynes.com), change `site` and add public/CNAME.
export default defineConfig({
  site: 'https://nelynes.github.io',
  base: '/',
  redirects: {
    // Old address, from when this page linked to Notion.
    '/reviews/mini-retro-reviews': '/reviews/2021-moon-escape/',
  },
});
