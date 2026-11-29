import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ContentSwitcher, Switch, NUANCE_THEMES, type NuanceThemeName } from '@naagora/design-system';
import { Board } from './Board';
import { SimulatedApp } from './SimulatedApp';
import './playground.css';

function readParam(name: string) {
  return new URLSearchParams(window.location.search).get(name);
}

function Playground() {
  const view = readParam('view') === 'app' ? 'app' : 'board';
  const initialTheme = (readParam('theme') as NuanceThemeName) || 'white';
  const [theme, setTheme] = useState<NuanceThemeName>(
    NUANCE_THEMES.some((t) => t.id === initialTheme) ? initialTheme : 'white'
  );

  const setThemeAndUrl = (t: NuanceThemeName) => {
    setTheme(t);
    const url = new URL(window.location.href);
    url.searchParams.set('theme', t);
    window.history.replaceState(null, '', url);
  };

  if (view === 'app') return <SimulatedApp theme={theme} />;

  return (
    <>
      <div className="pg-toolbar">
        <span>Tema</span>
        <ContentSwitcher
          size="sm"
          selectedIndex={NUANCE_THEMES.findIndex((t) => t.id === theme)}
          onChange={({ index }) => setThemeAndUrl(NUANCE_THEMES[index as number].id)}>
          {NUANCE_THEMES.map((t) => (
            <Switch key={t.id} name={t.id} text={t.label} />
          ))}
        </ContentSwitcher>
        <a href={`?view=app&theme=${theme}`}>Abrir a simulação da plataforma</a>
      </div>
      <Board theme={theme} />
    </>
  );
}

createRoot(document.getElementById('root')!).render(<Playground />);
