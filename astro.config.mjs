import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bhavishya-it.dev',
  base: '/',
  output: 'static',
  compressHTML: true,
  build: {
    assets: '_astro'
  }
});
