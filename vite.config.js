import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// En GitHub Pages el workflow define VITE_BASE=/nombre-del-repo/
const base = process.env.VITE_BASE || '/';

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      manifest: {
        name: 'TicketExpress+', short_name: 'TicketExpress', lang: 'es',
        description: 'Compra y gestión de boletos para eventos',
        start_url: base, scope: base, display: 'standalone',
        background_color: '#f8f7fc', theme_color: '#5b21b6',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        navigateFallback: `${base}index.html`,
        globPatterns: ['**/*.{js,css,html,png,svg}'],
        globIgnores: ['api/**'],
        runtimeCaching: [
          { urlPattern: ({ url }) => url.pathname.includes('/api/'), handler: 'NetworkFirst',
            options: { cacheName: 'api', networkTimeoutSeconds: 3 } },
          { urlPattern: ({ request }) => request.destination === 'image', handler: 'CacheFirst',
            options: { cacheName: 'imagenes', expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 } } },
        ],
      },
    }),
  ],
});
