/**
 * Exemplo de code layer (ou arquivo do Figma Make) que usa o pacote da Nuance.
 *
 * Pré-requisito: o @naagora/design-system instalado no projeto da code layer
 * (package.json abaixo). Um único import traz o Carbon, o tema da Nuance, as
 * fontes IBM Plex e o navigation rail; o CSS vem junto.
 *
 * Mude `theme` para 'g10', 'g90' ou 'g100' e `layout` para 'mobile' para ver as
 * outras variantes do quadro de avaliação.
 */
import React, { useState } from 'react';
import {
  NavigationRail,
  NuanceTheme,
  type NavigationRailItem,
  type NuanceThemeName,
} from '@naagora/design-system';
import {
  AirlineManageGates,
  Credentials,
  Home,
  Hospital,
  List,
  Menu,
} from '@naagora/design-system/icons';

// Configuração dos destinos (RT 18): fica na aplicação, não no componente.
const destinations: NavigationRailItem[] = [
  { id: 'inicio', label: 'Início', href: '#/inicio', renderIcon: ({ size }) => <Home size={size} />, mobile: { placement: 'menu' } },
  { id: 'estabelecimentos', label: 'Estabelecimentos', href: '#/estabelecimentos', renderIcon: ({ size }) => <Hospital size={size} />, mobile: { placement: 'menu' } },
  { id: 'medicos', label: 'Médicos', href: '#/medicos', renderIcon: ({ size }) => <AirlineManageGates size={size} />, mobile: { placement: 'menu' } },
  { id: 'listas', label: 'Listas', href: '#/listas', renderIcon: ({ size }) => <List size={size} />, mobile: { placement: 'bar' } },
  { id: 'contatos', label: 'Contatos Nuance', href: '#/contatos', renderIcon: ({ size }) => <Credentials size={size} />, mobile: { placement: 'bar', label: 'Contatos' } },
];

const theme: NuanceThemeName = 'white';
const layout: 'rail' | 'mobile' | undefined = undefined; // undefined = segue a largura (672 px)

export default function App() {
  const [activeId, setActiveId] = useState('inicio');
  const [expanded, setExpanded] = useState(true);

  return (
    <NuanceTheme
      theme={theme}
      style={{
        display: 'flex',
        flexDirection: layout === 'mobile' ? 'column-reverse' : 'row',
        height: '100vh',
      }}>
      <NavigationRail
        items={destinations}
        activeId={activeId}
        expanded={expanded}
        onExpandedChange={setExpanded}
        onNavigate={(item, event) => {
          event.preventDefault();
          setActiveId(item.id);
        }}
        userName="Natan Albuquerque"
        mobileMenu={{ label: 'Menu', renderIcon: ({ size }) => <Menu size={size} /> }}
        forceLayout={layout}
      />
      <main style={{ flex: 1, padding: 32 }}>
        <h1 style={{ margin: 0 }}>{destinations.find((d) => d.id === activeId)?.label}</h1>
      </main>
    </NuanceTheme>
  );
}
