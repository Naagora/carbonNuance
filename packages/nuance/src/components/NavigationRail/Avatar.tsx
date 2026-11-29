import React from 'react';

/**
 * Iniciais do nome: primeira letra do primeiro nome e do último (HT-007, RT 12;
 * HU002-PER-01, CA 07). Um nome só gera uma letra.
 */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  const first = parts[0].charAt(0);
  const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : '';
  return (first + last).toLocaleUpperCase('pt-BR');
}

export interface RailAvatarProps {
  name: string;
  src?: string;
}

/** Avatar redondo de 32 px: foto do cadastro ou iniciais (componente "Avatar / Iniciais"). */
export function RailAvatar({ name, src }: RailAvatarProps) {
  if (src) {
    return (
      <span className="nuance-rail__avatar nuance-rail__avatar--photo" aria-hidden="true">
        <img src={src} alt="" />
      </span>
    );
  }
  return (
    <span className="nuance-rail__avatar" aria-hidden="true" data-initials={getInitials(name)}>
      {getInitials(name)}
    </span>
  );
}
