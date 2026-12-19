import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import istanbul from 'vite-plugin-istanbul';

export default defineConfig({
  plugins: [
    react(),
    // Instrumenta el código en "npm run dev" para medir la cobertura de las pruebas E2E (Cypress).
    // No afecta al sitio publicado: el build no se instrumenta.
    istanbul({ include: 'src/*', exclude: ['node_modules', 'src/__tests__', 'src/test'], extension: ['.js', '.jsx'] }),
  ],
  base: './', // permite publicar en GitHub Pages (subcarpeta)
  server: { port: 5173, strictPort: true },
});
