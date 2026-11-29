import React from 'react';
import { Tooltip } from '@carbon/react';
import type {
  NavigationRailItem,
  NavigationRailLinkComponent,
} from './types';

export interface RailLinkProps {
  item: NavigationRailItem;
  active: boolean;
  /** Rail expandido (ícone e rótulo) ou compacto (só ícone, com tooltip). */
  expanded: boolean;
  /** Na lista do Menu mobile, o item usa o layout do rail expandido sem o tooltip. */
  context?: 'rail' | 'mobile-menu';
  linkAs?: NavigationRailLinkComponent;
  onNavigate?: (item: NavigationRailItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Destino do rail (".Navigation Rail Item"). É um link (RT 17); o selecionado tem
 * aria-current="page"; o destino sem clique tem aria-disabled="true", fica sem href
 * para não navegar e continua no foco do teclado (RT 09).
 */
export function RailLink({
  item,
  active,
  expanded,
  context = 'rail',
  linkAs,
  onNavigate,
}: RailLinkProps) {
  const LinkComponent = (linkAs ?? 'a') as React.ElementType;
  const showLabel = expanded || context === 'mobile-menu';
  // RT 03 e RT 06: 32 px só no destino ativo do modo compacto.
  const iconSize = !showLabel && active ? 32 : 24;
  const disabled = Boolean(item.disabled);

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }
    onNavigate?.(item, event);
  };

  const linkProps: Record<string, unknown> = {
    className: [
      'nuance-rail__link',
      active && 'nuance-rail__link--active',
      disabled && 'nuance-rail__link--disabled',
    ]
      .filter(Boolean)
      .join(' '),
    'aria-current': active ? 'page' : undefined,
    'aria-disabled': disabled ? 'true' : undefined,
    'data-item-id': item.id,
    onClick: handleClick,
  };

  if (disabled) {
    // Sem href o link não navega; role e tabIndex mantêm o anúncio e o foco do teclado.
    linkProps.role = 'link';
    linkProps.tabIndex = 0;
  } else {
    linkProps.href = item.href;
  }

  const icon = (
    <span className="nuance-rail__icon" data-size={iconSize} aria-hidden="true">
      {item.renderIcon({ size: iconSize, active, expanded: showLabel })}
    </span>
  );

  if (showLabel) {
    return (
      <LinkComponent {...linkProps}>
        {icon}
        <span className="nuance-rail__label">{item.label}</span>
      </LinkComponent>
    );
  }

  // Compacto: o rótulo aparece num tooltip do Carbon no hover e no foco (RT 14)
  // e vira o nome acessível do link pelo aria-labelledby do Tooltip (RT 17).
  return (
    <Tooltip label={item.label} align="right" className="nuance-rail__tooltip">
      <LinkComponent {...linkProps}>{icon}</LinkComponent>
    </Tooltip>
  );
}
