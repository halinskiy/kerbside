import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the site from a subpath, Cloudflare from the
// root. DEPLOY_TARGET=pages switches the base, nothing else changes.
const base = process.env.DEPLOY_TARGET === 'pages' ? '/kerbside/' : '/';

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    // `npm run dev` serves the UI; `npm run dev:api` runs the Worker
    // on 8787 so the booking form posts somewhere real in dev.
    proxy: {
      '/api': { target: 'http://127.0.0.1:8787', changeOrigin: true },
    },
  },
  build: {
    target: 'es2022',
    cssTarget: 'safari16',
  },
});
