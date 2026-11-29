import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { sharedCss } from './vite.shared';

/**
 * Faz o `dist/index.js` importar o `styles.css`, para que um único
 * `import ... from '@naagora/design-system'` carregue também o CSS
 * (Carbon + tema + fontes + rail). O CSS continua disponível em
 * `@naagora/design-system/styles.css` para quem preferir importar à parte.
 */
function importCssFromEntry(): Plugin {
  return {
    name: 'nuance:import-css-from-entry',
    generateBundle(_options, bundle) {
      const entry = bundle['index.js'];
      if (entry && entry.type === 'chunk') {
        entry.code = `import './styles.css';\n${entry.code}`;
      }
    },
  };
}

const externals = [
  /^react($|\/)/,
  /^react-dom($|\/)/,
  /^@carbon\/react($|\/)/,
  /^@carbon\/icons-react($|\/)/,
];

export default defineConfig({
  plugins: [react(), importCssFromEntry()],
  css: sharedCss,
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: true,
    cssCodeSplit: false,
    // Em modo biblioteca o Vite embute os assets (fontes) no CSS como data URI.
    lib: {
      entry: { index: 'src/index.ts', icons: 'src/icons.ts' },
      formats: ['es'],
    },
    rollupOptions: {
      external: (id) => externals.some((re) => re.test(id)),
      output: {
        assetFileNames: (asset) =>
          asset.names?.some((n) => n.endsWith('.css')) ? 'styles.css' : 'assets/[name][extname]',
      },
    },
  },
});
