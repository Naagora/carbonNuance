/**
 * Exemplo de menu do usuário para o playground (HU003-PLT-02, CA 01.2 e CA 01.3).
 * Não faz parte do pacote: o rail só oferece o espaço (renderProfileMenu), e o
 * conteúdo do menu é da aplicação. A HU003 não tem protótipo.
 */
import React, { useEffect, useRef } from 'react';
import { Logout, UserProfile } from '@naagora/design-system/icons';

export interface ProfileMenuProps {
  onEditProfile: () => void;
  onLogout: () => void;
  close: () => void;
}

export function ProfileMenu({ onEditProfile, onLogout, close }: ProfileMenuProps) {
  const first = useRef<HTMLButtonElement>(null);
  useEffect(() => first.current?.focus(), []);
  return (
    <ul role="menu" aria-label="Menu do usuário" className="pg-profile-menu">
      <li role="none">
        <button
          ref={first}
          role="menuitem"
          type="button"
          onClick={() => {
            onEditProfile();
            close();
          }}>
          <UserProfile size={16} aria-hidden="true" />
          Meu cadastro
        </button>
      </li>
      <li role="none">
        <button
          role="menuitem"
          type="button"
          onClick={() => {
            onLogout();
            close();
          }}>
          <Logout size={16} aria-hidden="true" />
          Sair
        </button>
      </li>
    </ul>
  );
}
