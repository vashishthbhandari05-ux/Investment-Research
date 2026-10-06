// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Deployed as a GitHub Pages project site:
// https://vashishthbhandari05-ux.github.io/Investment-Research/
export default defineConfig({
  site: 'https://vashishthbhandari05-ux.github.io',
  base: '/Investment-Research',
  trailingSlash: 'always',
  integrations: [mdx()],
});
