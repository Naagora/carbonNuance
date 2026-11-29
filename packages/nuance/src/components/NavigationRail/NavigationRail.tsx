import React, { useId, useRef, useState } from 'react';
import { IconButton } from '@carbon/react';
import { SidePanelClose, SidePanelOpen } from '@carbon/icons-react';
import { NuanceLogo } from '../../brand/NuanceLogo';
import { RailLink } from './RailLink';
import { ProfileButton } from './ProfileButton';
import { useControllableState, useDismiss, useMediaQuery } from './hooks';
import type { NavigationRailItem, NavigationRailProps } from './types';

const DEFAULT_BRAND = {
  compact: <NuanceLogo variant="symbol" />,
  expanded: <NuanceLogo variant="horizontal" />,
};

/**
 * Navigation rail da Nuance (HT-007).
 *
 * - A partir de 672 px: rail lateral com os modos compacto (64 px) e expandido (280 px).
 * - Abaixo de 672 px: barra inferior com os destinos `mobile.placement = 'bar'`,
 *   o item Menu (destinos `placement = 'menu'`) e o Perfil (RT 19).
 *
 * O componente é genérico (RT 18): quais destinos existem, a ordem, o endereço
 * e se o clique está ativo vêm da lista `items`, mantida pela aplicação.
 */
export function NavigationRail(props: NavigationRailProps) {
  const {
    items,
    activeId: activeIdProp,
    defaultActiveId,
    expanded: expandedProp,
    defaultExpanded = true,
    onExpandedChange,
    onNavigate,
    linkAs,
    brand = DEFAULT_BRAND,
    userName,
    avatar,
    profileMenuOpen: profileMenuOpenProp,
    onProfileMenuOpenChange,
    onProfileClick,
    renderProfileMenu,
    mobileMenu,
    profileLabel = 'Perfil',
    ariaLabel = 'Navegação principal',
    toggleLabel = 'Alternar navegação',
    profileAriaLabel,
    mobileBreakpoint = 672,
    forceLayout,
    defaultMobileMenuOpen = false,
    className,
    id,
  } = props;

  const [activeId, setActiveId] = useControllableState<string | undefined>(
    activeIdProp,
    defaultActiveId
  );
  const [expanded, setExpanded] = useControllableState<boolean>(
    expandedProp,
    defaultExpanded,
    onExpandedChange
  );
  const [profileOpen, setProfileOpen] = useControllableState<boolean>(
    profileMenuOpenProp,
    false,
    onProfileMenuOpenChange
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(defaultMobileMenuOpen);

  const isWide = useMediaQuery(`(min-width: ${mobileBreakpoint}px)`, true);
  const layout = forceLayout ?? (isWide ? 'rail' : 'mobile');

  const uid = useId();
  const profileMenuId = `${uid}-profile-menu`;
  const mobileMenuId = `${uid}-mobile-menu`;

  const profileButtonRef = useRef<HTMLButtonElement>(null);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const closeProfile = () => setProfileOpen(false);

  // Fechar ao clicar fora do menu ou de novo no Perfil (HU003-PLT-02, CA 01.4); Esc também fecha.
  useDismiss(profileOpen, [profileButtonRef, profileMenuRef], (reason) => {
    closeProfile();
    if (reason === 'escape') profileButtonRef.current?.focus();
  });
  useDismiss(mobileMenuOpen, [menuButtonRef, mobileMenuRef], (reason) => {
    setMobileMenuOpen(false);
    if (reason === 'escape') menuButtonRef.current?.focus();
  });

  const handleNavigate = (
    item: NavigationRailItem,
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    onNavigate?.(item, event);
    if (activeIdProp === undefined) setActiveId(item.id);
    setMobileMenuOpen(false);
  };

  const handleProfileClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onProfileClick?.(event);
    setProfileOpen(!profileOpen);
    setMobileMenuOpen(false);
  };

  const profileMenu =
    profileOpen && renderProfileMenu ? (
      <div
        ref={profileMenuRef}
        id={profileMenuId}
        className={`nuance-rail__profile-menu nuance-rail__profile-menu--${layout}`}>
        {renderProfileMenu({
          close: () => {
            closeProfile();
            profileButtonRef.current?.focus();
          },
        })}
      </div>
    ) : null;

  const rootClass = (modifier: string) =>
    ['nuance-rail', modifier, className].filter(Boolean).join(' ');

  if (layout === 'mobile') {
    const barItems = items.filter((item) => item.mobile?.placement === 'bar');
    const menuItems = items.filter((item) => item.mobile?.placement !== 'bar');
    // RT 19: quando a página em uso é de um destino do Menu, o Menu fica selecionado.
    const menuSelected = menuItems.some((item) => item.id === activeId);

    return (
      <nav
        id={id}
        aria-label={ariaLabel}
        className={rootClass('nuance-rail--mobile')}
        data-layout="mobile">
        {mobileMenuOpen && (
          <div ref={mobileMenuRef} id={mobileMenuId} className="nuance-rail__mobile-menu">
            <ul className="nuance-rail__items">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <RailLink
                    item={item}
                    active={item.id === activeId}
                    expanded
                    context="mobile-menu"
                    linkAs={linkAs}
                    onNavigate={handleNavigate}
                  />
                </li>
              ))}
            </ul>
          </div>
        )}
        {profileMenu}
        <ul className="nuance-rail__bar">
          {mobileMenu && menuItems.length > 0 && (
            <li className="nuance-rail__bar-cell">
              <button
                ref={menuButtonRef}
                type="button"
                className={[
                  'nuance-rail__bar-item',
                  menuSelected && 'nuance-rail__bar-item--active',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-expanded={mobileMenuOpen}
                aria-controls={mobileMenuOpen ? mobileMenuId : undefined}
                data-item-id="__menu"
                onClick={() => {
                  setMobileMenuOpen(!mobileMenuOpen);
                  setProfileOpen(false);
                }}>
                <span className="nuance-rail__icon" data-size={24} aria-hidden="true">
                  {mobileMenu.renderIcon({ size: 24, active: menuSelected, expanded: false })}
                </span>
                <span className="nuance-rail__bar-label">{mobileMenu.label}</span>
              </button>
            </li>
          )}
          {barItems.map((item) => (
            <li key={item.id} className="nuance-rail__bar-cell">
              <BarLink
                item={item}
                active={item.id === activeId}
                linkAs={linkAs}
                onNavigate={handleNavigate}
              />
            </li>
          ))}
          <li className="nuance-rail__bar-cell">
            <ProfileButton
              ref={profileButtonRef}
              variant="mobile"
              userName={userName}
              avatarSrc={avatar?.src}
              menuOpen={profileOpen}
              menuId={profileMenuId}
              mobileLabel={profileLabel}
              ariaLabel={profileAriaLabel}
              onClick={handleProfileClick}
            />
          </li>
        </ul>
      </nav>
    );
  }

  return (
    <nav
      id={id}
      aria-label={ariaLabel}
      className={rootClass(expanded ? 'nuance-rail--expanded' : 'nuance-rail--compact')}
      data-layout="rail"
      data-expanded={expanded}>
      <div className="nuance-rail__brand">{expanded ? brand.expanded : brand.compact}</div>
      <div className="nuance-rail__toggle-wrap">
        <IconButton
          className="nuance-rail__toggle"
          kind="secondary"
          size="sm"
          align="right"
          label={toggleLabel}
          aria-expanded={expanded}
          data-icon={expanded ? 'side-panel--close' : 'side-panel--open'}
          onClick={() => setExpanded(!expanded)}>
          {expanded ? <SidePanelClose /> : <SidePanelOpen />}
        </IconButton>
      </div>
      <div className="nuance-rail__divider" role="presentation" />
      <ul className="nuance-rail__items">
        {items.map((item) => (
          <li key={item.id}>
            <RailLink
              item={item}
              active={item.id === activeId}
              expanded={expanded}
              linkAs={linkAs}
              onNavigate={handleNavigate}
            />
          </li>
        ))}
      </ul>
      <div className="nuance-rail__spacer" />
      <div className="nuance-rail__divider" role="presentation" />
      <div className="nuance-rail__footer">
        <ProfileButton
          ref={profileButtonRef}
          variant={expanded ? 'rail-expanded' : 'rail-compact'}
          userName={userName}
          avatarSrc={avatar?.src}
          menuOpen={profileOpen}
          menuId={profileMenuId}
          ariaLabel={profileAriaLabel}
          onClick={handleProfileClick}
        />
        {profileMenu}
      </div>
    </nav>
  );
}

interface BarLinkProps {
  item: NavigationRailItem;
  active: boolean;
  linkAs?: NavigationRailProps['linkAs'];
  onNavigate: (item: NavigationRailItem, event: React.MouseEvent<HTMLAnchorElement>) => void;
}

/** Destino na barra mobile (".Navigation Bar Item"): ícone de 24 px e rótulo curto. */
function BarLink({ item, active, linkAs, onNavigate }: BarLinkProps) {
  const LinkComponent = (linkAs ?? 'a') as React.ElementType;
  const disabled = Boolean(item.disabled);
  const label = item.mobile?.label ?? item.label;
  return (
    <LinkComponent
      className={[
        'nuance-rail__bar-item',
        active && 'nuance-rail__bar-item--active',
        disabled && 'nuance-rail__bar-item--disabled',
      ]
        .filter(Boolean)
        .join(' ')}
      href={disabled ? undefined : item.href}
      role={disabled ? 'link' : undefined}
      tabIndex={disabled ? 0 : undefined}
      aria-current={active ? 'page' : undefined}
      aria-disabled={disabled ? 'true' : undefined}
      aria-label={label !== item.label ? item.label : undefined}
      data-item-id={item.id}
      onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
        if (disabled) {
          event.preventDefault();
          return;
        }
        onNavigate(item, event);
      }}>
      <span className="nuance-rail__icon" data-size={24} aria-hidden="true">
        {item.renderIcon({ size: 24, active, expanded: false })}
      </span>
      <span className="nuance-rail__bar-label">{label}</span>
    </LinkComponent>
  );
}
