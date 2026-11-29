/**
 * Configuração dos destinos da plataforma (HT-007, RT 18 e Recomendação 10).
 *
 * Fica fora do componente, num único lugar da aplicação. Cada HU de seção ativa o
 * clique do seu destino mudando só esta lista (`disabled: false`), sem mexer no rail.
 * Ordem: HU004-PLT-03, CA 02.1. Ícones: RT 05. Barra mobile: RT 19.
 */
import React from 'react';
import {
  AirlineManageGates,
  Credentials,
  Home,
  Hospital,
  List,
  Menu,
} from '@naagora/design-system/icons';
import type { NavigationRailItem } from '@naagora/design-system';

export const SECTION_IDS = ['inicio', 'estabelecimentos', 'medicos', 'listas', 'contatos'] as const;
export type SectionId = (typeof SECTION_IDS)[number];

/** Seções cuja tela principal já foi entregue (CA 02.5 da HU004). */
export type DeliveredSections = Record<SectionId, boolean>;

export const DEFAULT_DELIVERED: DeliveredSections = {
  inicio: true, // HU005-PLT-04
  estabelecimentos: false, // HU006-EST-01
  medicos: false, // HU009-MED-01
  listas: false, // HU015-LST-01
  contatos: false, // HU026-CONT-01 e HU040-CONT-09
};

export function buildDestinations(delivered: DeliveredSections): NavigationRailItem[] {
  return [
    {
      id: 'inicio',
      label: 'Início',
      href: '#/inicio',
      disabled: !delivered.inicio,
      renderIcon: ({ size }) => <Home size={size} />,
      mobile: { placement: 'menu' },
    },
    {
      id: 'estabelecimentos',
      label: 'Estabelecimentos',
      href: '#/estabelecimentos',
      disabled: !delivered.estabelecimentos,
      renderIcon: ({ size }) => <Hospital size={size} />,
      mobile: { placement: 'menu' },
    },
    {
      id: 'medicos',
      label: 'Médicos',
      href: '#/medicos',
      disabled: !delivered.medicos,
      renderIcon: ({ size }) => <AirlineManageGates size={size} />,
      mobile: { placement: 'menu' },
    },
    {
      id: 'listas',
      label: 'Listas',
      href: '#/listas',
      disabled: !delivered.listas,
      renderIcon: ({ size }) => <List size={size} />,
      mobile: { placement: 'bar' },
    },
    {
      id: 'contatos',
      label: 'Contatos Nuance',
      href: '#/contatos',
      disabled: !delivered.contatos,
      renderIcon: ({ size }) => <Credentials size={size} />,
      mobile: { placement: 'bar', label: 'Contatos' },
    },
  ];
}

export const mobileMenu = {
  label: 'Menu',
  renderIcon: ({ size }: { size: number }) => <Menu size={size as 24} />,
};

/** Todos os destinos com clique, para o quadro de avaliação. */
export const ALL_DELIVERED: DeliveredSections = {
  inicio: true,
  estabelecimentos: true,
  medicos: true,
  listas: true,
  contatos: true,
};
