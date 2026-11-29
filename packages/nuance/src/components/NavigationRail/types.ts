import type React from 'react';

/** Propriedades que o rail passa para o renderizador de ícone (HT-007, Recomendação 2). */
export interface NavigationRailIconProps {
  /** 32 no destino ativo do modo compacto; 24 nos demais casos (RT 03 e RT 06). */
  size: 24 | 32;
  active: boolean;
  expanded: boolean;
}

/** Posição do destino na barra inferior da versão mobile (RT 19). */
export interface NavigationRailItemMobile {
  /** `bar`: item próprio na barra. `menu`: entra na lista aberta pelo item Menu. */
  placement: 'bar' | 'menu';
  /** Rótulo curto usado só na barra (ex.: "Contatos"). */
  label?: string;
}

/**
 * Destino do rail. O componente não conhece nenhuma seção pelo nome (RT 18):
 * a lista, a ordem, o endereço e a indicação de clique vêm da aplicação.
 */
export interface NavigationRailItem {
  id: string;
  label: string;
  /** Endereço da tela principal do destino. */
  href?: string;
  /** Destino sem clique (RT 09): aria-disabled, sem hover, continua no foco do teclado. */
  disabled?: boolean;
  renderIcon: (props: NavigationRailIconProps) => React.ReactNode;
  /** Obrigatório para o destino aparecer na barra mobile. Sem isso, ele vai para o Menu. */
  mobile?: NavigationRailItemMobile;
}

export interface NavigationRailAvatar {
  /** Foto do cadastro. Sem foto, o avatar mostra as iniciais (RT 12). */
  src?: string;
}

/** Componente de link para integrar com o roteador (ex.: `Link` do react-router). */
export type NavigationRailLinkComponent = React.ElementType<
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href?: string;
    ref?: React.Ref<HTMLAnchorElement>;
  }
>;

export interface NavigationRailProps {
  /** Lista de destinos, em ordem. Aceita qualquer quantidade (RT 18). */
  items: NavigationRailItem[];

  /** Destino selecionado, vindo da rota atual (RT 15). Controlado. */
  activeId?: string;
  /** Destino selecionado inicial, para uso não controlado. */
  defaultActiveId?: string;

  /** Modo expandido. Controlado (RT 10). */
  expanded?: boolean;
  /** Modo inicial, para uso não controlado. Padrão: `true` (RT 10). */
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;

  /**
   * Chamado no clique de um destino com clique. Para roteadores de SPA, chame
   * `event.preventDefault()` e navegue pela aplicação.
   */
  onNavigate?: (item: NavigationRailItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
  /** Componente usado nos links dos destinos. Padrão: `a`. */
  linkAs?: NavigationRailLinkComponent;

  /** Marca no topo. Padrão: `NuanceLogo` (símbolo no compacto, horizontal no expandido). */
  brand?: { compact: React.ReactNode; expanded: React.ReactNode };

  /** Nome do usuário (HU002-PER-01, CA 04). */
  userName: string;
  /** Foto do usuário. Sem `src`, o avatar mostra as iniciais. */
  avatar?: NavigationRailAvatar;

  /** Abertura do menu do usuário (HU003-PLT-02). Controlado pela aplicação, se informado. */
  profileMenuOpen?: boolean;
  onProfileMenuOpenChange?: (open: boolean) => void;
  /** Clique no item Perfil (rail e barra mobile). */
  onProfileClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  /**
   * Conteúdo do menu do usuário. O rail cuida da posição, de fechar ao clicar
   * fora e de fechar com Esc; as opções vêm da HU003-PLT-02.
   */
  renderProfileMenu?: (helpers: { close: () => void }) => React.ReactNode;

  /** Item Menu da barra mobile (RT 19). */
  mobileMenu?: {
    label: string;
    renderIcon: (props: NavigationRailIconProps) => React.ReactNode;
  };
  /** Rótulo do Perfil na barra mobile. Padrão: "Perfil". */
  profileLabel?: string;

  /** Nome acessível do `nav`. Padrão: "Navegação principal" (RT 17). */
  ariaLabel?: string;
  /** Rótulo do botão de alternar. Padrão: "Alternar navegação" (RT 10). */
  toggleLabel?: string;
  /** Rótulo acessível do item Perfil. Padrão: "Perfil: {userName}". */
  profileAriaLabel?: string;

  /**
   * Largura mínima do rail lateral, em px. Padrão: 672 (breakpoint md do Carbon, RT 19).
   * Exposto só para testes e para o playground; a HT fixa 672.
   */
  mobileBreakpoint?: number;
  /** Força o layout, ignorando a largura da janela. Uso do playground e de testes visuais. */
  forceLayout?: 'rail' | 'mobile';
  /** Abre a lista do Menu mobile na montagem. Uso do playground (exemplo do quadro de avaliação). */
  defaultMobileMenuOpen?: boolean;

  className?: string;
  id?: string;
}
