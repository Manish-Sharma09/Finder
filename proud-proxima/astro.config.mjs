// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://fontfinderai.com',
  // One self-hosted family for the whole shade card: Archivo, variable in weight (100–900) and
  // width (62–125%). Expanded heavy for display, normal width for reading, condensed for printed
  // figures. Source: Google Fonts (SIL Open Font License), latin subset.
  // Astro writes a metric-matched fallback so the swap from Arial moves body text as little as it can.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Archivo',
      cssVariable: '--font-archivo',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fonts/archivo-var-latin.woff2'],
            weight: '100 900',
            style: 'normal',
            stretch: '62% 125%',
          },
        ],
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
