import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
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
