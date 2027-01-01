import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages can't send security headers, so the policy ships as a <meta> tag.
// Adding a new third-party service? Allow its host here or the browser will block it.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://use.typekit.net https://p.typekit.net",
  "font-src 'self' https://use.typekit.net",
  "img-src 'self' data: https://p.typekit.net",
  "connect-src 'self' https://api.github.com https://api.emailjs.com",
  "object-src 'self'",
  "frame-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

// Build only: the dev server relies on inline scripts for hot reload.
const cspMeta = () => ({
  name: 'csp-meta',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: { 'http-equiv': 'Content-Security-Policy', content: CSP },
      injectTo: 'head-prepend',
    },
  ],
});

export default defineConfig({
  plugins: [react(), cspMeta()],
  envPrefix: 'REACT_APP_', // keeps the existing .env working
  build: {
    outDir: 'build',
    license: { fileName: 'third-party-licenses.txt' },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/setupTests.js',
  },
});
