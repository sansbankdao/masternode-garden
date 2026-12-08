// packages/web/astro.config.mjs — Masternode Garden
// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://masternodegarden.com',
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
