import { defineConfig } from 'vite';
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/ATLAS-WORLD/' : '/',
  server: { host: '0.0.0.0', allowedHosts: true },
  build: { rollupOptions: { input: 'dev.html' } },
}));
