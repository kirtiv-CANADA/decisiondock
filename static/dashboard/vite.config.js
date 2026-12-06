// vite.config.js
// base './' is REQUIRED: Forge serves the app from a sub-path,
// so files must be loaded with relative paths.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'build', // manifest.yml points to static/dashboard/build
  },
});
