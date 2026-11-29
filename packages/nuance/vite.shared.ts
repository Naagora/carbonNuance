import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { UserConfig } from 'vite';

const here = path.dirname(fileURLToPath(import.meta.url));

/** Configuração de Sass comum ao build do pacote, ao playground e aos testes. */
export const sharedCss: UserConfig['css'] = {
  preprocessorOptions: {
    scss: {
      api: 'modern-compiler',
      quietDeps: true,
      silenceDeprecations: ['import', 'global-builtin'],
      loadPaths: [path.resolve(here, 'node_modules'), path.resolve(here, '../../node_modules')],
    },
  },
};

export const packageRoot = here;
