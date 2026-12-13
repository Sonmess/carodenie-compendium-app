import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages serves the app from /<repo-name>/
const base = process.env.BASE_PATH ?? '/carodenie-compedium-app/'

export default defineConfig({
  base,
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'apple-touch-icon-180x180.png'],
      manifest: {
        name: 'Čarodenie – sprievodca hrou',
        short_name: 'Čarodenie',
        description: 'Počítadlo bodov a pravidlá ku stolovej hre Čarodenie',
        id: base,
        start_url: base,
        scope: base,
        lang: 'sk',
        dir: 'ltr',
        categories: ['games', 'entertainment', 'utilities'],
        theme_color: '#2a1b47',
        background_color: '#1a1030',
        display: 'standalone',
        display_override: ['standalone', 'minimal-ui'],
        orientation: 'portrait',
        icons: [
          { src: 'pwa-64x64.png', sizes: '64x64', type: 'image/png' },
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
        shortcuts: [
          { name: 'Nová hra', short_name: 'Nová hra', url: base + '#/hra', icons: [{ src: 'pwa-192x192.png', sizes: '192x192' }] },
          { name: 'Pravidlá', short_name: 'Pravidlá', url: base + '#/pravidla', icons: [{ src: 'pwa-192x192.png', sizes: '192x192' }] },
          { name: 'História hier', short_name: 'História', url: base + '#/historia', icons: [{ src: 'pwa-192x192.png', sizes: '192x192' }] },
        ],
        screenshots: [
          { src: 'screenshots/intro-narrow.webp', sizes: '810x1755', type: 'image/webp', form_factor: 'narrow', label: 'Úvodná obrazovka' },
          { src: 'screenshots/rules-narrow.webp', sizes: '810x1755', type: 'image/webp', form_factor: 'narrow', label: 'Pravidlá s vyhľadávaním' },
          { src: 'screenshots/new-game-narrow.webp', sizes: '810x1755', type: 'image/webp', form_factor: 'narrow', label: 'Nová hra' },
          { src: 'screenshots/intro-wide.webp', sizes: '1280x720', type: 'image/webp', form_factor: 'wide', label: 'Úvodná obrazovka' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,webp,woff2}'],
        // Splash screens, screenshots and the share image are only needed at install/share time.
        globIgnores: ['splash/**', 'screenshots/**', 'og-image.jpg'],
      },
    }),
  ],
  test: {
    environment: 'node',
  },
})
