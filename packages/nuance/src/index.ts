/**
 * @naagora/design-system
 *
 * Carbon Design System completo (@carbon/react) com o tema da Nuance e os
 * componentes próprios da plataforma. Importar este módulo também carrega o CSS
 * (Carbon + tema + fontes IBM Plex + navigation rail).
 */
import './fonts/plex.css';
import './styles/index.scss';

export * from '@carbon/react';

export { NuanceTheme, NUANCE_THEMES } from './theme/NuanceTheme';
export type { NuanceThemeName, NuanceThemeProps } from './theme/NuanceTheme';

export { NuanceLogo } from './brand/NuanceLogo';
export type { NuanceLogoProps, NuanceLogoVariant } from './brand/NuanceLogo';

export { NavigationRail } from './components/NavigationRail/NavigationRail';
export { getInitials } from './components/NavigationRail/Avatar';
export { useSessionRailMode } from './components/NavigationRail/hooks';
export type {
  NavigationRailProps,
  NavigationRailItem,
  NavigationRailIconProps,
  NavigationRailItemMobile,
  NavigationRailAvatar,
  NavigationRailLinkComponent,
} from './components/NavigationRail/types';
