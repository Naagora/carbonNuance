/**
 * CAs que dependem do uso na aplicação, exercitados na simulação do playground
 * (login, rotas e cadastro falsos). Confirmam o comportamento do componente e do
 * hook; a confirmação final é na aplicação real.
 */
import { test, expect } from '@playwright/test';
import { box, login } from './helpers';

const rail = (page: import('@playwright/test').Page) =>
  page.getByRole('navigation', { name: 'Navegação principal' });

test.describe('simulação da plataforma', () => {
  test('CA 01 · rail nas telas depois do login e fora da troca da senha e do complemento', async ({ page }) => {
    await login(page);
    await expect(rail(page)).toBeVisible();
    for (const route of ['/troca-senha', '/complemento']) {
      await page.evaluate((r) => (window.location.hash = `#${r}`), route);
      await expect(page.getByTestId('app')).toHaveAttribute('data-route', route);
      await expect(rail(page)).toHaveCount(0);
    }
    await page.evaluate(() => (window.location.hash = '#/inicio'));
    await expect(rail(page)).toBeVisible();
  });

  test('CA 04 · Perfil no rodapé em qualquer altura de tela', async ({ page }) => {
    await login(page);
    for (const height of [600, 982, 1400]) {
      await page.setViewportSize({ width: 1512, height });
      const profile = await box(rail(page).locator('.nuance-rail__profile'));
      expect(Math.round(profile.y + profile.height)).toBe(height);
    }
  });

  test('CA 07 · alternar o modo mantém a página e o destino selecionado', async ({ page }) => {
    await login(page);
    const before = page.url();
    await rail(page).getByRole('button', { name: 'Alternar navegação' }).click();
    await expect(rail(page)).toHaveClass(/nuance-rail--compact/);
    expect(page.url()).toBe(before);
    await expect(rail(page).getByRole('link', { name: 'Início' })).toHaveAttribute('aria-current', 'page');
  });

  test('CA 08 e CA 17 · começa expandido a cada login, mantém o modo entre páginas e ao recarregar', async ({ page }) => {
    await login(page);
    await expect(rail(page)).toHaveClass(/nuance-rail--expanded/);
    await rail(page).getByRole('button', { name: 'Alternar navegação' }).click();
    await expect(rail(page)).toHaveClass(/nuance-rail--compact/);
    // Navegar entre páginas.
    await page.getByRole('link', { name: /Ficha do estabelecimento/ }).click();
    await expect(rail(page)).toHaveClass(/nuance-rail--compact/);
    // Recarregar na mesma sessão (CA 17).
    await page.reload();
    await expect(rail(page)).toHaveClass(/nuance-rail--compact/);
    // Sair e entrar de novo.
    await rail(page).getByRole('button', { name: 'Natan Albuquerque' }).click();
    await page.getByRole('menuitem', { name: 'Sair' }).click();
    await page.getByRole('button', { name: 'Entrar' }).click();
    await expect(rail(page)).toHaveClass(/nuance-rail--expanded/);
  });

  test('CA 09 · nas telas internas de uma seção, o destino da seção continua selecionado', async ({ page }) => {
    await login(page, { route: '/estabelecimentos/123' });
    await expect(rail(page).getByRole('link', { name: 'Estabelecimentos' })).toHaveAttribute('aria-current', 'page');
  });

  test('CA 10 · antes de a seção ser entregue, o clique não muda a página; depois, muda', async ({ page }) => {
    await login(page);
    const medicos = rail(page).getByRole('link', { name: 'Médicos' });
    await expect(medicos).toHaveAttribute('aria-disabled', 'true');
    // force: o Playwright não clica em elementos com aria-disabled; o usuário pode clicar.
    await medicos.click({ force: true });
    await expect(page.getByTestId('app')).toHaveAttribute('data-route', '/inicio');
    // A HU da seção é entregue: muda só a configuração (CA 20).
    await page.getByText('medicos', { exact: true }).click();
    await expect(medicos).not.toHaveAttribute('aria-disabled');
    await medicos.click();
    await expect(page.getByTestId('app')).toHaveAttribute('data-route', '/medicos');
    await expect(medicos).toHaveAttribute('aria-current', 'page');
  });

  test('CA 11 e CA 12 · Perfil abre o menu; avatar e nome mudam ao salvar o cadastro, sem novo login', async ({ page }) => {
    await login(page);
    const profile = rail(page).getByRole('button', { name: 'Natan Albuquerque' });
    await profile.click();
    await expect(page.getByRole('menu', { name: 'Menu do usuário' })).toBeVisible();
    await expect(profile).toHaveAttribute('aria-expanded', 'true');
    // Clicar fora fecha (HU003-PLT-02, CA 01.4).
    await page.getByRole('heading', { level: 1 }).click();
    await expect(page.getByRole('menu')).toHaveCount(0);
    await profile.click();
    await page.getByRole('menuitem', { name: 'Meu cadastro' }).click();
    await page.getByLabel('Nome').fill('Beatriz Costa');
    await page.getByRole('button', { name: 'Salvar' }).click();
    await expect(rail(page).locator('.nuance-rail__avatar')).toHaveText('BC');
    await expect(rail(page).locator('.nuance-rail__user-name')).toHaveText('Beatriz Costa');
  });

  test('CA 21 · abaixo de 672 px a barra inferior; a partir de 672 px o rail lateral', async ({ page }) => {
    await login(page);
    await page.setViewportSize({ width: 671, height: 800 });
    await expect(rail(page)).toHaveAttribute('data-layout', 'mobile');
    const bar = await box(rail(page));
    expect(Math.round(bar.y + bar.height)).toBe(800);
    await page.screenshot({ path: 'e2e/evidence/ca21-671px.png' });
    await page.setViewportSize({ width: 672, height: 800 });
    await expect(rail(page)).toHaveAttribute('data-layout', 'rail');
  });

  test('CA 22 e CA 23 · na barra, Menu reúne os destinos e Perfil abre o menu do usuário', async ({ page }) => {
    await login(page);
    await page.setViewportSize({ width: 360, height: 760 });
    await rail(page).getByRole('button', { name: 'Menu' }).click();
    const list = rail(page).locator('.nuance-rail__mobile-menu');
    await expect(list.getByRole('link')).toHaveText(['Início', 'Estabelecimentos', 'Médicos']);
    await page.screenshot({ path: 'e2e/evidence/ca22-menu-aberto-360px.png' });
    await rail(page).getByRole('button', { name: /Perfil/ }).click();
    await expect(page.getByRole('menu', { name: 'Menu do usuário' })).toBeVisible();
    await expect(list).toHaveCount(0);
    await page.screenshot({ path: 'e2e/evidence/ca23-perfil-mobile.png' });
  });
});
