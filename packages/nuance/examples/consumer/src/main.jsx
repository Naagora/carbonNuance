import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
// Um único import traz o Carbon, o tema da Nuance, as fontes e o rail (CSS incluído).
import { Button, NavigationRail, NuanceTheme, Tag } from '@naagora/design-system';
import {
  AirlineManageGates,
  Credentials,
  Home,
  Hospital,
  List,
  Menu,
} from '@naagora/design-system/icons';

const items = [
  { id: 'inicio', label: 'Início', href: '#/inicio', renderIcon: ({ size }) => <Home size={size} />, mobile: { placement: 'menu' } },
  { id: 'estabelecimentos', label: 'Estabelecimentos', href: '#/estabelecimentos', disabled: true, renderIcon: ({ size }) => <Hospital size={size} />, mobile: { placement: 'menu' } },
  { id: 'medicos', label: 'Médicos', href: '#/medicos', disabled: true, renderIcon: ({ size }) => <AirlineManageGates size={size} />, mobile: { placement: 'menu' } },
  { id: 'listas', label: 'Listas', href: '#/listas', disabled: true, renderIcon: ({ size }) => <List size={size} />, mobile: { placement: 'bar' } },
  { id: 'contatos', label: 'Contatos Nuance', href: '#/contatos', disabled: true, renderIcon: ({ size }) => <Credentials size={size} />, mobile: { placement: 'bar', label: 'Contatos' } },
];

function App() {
  const [theme, setTheme] = useState('white');
  return (
    <NuanceTheme theme={theme} style={{ display: 'flex', minHeight: '100vh' }}>
      <NavigationRail
        items={items}
        defaultActiveId="inicio"
        userName="Natan Albuquerque"
        mobileMenu={{ label: 'Menu', renderIcon: ({ size }) => <Menu size={size} /> }}
      />
      <main style={{ padding: 32 }}>
        <h1 data-testid="consumer-title">Consumidor externo</h1>
        <p>
          <Tag type="blue">Carbon Tag</Tag>
        </p>
        <Button onClick={() => setTheme(theme === 'white' ? 'g100' : 'white')}>Trocar tema</Button>
      </main>
    </NuanceTheme>
  );
}

createRoot(document.getElementById('root')).render(<App />);
