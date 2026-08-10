import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: 'localhost',
    port: 5173,
  },
  build: {
    sourcemap: false,
    target: 'es2020',
  },
});
