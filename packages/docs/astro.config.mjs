// packages/docs/astro.config.mjs — Masternode Garden
// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://masternodegarden.com',
  output: 'static',
  integrations: [
    starlight({
      title: 'Masternode Garden',
      description: 'Documentation for Masternode Garden.',
      customCss: ['./src/styles/tailwind.css'],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/sansbankdao/masternode-garden',
        },
      ],
      sidebar: [
        {
          label: 'Guides',
          items: [{ label: 'Getting started', slug: 'guides/getting-started' }],
        },
        {
          label: 'Reference',
          items: [{ autogenerate: { directory: 'reference' } }],
        },
      ],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
