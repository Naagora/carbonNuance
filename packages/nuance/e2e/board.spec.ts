/**
 * CAs visuais da HT-007 no quadro de avaliação local (espelho do quadro do Figma).
 * Cores comparadas com os valores exportados do Figma (src/theme/tokens.generated.ts).
 */
import { test, expect } from '@playwright/test';
import { box, normalize, openBoard, style, THEMES, token } from './helpers';

test.describe('quadro de avaliação', () => {
  test('CA 02 · 64 px no compacto e 280 px no expandido', async ({ page }) => {
    await openBoard(page);
    const expanded = page.getByTestId('rail-expanded').locator('nav');
    const compact = page.getByTestId('rail-compact').locator('nav');
    expect((await box(expanded)).width).toBe(280);
    expect((await box(compact)).width).toBe(64);
  });

  test('RT 04 · estrutura vertical: logo 64, divisor 1, 16 no topo, destinos de 56, perfil 64', async ({ page }) => {
    await openBoard(page);
    const rail = page.getByTestId('rail-expanded').locator('nav');
    const top = (await box(rail)).y;
    expect((await box(rail.locator('.nuance-rail__brand'))).height).toBe(64);
    expect((await box(rail.locator('.nuance-rail__divider').first())).height).toBe(1);
    const firstLink = await box(rail.getByRole('link').first());
    expect(firstLink.y - top).toBe(64 + 1 + 16);
    for (const link of await rail.getByRole('link').all()) expect((await box(link)).height).toBe(56);
    expect((await box(rail.locator('.nuance-rail__profile'))).height).toBe(64);
  });

  test('CA 05 · selecionado: background-selected, faixa de 3 px border-interactive, ícone e rótulo primários', async ({ page }) => {
    for (const theme of THEMES) {
      await openBoard(page, theme);
      const active = page.getByTestId('rail-expanded').locator('[aria-current="page"]');
      await expect(active).toHaveText('Médicos');
      expect(normalize(await style(active, 'background-color'))).toBe(token('background-selected', theme));
      expect(normalize(await style(active, 'box-shadow'))).toBe(
        `${token('border-interactive', theme)} 3px 0px 0px 0px inset`
      );
      expect(normalize(await style(active.locator('.nuance-rail__icon'), 'color'))).toBe(token('icon-primary', theme));
      expect(normalize(await style(active.locator('.nuance-rail__label'), 'color'))).toBe(token('text-primary', theme));
      const other = page.getByTestId('rail-expanded').getByRole('link', { name: 'Listas' });
      expect(await style(other, 'background-color')).toBe('rgba(0, 0, 0, 0)');
      expect(normalize(await style(other.locator('.nuance-rail__icon'), 'color'))).toBe(token('icon-secondary', theme));
      expect(normalize(await style(other.locator('.nuance-rail__label'), 'color'))).toBe(token('text-secondary', theme));
    }
  });

  test('CA 06 · no compacto, ícone selecionado com 32 px e demais com 24 px', async ({ page }) => {
    await openBoard(page);
    const icons = page.getByTestId('rail-compact').locator('.nuance-rail__link svg');
    const sizes = [];
    for (const icon of await icons.all()) sizes.push((await box(icon)).width);
    expect(sizes).toEqual([24, 24, 32, 24, 24]);
  });

  test('RT 08 · rótulo IBM Plex Sans SemiBold 14, 16 px de margem e 16 px entre ícone e rótulo', async ({ page }) => {
    await openBoard(page);
    const link = page.getByTestId('rail-expanded').getByRole('link', { name: 'Listas' });
    const label = link.locator('.nuance-rail__label');
    expect(await style(label, 'font-family')).toContain('IBM Plex Sans');
    expect(await style(label, 'font-weight')).toBe('600');
    expect(await style(label, 'font-size')).toBe('14px');
    const l = await box(link);
    const i = await box(link.locator('svg'));
    const t = await box(label);
    expect(Math.round(i.x - l.x)).toBe(16);
    expect(Math.round(t.x - (i.x + i.width))).toBe(16);
    expect(await page.evaluate(() => document.fonts.check('600 14px "IBM Plex Sans"'))).toBe(true);
  });

  test('CA 14 e CA 18 · hover, pressionado e foco com tokens; destino sem clique sem hover e no foco do teclado', async ({ page }) => {
    await openBoard(page);
    const rail = page.getByTestId('rail-expanded');
    const listas = rail.getByRole('link', { name: 'Listas' });
    await listas.hover();
    expect(normalize(await style(listas, 'background-color'))).toBe(token('background-hover'));
    await page.mouse.down();
    expect(normalize(await style(listas, 'background-color'))).toBe(token('background-active'));
    await page.mouse.up();
    const medicos = rail.getByRole('link', { name: 'Médicos' });
    await page.mouse.move(0, 0);
    await medicos.hover();
    expect(normalize(await style(medicos, 'background-color'))).toBe(token('background-selected-hover'));

    // Foco pelo teclado: borda interna de 2 px com o token focus.
    await page.mouse.move(0, 0);
    await rail.getByRole('link', { name: 'Estabelecimentos' }).focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Tab');
    const focused = rail.getByRole('link', { name: 'Estabelecimentos' });
    expect(await style(focused, 'outline-style')).toBe('solid');
    expect(await style(focused, 'outline-width')).toBe('2px');
    expect(await style(focused, 'outline-offset')).toBe('-2px');
    expect(normalize(await style(focused, 'outline-color'))).toBe(token('focus'));

    const disabled = page.getByTestId('rail-disabled').getByRole('link', { name: 'Médicos' });
    await expect(disabled).toHaveAttribute('aria-disabled', 'true');
    await disabled.hover();
    expect(await style(disabled, 'background-color')).toBe('rgba(0, 0, 0, 0)');
    expect(await style(disabled, 'cursor')).toBe('default');
    await page.getByTestId('rail-disabled').getByRole('link', { name: 'Estabelecimentos' }).focus();
    await page.keyboard.press('Tab');
    await expect(disabled).toBeFocused();
  });

  test('CA 15 · no compacto, o rótulo aparece em tooltip no hover e no foco', async ({ page }) => {
    await openBoard(page);
    const frame = page.getByTestId('rail-tooltip');
    const listas = frame.getByRole('link', { name: 'Listas' });
    await listas.hover();
    const tooltip = frame.locator('.cds--popover--open .cds--popover-content', { hasText: 'Listas' });
    await expect(tooltip).toBeVisible();
    await page.mouse.move(0, 0);
    await expect(tooltip).toBeHidden();
    await frame.getByRole('link', { name: 'Médicos' }).focus();
    await expect(frame.locator('.cds--popover--open .cds--popover-content', { hasText: 'Médicos' })).toBeVisible();
    const tip = await box(frame.locator('.cds--popover--open .cds--popover-content', { hasText: 'Médicos' }));
    const link = await box(frame.getByRole('link', { name: 'Médicos' }));
    expect(tip.x).toBeGreaterThan(link.x + link.width - 1); // à direita
    await page.screenshot({ path: 'e2e/evidence/ca15-tooltip.png', clip: { x: link.x - 8, y: link.y - 16, width: 260, height: 90 } });
  });

  test('CA 16 · nome longo numa linha, com reticências', async ({ page }) => {
    await openBoard(page);
    const name = page.getByTestId('profile-long').locator('.nuance-rail__user-name');
    expect(await style(name, 'white-space')).toBe('nowrap');
    expect(await style(name, 'text-overflow')).toBe('ellipsis');
    expect((await box(name)).height).toBe(18);
    const overflow = await name.evaluate((el) => el.scrollWidth > el.clientWidth);
    expect(overflow).toBe(true);
    await page.getByTestId('profile-long').screenshot({ path: 'e2e/evidence/ca16-nome-longo.png' });
  });

  test('CA 11 · sem foto, avatar redondo de 32 px com as iniciais text-inverse em background-inverse', async ({ page }) => {
    for (const theme of THEMES) {
      await openBoard(page, theme);
      const avatar = page.getByTestId('rail-expanded').locator('.nuance-rail__avatar');
      await expect(avatar).toHaveText('NA');
      const b = await box(avatar);
      expect([b.width, b.height]).toEqual([32, 32]);
      expect(await style(avatar, 'border-radius')).toBe('50%');
      expect(normalize(await style(avatar, 'background-color'))).toBe(token('background-inverse', theme));
      expect(normalize(await style(avatar, 'color'))).toBe(token('text-inverse', theme));
    }
  });

  test('CA 24 · botão do Carbon secundário, pequeno, 32 × 32 px, no topo e sobre a borda direita', async ({ page }) => {
    await openBoard(page);
    for (const [id, icon] of [
      ['rail-expanded', 'side-panel--close'],
      ['rail-compact', 'side-panel--open'],
    ] as const) {
      const rail = page.getByTestId(id).locator('nav');
      const toggle = rail.getByRole('button', { name: 'Alternar navegação' });
      await expect(toggle).toHaveAttribute('data-icon', icon);
      const t = await box(toggle);
      const r = await box(rail);
      expect([t.width, t.height]).toEqual([32, 32]);
      expect(t.y).toBe(r.y);
      // Sobre a borda direita: começa na borda de 1 px (no Figma, right −31 no compacto e −32 no expandido).
      expect(Math.abs(t.x - (r.x + r.width))).toBeLessThanOrEqual(1);
      expect(normalize(await style(toggle, 'background-color'))).toBe(token('button-secondary'));
    }
  });

  test('CA 25 · logo: Gray 100 nos temas claros, Logo addon nos escuros e Blue 60 nas partes azuis', async ({ page }) => {
    await openBoard(page);
    for (const theme of THEMES) {
      const tile = page.getByTestId(`logo-${theme}`);
      for (const part of await tile.locator('.nuance-logo__primary').all()) {
        expect(normalize(await style(part, 'fill'))).toBe(token('logo-primary', theme));
      }
      for (const part of await tile.locator('.nuance-logo__accent').all()) {
        expect(normalize(await style(part, 'fill'))).toBe(token('logo-accent', theme));
      }
    }
    expect(token('logo-primary', 'white')).toBe('rgb(21, 23, 25)'); // Gray 100
    expect(token('logo-primary', 'g100')).toBe('rgb(245, 237, 226)'); // Logo addon
    expect(token('logo-accent', 'g90')).toBe('rgb(31, 114, 193)'); // Blue 60
    await page.locator('#ca-logo').screenshot({ path: 'e2e/evidence/ca25-logo-temas.png' });
  });

  test('CA 21 e CA 22 · barra mobile: Menu, Listas, Contatos e Perfil; Menu selecionado para os destinos dele', async ({ page }) => {
    await openBoard(page);
    const bar = page.getByTestId('bar-inicio').locator('nav');
    await expect(bar.locator('.nuance-rail__bar > li')).toHaveText(['Menu', 'Listas', 'Contatos', 'NAPerfil']);
    const menu = bar.getByRole('button', { name: 'Menu' });
    expect(normalize(await style(menu, 'background-color'))).toBe(token('background-selected'));
    expect(normalize(await style(menu, 'box-shadow'))).toBe(`${token('border-interactive')} 0px 3px 0px 0px inset`);
    expect((await box(bar)).height).toBe(65);
    for (const cell of await bar.locator('.nuance-rail__bar > li').all()) expect((await box(cell)).width).toBe(90);
    const cells320 = page.getByTestId('bar-320').locator('.nuance-rail__bar > li');
    for (const cell of await cells320.all()) expect((await box(cell)).width).toBe(80);
    const label = page.getByTestId('bar-listas').getByRole('link', { name: 'Listas' }).locator('.nuance-rail__bar-label');
    expect(await style(label, 'font-size')).toBe('12px');
    const open = page.getByTestId('bar-menu-open');
    await expect(open.locator('.nuance-rail__mobile-menu').getByRole('link')).toHaveText(['Início', 'Estabelecimentos', 'Médicos']);
    await page.locator('#ca-mobile').screenshot({ path: 'e2e/evidence/ca21-22-mobile.png' });
  });

  test('evidência · quadro nos quatro temas', async ({ page }) => {
    for (const theme of THEMES) {
      await openBoard(page, theme);
      await page.locator('#ca-modos').screenshot({ path: `e2e/evidence/quadro-modos-${theme}.png` });
    }
  });
});
