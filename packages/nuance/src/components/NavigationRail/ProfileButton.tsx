import React from 'react';
import { RailAvatar } from './Avatar';

export interface ProfileButtonProps {
  userName: string;
  avatarSrc?: string;
  menuOpen: boolean;
  menuId: string;
  variant: 'rail-expanded' | 'rail-compact' | 'mobile';
  /** Rótulo visível na barra mobile ("Perfil"). */
  mobileLabel?: string;
  ariaLabel?: string;
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

/**
 * Item Perfil (RT 12 e RT 17): botão com aria-haspopup="menu" e aria-expanded,
 * que indica se o menu do usuário está aberto.
 */
export const ProfileButton = React.forwardRef<HTMLButtonElement, ProfileButtonProps>(
  function ProfileButton(
    { userName, avatarSrc, menuOpen, menuId, variant, mobileLabel, ariaLabel, onClick },
    ref
  ) {
    const showName = variant === 'rail-expanded';
    return (
      <button
        ref={ref}
        type="button"
        className={`nuance-rail__profile nuance-rail__profile--${variant}`}
        aria-haspopup="menu"
        aria-expanded={menuOpen}
        aria-controls={menuOpen ? menuId : undefined}
        aria-label={ariaLabel ?? (variant === 'mobile' ? undefined : userName)}
        onClick={onClick}>
        <RailAvatar name={userName} src={avatarSrc} />
        {showName && (
          <span className="nuance-rail__user-name" title={userName}>
            {userName}
          </span>
        )}
        {variant === 'mobile' && (
          <span className="nuance-rail__bar-label">{mobileLabel}</span>
        )}
      </button>
    );
  }
);
