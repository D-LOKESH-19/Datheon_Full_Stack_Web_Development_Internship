import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  server: { port: 5010, strictPort: true },
  test: {
    environment: 'jsdom',
    setupFiles: './tests/setup.js',
  },
});
