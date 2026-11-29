/**
 * Espelho local do quadro "HT-007 · Avaliação visual dos CAs" do Figma
 * (node 11362:1514), com o rail nos layouts Compacto, Expandido e Mobile e nos
 * quatro temas.
 */
import React from 'react';
import {
  NavigationRail,
  NuanceTheme,
  NUANCE_THEMES,
  type NuanceThemeName,
  type NavigationRailProps,
} from '@naagora/design-system';
import { ALL_DELIVERED, buildDestinations, mobileMenu } from './destinations';

const items = buildDestinations(ALL_DELIVERED);
const itemsWithDisabled = buildDestinations({ ...ALL_DELIVERED, medicos: false });
const USER = 'Natan Albuquerque';

function Rail(props: Partial<NavigationRailProps> & { testId?: string }) {
  const { testId, ...rest } = props;
  return (
    <div className="pg-rail-frame" data-testid={testId}>
      <NavigationRail
        items={items}
        userName={USER}
        forceLayout="rail"
        mobileMenu={mobileMenu}
        {...rest}
      />
    </div>
  );
}

function Bar(
  props: Partial<NavigationRailProps> & { width: number; caption: string; testId?: string }
) {
  const { width, caption, testId, ...rest } = props;
  return (
    <figure className="pg-figure">
      <div className="pg-bar-frame" style={{ width }} data-testid={testId}>
        <NavigationRail
          items={items}
          userName={USER}
          forceLayout="mobile"
          mobileMenu={mobileMenu}
          {...rest}
        />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Section({ id, title, children, note }: { id: string; title: string; children: React.ReactNode; note?: React.ReactNode }) {
  return (
    <section className="pg-section" id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <div className="pg-row">{children}</div>
      {note && <p className="pg-note">{note}</p>}
    </section>
  );
}

const STATES = ['padrao', 'hover', 'pressionado', 'foco'] as const;
const STATE_LABEL = { padrao: 'Padrão', hover: 'Hover', pressionado: 'Pressionado', foco: 'Foco' };

function ItemState({ selected, state }: { selected: boolean; state: (typeof STATES)[number] }) {
  const one = [items[2]];
  return (
    <figure className="pg-figure">
      <div className={`pg-item-states pg-force-${state}`} data-testid={`state-${selected ? 'sel' : 'unsel'}-${state}`}>
        {[false, true].map((expanded) => (
          <div key={String(expanded)} className="pg-item-clip" style={{ width: expanded ? 280 : 64 }}>
            <NavigationRail
              items={one}
              userName={USER}
              forceLayout="rail"
              expanded={expanded}
              activeId={selected ? one[0].id : undefined}
              className="pg-items-only"
            />
          </div>
        ))}
      </div>
      <figcaption>
        {selected ? 'Selecionado' : 'Não selecionado'} · {STATE_LABEL[state]}
      </figcaption>
    </figure>
  );
}

export function Board({ theme }: { theme: NuanceThemeName }) {
  return (
    <NuanceTheme theme={theme} className="pg-board">
      <header className="pg-board__header">
        <h1>HT-007 · Navigation rail · Avaliação visual dos CAs</h1>
        <p>
          Espelho do quadro do Figma, renderizado com o componente do pacote{' '}
          <code>@naagora/design-system</code>. Ícones de <code>@carbon/icons-react</code> e
          cores pelos tokens do tema ({NUANCE_THEMES.find((t) => t.id === theme)?.label}).
        </p>
      </header>

      <Section
        id="ca-modos"
        title="CA 02, CA 03, CA 04, CA 05, CA 06 e CA 24 · Modos, ordem dos destinos, seleção e botão de alternar">
        <figure className="pg-figure">
          <Rail testId="rail-expanded" defaultExpanded activeId="medicos" />
          <figcaption>Expandido · 280 px · Médicos selecionado · botão com side-panel--close</figcaption>
        </figure>
        <figure className="pg-figure">
          <Rail testId="rail-compact" defaultExpanded={false} activeId="medicos" />
          <figcaption>Compacto · 64 px · ícone selecionado em 32 px · botão com side-panel--open</figcaption>
        </figure>
      </Section>

      <Section
        id="ca-interacoes"
        title="CA 18 · Hover, pressionado e foco com tokens do Carbon · CA 14 · Destino sem clique"
        note={
          <>
            Tokens: background-hover, background-selected-hover, background-active e focus (borda
            de 2 px). Os estados acima são forçados só no playground, para espelhar o quadro; no
            componente eles vêm de :hover, :active e :focus-visible.
          </>
        }>
        <div className="pg-grid-4">
          {STATES.map((s) => (
            <ItemState key={`sel-${s}`} selected state={s} />
          ))}
          {STATES.map((s) => (
            <ItemState key={`uns-${s}`} selected={false} state={s} />
          ))}
        </div>
        <figure className="pg-figure">
          <div className="pg-items-only-frame" data-testid="rail-disabled">
            <NavigationRail
              items={itemsWithDisabled}
              userName={USER}
              forceLayout="rail"
              expanded
              activeId="inicio"
              className="pg-items-only"
            />
          </div>
          <figcaption>
            CA 14 · Médicos sem clique: aparência de “Não selecionado · Padrão”, sem hover,
            aria-disabled="true" e no foco do teclado
          </figcaption>
        </figure>
      </Section>

      <Section id="ca-tooltip" title="CA 15 · Rótulo em tooltip no modo compacto">
        <figure className="pg-figure">
          <div className="pg-items-only-frame" data-testid="rail-tooltip">
            <NavigationRail
              items={items}
              userName={USER}
              forceLayout="rail"
              expanded={false}
              activeId="inicio"
              className="pg-items-only"
            />
          </div>
          <figcaption>Hover ou foco num destino do modo compacto · Tooltip do Carbon, à direita</figcaption>
        </figure>
      </Section>

      <Section id="ca-perfil" title="CA 16 · Nome longo com reticências · CA 11 · Avatar com iniciais">
        <figure className="pg-figure">
          <div className="pg-profile-crop" data-testid="profile-long">
            <Rail
              defaultExpanded
              activeId="inicio"
              userName="Maria Aparecida de Albuquerque Figueiredo Santos"
            />
          </div>
          <figcaption>Nome em uma linha, terminando em reticências · sem foto, o avatar mostra as iniciais</figcaption>
        </figure>
      </Section>

      <Section
        id="ca-logo"
        title="Logo nos temas · Logo/logo-primary (Gray 100 nos temas claros, Logo addon nos escuros) e Logo/logo-accent (Blue 60)">
        {NUANCE_THEMES.map((t) => (
          <figure className="pg-figure" key={t.id}>
            <NuanceTheme theme={t.id} className="pg-logo-tile" data-testid={`logo-${t.id}`}>
              <div className="pg-top-crop">
                <Rail defaultExpanded activeId="inicio" />
              </div>
              <div className="pg-top-crop pg-top-crop--compact">
                <Rail defaultExpanded={false} activeId="inicio" />
              </div>
            </NuanceTheme>
            <figcaption>Tema {t.label}</figcaption>
          </figure>
        ))}
      </Section>

      <Section
        id="ca-mobile"
        title="CA 21, CA 22 e CA 23 · Versão mobile (abaixo de 672 px)"
        note="CA 23: o Perfil da barra abre o mesmo menu do usuário do computador (HU003-PLT-02).">
        <div className="pg-column">
          <Bar width={360} activeId="inicio" caption="360 px · página em uso: Início (no Menu)" testId="bar-inicio" />
          <Bar width={360} activeId="estabelecimentos" caption="360 px · página em uso: Estabelecimentos (no Menu)" />
          <Bar width={360} activeId="medicos" caption="360 px · página em uso: Médicos (no Menu)" />
          <Bar width={360} activeId="listas" caption="360 px · página em uso: Listas" testId="bar-listas" />
          <Bar width={360} activeId="contatos" caption="360 px · página em uso: Contatos Nuance" />
          <Bar width={320} activeId="listas" caption="320 px (breakpoint sm do Carbon) · Listas" testId="bar-320" />
        </div>
        <figure className="pg-figure pg-menu-open">
          <div className="pg-bar-frame pg-bar-frame--menu" style={{ width: 360 }} data-testid="bar-menu-open">
            <NavigationRail
              items={items}
              userName={USER}
              forceLayout="mobile"
              mobileMenu={mobileMenu}
              activeId="medicos"
              defaultMobileMenuOpen
            />
          </div>
          <figcaption>
            Menu aberto com Início, Estabelecimentos e Médicos (Médicos em uso) · exemplo do quadro:
            a forma de abertura fica com o protótipo
          </figcaption>
        </figure>
      </Section>
    </NuanceTheme>
  );
}
