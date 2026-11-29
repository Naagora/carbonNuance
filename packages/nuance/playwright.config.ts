import { defineConfig } from '@playwright/test';

/**
 * Testes em navegador real contra o playground (quadro de avaliação e simulação).
 * Usa o Microsoft Edge instalado na máquina (channel "msedge"), sem baixar navegador.
 * Em CI, troque para `channel: 'chromium'` e rode `npx playwright install chromium`.
 */
export default defineConfig({
  testDir: 'e2e',
  outputDir: 'e2e/.results',
  fullyParallel: true,
  reporter: [['list'], ['json', { outputFile: 'e2e/evidence/results.json' }]],
  use: {
    baseURL: 'http://localhost:5178',
    channel: process.env.PW_CHANNEL ?? 'msedge',
    viewport: { width: 1512, height: 982 },
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'node ../../.yarn/releases/yarn-4.10.3.cjs vite --config vite.playground.config.ts',
    url: 'http://localhost:5178',
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
