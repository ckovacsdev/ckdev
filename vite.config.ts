import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Stamped at build time, for the footer's "Last Updated" date
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
  server: {
    // In production the Cloudflare worker (worker/index.ts) serves this route
    proxy: {
      '/api/gitlab-contributions': {
        target: 'https://gitlab.com',
        changeOrigin: true,
        rewrite: () => '/users/crkovacs11/calendar.json',
      },
    },
  },
})
