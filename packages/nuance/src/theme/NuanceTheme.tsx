import React from 'react';
import { Theme } from '@carbon/react';

export type NuanceThemeName = 'white' | 'g10' | 'g90' | 'g100';

export const NUANCE_THEMES: Array<{ id: NuanceThemeName; label: string }> = [
  { id: 'white', label: 'White' },
  { id: 'g10', label: 'Gray 10' },
  { id: 'g90', label: 'Gray 90' },
  { id: 'g100', label: 'Gray 100' },
];

export interface NuanceThemeProps extends React.HTMLAttributes<HTMLElement> {
  /** Tema da coleção "Theme" do Figma: White, Gray 10, Gray 90 ou Gray 100. */
  theme?: NuanceThemeName;
  as?: React.ElementType;
  children?: React.ReactNode;
}

/**
 * Aplica um dos quatro temas da Nuance. Usa o `Theme` do Carbon (classes
 * cds--white, cds--g10, cds--g90 e cds--g100); as cores da Nuance vêm do CSS
 * do pacote, que sobrescreve os tokens dessas classes.
 */
export function NuanceTheme({ theme = 'white', ...rest }: NuanceThemeProps) {
  return <Theme theme={theme} {...rest} />;
}
