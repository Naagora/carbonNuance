import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { sharedCss, packageRoot } from './vite.shared';

/** Visualização local: espelha o quadro "HT-007 · Avaliação visual dos CAs" do Figma. */
export default defineConfig({
  root: path.resolve(packageRoot, 'playground'),
  plugins: [react()],
  css: sharedCss,
  resolve: {
    alias: {
      '@naagora/design-system/icons': path.resolve(packageRoot, 'src/icons.ts'),
      '@naagora/design-system': path.resolve(packageRoot, 'src/index.ts'),
    },
  },
  server: { port: 5178, strictPort: true },
  preview: { port: 5178, strictPort: true },
  build: { outDir: path.resolve(packageRoot, 'playground-dist'), emptyOutDir: true },
});
