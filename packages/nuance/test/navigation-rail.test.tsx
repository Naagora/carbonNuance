/**
 * Testes de componente (jsdom) dos critérios de aceite da HT-007.
 * Os critérios de medida, cor calculada e breakpoint ficam em e2e/ (navegador real).
 */
import React, { useState } from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { render, screen, within, fireEvent, act, renderHook } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToStaticMarkup } from 'react-dom/server';
import {
  AirlineManageGates,
  Credentials,
  Home,
  Hospital,
  List,
  Menu,
  SidePanelClose,
  SidePanelOpen,
} from '@carbon/icons-react';
import { NavigationRail } from '../src/components/NavigationRail/NavigationRail';
import { getInitials } from '../src/components/NavigationRail/Avatar';
import { useSessionRailMode } from '../src/components/NavigationRail/hooks';
import type { NavigationRailProps } from '../src/components/NavigationRail/types';
import {
  ALL_DELIVERED,
  buildDestinations,
  DEFAULT_DELIVERED,
  mobileMenu,
} from '../playground/destinations';
import { figmaThemeTokens, brandPrimitives } from '../src/theme/tokens.generated';

const items = buildDestinations(ALL_DELIVERED);

function renderRail(props: Partial<NavigationRailProps> = {}) {
  return render(
    <NavigationRail
      items={items}
      userName="Natan Albuquerque"
      forceLayout="rail"
      mobileMenu={mobileMenu}
      {...props}
    />
  );
}

const nav = () => screen.getByRole('navigation', { name: 'Navegação principal' });
const links = () => within(nav()).getAllByRole('link');
const svgOf = (el: Element) => el.querySelector('svg')!;

describe('HT-007 · navigation rail', () => {
  test('CA 03 · destinos na ordem Início, Estabelecimentos, Médicos, Listas e Contatos Nuance, com os ícones da RT 05', () => {
    renderRail({ defaultExpanded: true });
    expect(links().map((a) => a.textContent)).toEqual([
      'Início',
      'Estabelecimentos',
      'Médicos',
      'Listas',
      'Contatos Nuance',
    ]);
    const expected = [Home, Hospital, AirlineManageGates, List, Credentials];
    links().forEach((a, i) => {
      const Icon = expected[i];
      const reference = document.createElement('div');
      reference.innerHTML = renderToStaticMarkup(<Icon size={24} />);
      expect(svgOf(a).innerHTML).toBe(svgOf(reference).innerHTML);
    });
  });

  test('CA 05 · destino selecionado com classe de seleção e aria-current; os demais sem', () => {
    renderRail({ activeId: 'medicos' });
    const [inicio, , medicos] = links();
    expect(medicos).toHaveClass('nuance-rail__link--active');
    expect(medicos).toHaveAttribute('aria-current', 'page');
    expect(inicio).not.toHaveClass('nuance-rail__link--active');
    expect(inicio).not.toHaveAttribute('aria-current');
  });

  test('CA 06 · no compacto, ícone do selecionado com 32 px e os demais com 24 px; no expandido, todos com 24 px', () => {
    const { unmount } = renderRail({ activeId: 'medicos', expanded: false });
    expect(links().map((a) => svgOf(a).getAttribute('width'))).toEqual(['24', '24', '32', '24', '24']);
    unmount();
    renderRail({ activeId: 'medicos', expanded: true });
    expect(links().map((a) => svgOf(a).getAttribute('width'))).toEqual(['24', '24', '24', '24', '24']);
  });

  test('CA 07 · alternar o modo mantém o destino selecionado', async () => {
    const user = userEvent.setup();
    renderRail({ defaultActiveId: 'listas', defaultExpanded: true });
    const toggle = screen.getByRole('button', { name: 'Alternar navegação' });
    await user.click(toggle);
    expect(nav()).toHaveClass('nuance-rail--compact');
    expect(within(nav()).getByRole('link', { current: 'page' })).toHaveAttribute('data-item-id', 'listas');
    await user.click(toggle);
    expect(nav()).toHaveClass('nuance-rail--expanded');
    expect(within(nav()).getByRole('link', { current: 'page' })).toHaveAttribute('data-item-id', 'listas');
  });

  test('CA 08 · começa expandido; um login novo volta a começar expandido; o modo se mantém entre páginas', () => {
    const { result, rerender } = renderHook(({ id }) => useSessionRailMode(id), {
      initialProps: { id: 'login-1' },
    });
    expect(result.current[0]).toBe(true);
    act(() => result.current[1](false));
    expect(result.current[0]).toBe(false);
    // Navegar entre páginas = o mesmo identificador de sessão.
    rerender({ id: 'login-1' });
    expect(result.current[0]).toBe(false);
    // Novo login.
    rerender({ id: 'login-2' });
    expect(result.current[0]).toBe(true);
    expect(window.localStorage.getItem('nuance-rail-expanded:login-1')).toBeNull();
  });

  test('CA 17 · ao recarregar a página na mesma sessão, o modo escolhido é mantido', () => {
    const first = renderHook(() => useSessionRailMode('sessao-a'));
    act(() => first.result.current[1](false));
    first.unmount();
    // "Recarregar" = montar de novo com o mesmo identificador de sessão.
    const second = renderHook(() => useSessionRailMode('sessao-a'));
    expect(second.result.current[0]).toBe(false);
  });

  test('CA 10 · antes de a seção ser entregue, o clique no destino não muda a página', async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    render(
      <NavigationRail
        items={buildDestinations(DEFAULT_DELIVERED)}
        userName="Natan Albuquerque"
        forceLayout="rail"
        activeId="inicio"
        onNavigate={onNavigate}
      />
    );
    const medicos = links()[2];
    expect(medicos).not.toHaveAttribute('href');
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    medicos.dispatchEvent(click);
    expect(click.defaultPrevented).toBe(true);
    await user.click(medicos);
    expect(onNavigate).not.toHaveBeenCalled();
    expect(within(nav()).getByRole('link', { current: 'page' })).toHaveAttribute('data-item-id', 'inicio');
  });

  test('CA 11 · avatar mostra as iniciais (primeiro e último nome) ou a foto, e muda sem novo login', () => {
    expect(getInitials('Natan Albuquerque')).toBe('NA');
    expect(getInitials('maria aparecida de souza')).toBe('MS');
    expect(getInitials('Ana')).toBe('A');
    const { rerender, container } = renderRail({ userName: 'Natan Albuquerque' });
    expect(container.querySelector('.nuance-rail__avatar')).toHaveTextContent('NA');
    // Salvar o cadastro: a aplicação passa o novo nome/foto, sem desmontar o rail.
    rerender(
      <NavigationRail
        items={items}
        userName="Beatriz Costa"
        avatar={{ src: 'data:image/png;base64,iVBORw0KGgo=' }}
        forceLayout="rail"
      />
    );
    expect(container.querySelector('.nuance-rail__avatar img')).toHaveAttribute('src', 'data:image/png;base64,iVBORw0KGgo=');
    expect(screen.getByRole('button', { name: 'Beatriz Costa' })).toBeInTheDocument();
  });

  test('CA 12 · o clique no Perfil abre o menu do usuário; clicar de novo ou fora fecha', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <button type="button">fora</button>
        <NavigationRail
          items={items}
          userName="Natan Albuquerque"
          forceLayout="rail"
          renderProfileMenu={() => (
            <ul role="menu" aria-label="Menu do usuário">
              <li role="menuitem">Sair</li>
            </ul>
          )}
        />
      </div>
    );
    const profile = screen.getByRole('button', { name: 'Natan Albuquerque' });
    expect(profile).toHaveAttribute('aria-haspopup', 'menu');
    expect(profile).toHaveAttribute('aria-expanded', 'false');
    await user.click(profile);
    expect(screen.getByRole('menu', { name: 'Menu do usuário' })).toBeInTheDocument();
    expect(profile).toHaveAttribute('aria-expanded', 'true');
    await user.click(profile);
    expect(screen.queryByRole('menu')).toBeNull();
    await user.click(profile);
    await user.click(screen.getByRole('button', { name: 'fora' }));
    expect(screen.queryByRole('menu')).toBeNull();
    await user.click(profile);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).toBeNull();
    expect(profile).toHaveFocus();
  });

  test('CA 13 · no compacto cada destino tem nome acessível; aria-current no selecionado; aria-expanded no botão', async () => {
    const user = userEvent.setup();
    renderRail({ defaultExpanded: false, activeId: 'inicio' });
    for (const name of ['Início', 'Estabelecimentos', 'Médicos', 'Listas', 'Contatos Nuance']) {
      expect(within(nav()).getByRole('link', { name })).toBeInTheDocument();
    }
    expect(within(nav()).getByRole('link', { name: 'Início' })).toHaveAttribute('aria-current', 'page');
    const toggle = screen.getByRole('button', { name: 'Alternar navegação' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
  });

  test('CA 14 · destino sem clique com aria-disabled="true", sem estilo de hover e alcançável pelo teclado', async () => {
    const user = userEvent.setup();
    render(
      <NavigationRail
        items={buildDestinations({ ...ALL_DELIVERED, medicos: false })}
        userName="Natan Albuquerque"
        forceLayout="rail"
        expanded
        activeId="inicio"
      />
    );
    const medicos = within(nav()).getByRole('link', { name: 'Médicos' });
    expect(medicos).toHaveAttribute('aria-disabled', 'true');
    expect(medicos).toHaveClass('nuance-rail__link--disabled');
    expect(medicos).not.toHaveClass('nuance-rail__link--active');
    // Tab percorre: botão de alternar, Início, Estabelecimentos, Médicos.
    await user.tab();
    await user.tab();
    await user.tab();
    await user.tab();
    expect(medicos).toHaveFocus();
    // A regra de "sem hover" está no CSS do componente; o teste e2e confere a cor calculada.
    const scss = fs.readFileSync(
      path.resolve(__dirname, '../src/components/NavigationRail/_navigation-rail.scss'),
      'utf8'
    );
    expect(scss).toMatch(/\.nuance-rail__link--disabled:hover[\s\S]*?background-color:\s*transparent/);
  });

  test('CA 15 · no compacto o rótulo fica num tooltip do Carbon, ligado ao link', () => {
    renderRail({ defaultExpanded: false });
    const link = within(nav()).getByRole('link', { name: 'Listas' });
    const tooltipId = link.getAttribute('aria-labelledby')!;
    const tooltip = document.getElementById(tooltipId)!;
    expect(tooltip).toHaveTextContent('Listas');
    expect(tooltip.closest('.cds--popover-container')).not.toBeNull();
  });

  test('CA 18 · componentes sem cores fixas no código', () => {
    const dirs = ['../src/components', '../src/brand'];
    const files = dirs.flatMap((d) => {
      const abs = path.resolve(__dirname, d);
      return fs
        .readdirSync(abs, { recursive: true, encoding: 'utf8' })
        .filter((f) => /\.(tsx?|s?css)$/.test(f) && !/\.test\./.test(f))
        .map((f) => path.join(abs, f));
    });
    expect(files.length).toBeGreaterThan(5);
    const forbidden =
      /#[0-9a-fA-F]{3,8}\b|rgba?\(|hsla?\(|\b(white|black|red|blue|gray|grey|green|yellow|orange|purple)\b\s*[;)]/;
    for (const file of files) {
      const code = fs
        .readFileSync(file, 'utf8')
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/.*$/gm, '');
      expect({ file: path.basename(file), match: code.match(forbidden)?.[0] ?? null }).toEqual({
        file: path.basename(file),
        match: null,
      });
    }
  });

  test('CA 19 · ícones do pacote oficial @carbon/icons-react', () => {
    const src = fs.readFileSync(path.resolve(__dirname, '../playground/destinations.tsx'), 'utf8');
    expect(src).toMatch(/from '@naagora\/design-system\/icons'/);
    expect(fs.readFileSync(path.resolve(__dirname, '../src/icons.ts'), 'utf8')).toMatch(
      /export \* from '@carbon\/icons-react'/
    );
    const railSrc = fs.readFileSync(
      path.resolve(__dirname, '../src/components/NavigationRail/NavigationRail.tsx'),
      'utf8'
    );
    expect(railSrc).toMatch(/from '@carbon\/icons-react'/);
    expect(railSrc).not.toMatch(/<svg|<path/);
  });

  test('CA 20 · o componente não tem nome de seção; mudar a lista não exige mudar o componente', () => {
    const dir = path.resolve(__dirname, '../src/components/NavigationRail');
    const code = fs
      .readdirSync(dir)
      .filter((f) => /\.tsx?$/.test(f))
      .map((f) => fs.readFileSync(path.join(dir, f), 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, ''))
      .join('\n');
    for (const name of ['Início', 'Inicio', 'Estabelecimentos', 'Médicos', 'Medicos', 'Listas', 'Contatos']) {
      expect(code).not.toContain(name);
    }
    // Um destino novo e um clique ativado, só pela configuração.
    const extra = [
      ...buildDestinations(DEFAULT_DELIVERED),
      { id: 'novo', label: 'Seção nova', href: '#/novo', renderIcon: ({ size }: { size: 24 | 32 }) => <List size={size} /> },
    ];
    renderRail({ items: extra, expanded: true });
    expect(links()).toHaveLength(6);
    expect(within(nav()).getByRole('link', { name: 'Seção nova' })).toHaveAttribute('href', '#/novo');
  });

  test('CA 21 · na barra mobile: Menu, Listas, Contatos e Perfil, nesta ordem', () => {
    renderRail({ forceLayout: 'mobile', activeId: 'listas' });
    const cells = nav().querySelectorAll('.nuance-rail__bar > li');
    expect([...cells].map((c) => c.textContent)).toEqual(['Menu', 'Listas', 'Contatos', 'NAPerfil']);
    expect(within(nav()).getByRole('link', { name: 'Contatos Nuance' })).toBeInTheDocument();
    expect(within(nav()).getByRole('link', { name: 'Listas' })).toHaveAttribute('aria-current', 'page');
    const menuIcon = document.createElement('div');
    menuIcon.innerHTML = renderToStaticMarkup(<Menu size={24} />);
    expect(svgOf(cells[0]).innerHTML).toBe(svgOf(menuIcon).innerHTML);
    expect(screen.queryByRole('button', { name: 'Alternar navegação' })).toBeNull();
  });

  test('CA 22 · o item Menu reúne Início, Estabelecimentos e Médicos; fica selecionado quando a página é de um deles', async () => {
    const user = userEvent.setup();
    renderRail({ forceLayout: 'mobile', defaultActiveId: 'medicos' });
    const menuButton = within(nav()).getByRole('button', { name: 'Menu' });
    expect(menuButton).toHaveClass('nuance-rail__bar-item--active');
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    const list = document.getElementById(menuButton.getAttribute('aria-controls')!)!;
    expect(within(list).getAllByRole('link').map((a) => a.textContent)).toEqual([
      'Início',
      'Estabelecimentos',
      'Médicos',
    ]);
    expect(within(list).getByRole('link', { name: 'Médicos' })).toHaveAttribute('aria-current', 'page');
    await user.click(within(list).getByRole('link', { name: 'Início' }));
    expect(document.getElementById(menuButton.getAttribute('aria-controls') ?? '')).toBeNull();
  });

  test('CA 23 · na barra inferior, o Perfil abre o menu do usuário', async () => {
    const user = userEvent.setup();
    renderRail({
      forceLayout: 'mobile',
      renderProfileMenu: () => <ul role="menu" aria-label="Menu do usuário" />,
    });
    const profile = within(nav()).getByRole('button', { name: /Perfil/ });
    expect(profile).toHaveAttribute('aria-haspopup', 'menu');
    await user.click(profile);
    expect(screen.getByRole('menu', { name: 'Menu do usuário' })).toBeInTheDocument();
  });

  test('CA 24 · botão de alternar com side-panel--open no compacto e side-panel--close no expandido', async () => {
    const user = userEvent.setup();
    renderRail({ defaultExpanded: true });
    const toggle = screen.getByRole('button', { name: 'Alternar navegação' });
    const ref = (Icon: typeof SidePanelOpen) => {
      const d = document.createElement('div');
      d.innerHTML = renderToStaticMarkup(<Icon />);
      return svgOf(d).innerHTML;
    };
    expect(svgOf(toggle).innerHTML).toBe(ref(SidePanelClose));
    expect(toggle).toHaveClass('cds--btn--secondary', 'cds--btn--sm', 'cds--btn--icon-only');
    await user.click(toggle);
    expect(svgOf(toggle).innerHTML).toBe(ref(SidePanelOpen));
  });

  test('CA 25 · logo: partes escuras com Gray 100 nos temas claros e Logo addon nos escuros; partes azuis com Blue 60', () => {
    expect(figmaThemeTokens['logo-primary']).toEqual({
      white: brandPrimitives['gray-100'],
      g10: brandPrimitives['gray-100'],
      g90: brandPrimitives['logo-addon'],
      g100: brandPrimitives['logo-addon'],
    });
    expect(figmaThemeTokens['logo-accent']).toEqual({
      white: brandPrimitives['blue-60'],
      g10: brandPrimitives['blue-60'],
      g90: brandPrimitives['blue-60'],
      g100: brandPrimitives['blue-60'],
    });
    const generated = fs.readFileSync(path.resolve(__dirname, '../src/theme/_overrides.generated.scss'), 'utf8');
    expect(generated).toMatch(/:root,\n\.cds--white \{[\s\S]*?--cds-logo-primary: var\(--brand-gray-100, #151719\);/);
    expect(generated).toMatch(/\.cds--g100 \{[\s\S]*?--cds-logo-primary: var\(--brand-logo-addon, #f5ede2\);/);
    const { container } = renderRail({ expanded: true });
    expect(container.querySelectorAll('.nuance-logo__primary').length).toBeGreaterThan(0);
    expect(container.querySelectorAll('.nuance-logo__accent').length).toBeGreaterThan(0);
  });

  test('RT 17 · o rail fica num nav "Navegação principal"; os destinos são links', () => {
    renderRail();
    expect(nav().tagName).toBe('NAV');
    expect(links()).toHaveLength(5);
  });

  test('RT 18 · onNavigate recebe o destino e o rail não controlado atualiza a seleção', async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn((_item, e: React.MouseEvent) => e.preventDefault());
    renderRail({ onNavigate, defaultActiveId: 'inicio', expanded: true });
    await user.click(within(nav()).getByRole('link', { name: 'Listas' }));
    expect(onNavigate).toHaveBeenCalledWith(expect.objectContaining({ id: 'listas' }), expect.anything());
    expect(within(nav()).getByRole('link', { current: 'page' })).toHaveTextContent('Listas');
  });
});

// Controlado pela aplicação: a seleção vem da rota (RT 15 / CA 09).
test('CA 09 · nas telas internas de uma seção, o destino da seção continua selecionado', () => {
  function App() {
    const [route, setRoute] = useState('/estabelecimentos/123');
    const activeId = route.split('/').filter(Boolean)[0];
    return (
      <>
        <button type="button" onClick={() => setRoute('/estabelecimentos/123/contatos')}>
          interna
        </button>
        <NavigationRail items={items} userName="N A" forceLayout="rail" activeId={activeId} />
      </>
    );
  }
  render(<App />);
  expect(within(nav()).getByRole('link', { current: 'page' })).toHaveAttribute('data-item-id', 'estabelecimentos');
  fireEvent.click(screen.getByRole('button', { name: 'interna' }));
  expect(within(nav()).getByRole('link', { current: 'page' })).toHaveAttribute('data-item-id', 'estabelecimentos');
});
