import type { Locator, Page } from '@playwright/test';
import { figmaThemeTokens } from '../src/theme/tokens.generated';

export type ThemeId = 'white' | 'g10' | 'g90' | 'g100';
export const THEMES: ThemeId[] = ['white', 'g10', 'g90', 'g100'];

/** Converte #rrggbb(aa) do Figma para o formato de getComputedStyle. */
export function cssColor(hex: string): string {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  if (h.length === 8) {
    return `rgba(${r}, ${g}, ${b}, ${roundAlpha(parseInt(h.slice(6, 8), 16) / 255)})`;
  }
  return `rgb(${r}, ${g}, ${b})`;
}

/** O navegador serializa o alfa com duas casas. */
function roundAlpha(a: number): number {
  return Math.round(a * 100) / 100;
}

/** Valor do Figma de um token num tema, no formato de getComputedStyle. */
export function token(name: string, theme: ThemeId = 'white'): string {
  const t = figmaThemeTokens[name];
  if (!t) throw new Error(`Token sem valor do Figma: ${name}`);
  return cssColor(t[theme]);
}

/** Normaliza as cores rgba de um valor calculado (alfa com duas casas) para comparar com cssColor. */
export function normalize(value: string): string {
  return value.replace(/rgba?\(([^)]+)\)/g, (_m, inner: string) => {
    const [r, g, b, a] = inner.split(',').map((x) => x.trim());
    if (a === undefined) return `rgb(${r}, ${g}, ${b})`;
    const alpha = roundAlpha(parseFloat(a));
    return alpha === 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${alpha})`;
  });
}

export async function style(locator: Locator, prop: string): Promise<string> {
  return locator.evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), prop);
}

export async function box(locator: Locator) {
  const b = await locator.boundingBox();
  if (!b) throw new Error('Elemento sem caixa');
  return b;
}

export async function openBoard(page: Page, theme: ThemeId = 'white') {
  await page.goto(`/?theme=${theme}`);
  await page.getByRole('heading', { name: /Avaliação visual dos CAs/ }).waitFor();
  // A barra de temas do playground fica fixa no topo; nos prints de evidência ela não deve cobrir as seções.
  await page.addStyleTag({ content: '.pg-toolbar { position: static !important; }' });
  await page.evaluate(() => document.fonts.ready);
}

export async function login(page: Page, opts: { theme?: ThemeId; route?: string } = {}) {
  await page.goto(`/?view=app&theme=${opts.theme ?? 'white'}#${opts.route ?? '/inicio'}`);
  const enter = page.getByRole('button', { name: 'Entrar' });
  if (await enter.isVisible().catch(() => false)) await enter.click();
  if (opts.route) await page.evaluate((r) => (window.location.hash = `#${r}`), opts.route);
  await page.getByTestId('app').waitFor();
}
