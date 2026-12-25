import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/little-oaks-montessori/',
  build: {
    target: 'es2022',
    sourcemap: true
  }
});