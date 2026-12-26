import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  // El generador de PDF (unos 470 KB comprimidos) va en su propio archivo y se carga solo al final.
  build: { chunkSizeWarningLimit: 1600 },
  test: { environment: 'jsdom', setupFiles: './src/test/setup.ts' },
});
