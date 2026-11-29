/**
 * Simulação da plataforma para os CAs que dependem da aplicação (CA 01, 07, 08,
 * 09, 10, 11, 12, 17, 20, 21 e 23). Login, rotas e cadastro são falsos: servem só
 * para exercitar o componente como a aplicação vai usá-lo.
 */
import React, { useEffect, useMemo, useState } from 'react';
import {
  Button,
  Checkbox,
  NavigationRail,
  NuanceTheme,
  TextInput,
  useSessionRailMode,
  type NuanceThemeName,
} from '@naagora/design-system';
import {
  buildDestinations,
  DEFAULT_DELIVERED,
  mobileMenu,
  SECTION_IDS,
  type DeliveredSections,
} from './destinations';
import { ProfileMenu } from './ProfileMenu';

const SESSION_KEY = 'pg-session';
const PROFILE_KEY = 'pg-profile';

type Session = { id: string; userName: string; photo?: string };

function readSession(): Session | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
}

function useHashRoute(): string {
  const [hash, setHash] = useState(() => window.location.hash || '#/inicio');
  useEffect(() => {
    const on = () => setHash(window.location.hash || '#/inicio');
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return hash.replace(/^#/, '');
}

/** RT 15: a seleção acompanha a rota; telas internas mantêm o destino da seção. */
function activeIdFromRoute(route: string): string | undefined {
  const first = route.split('/').filter(Boolean)[0];
  return (SECTION_IDS as readonly string[]).includes(first) ? first : undefined;
}

/** CA 01: telas sem rail (troca da senha inicial e complemento do cadastro). */
const ROUTES_WITHOUT_RAIL = ['/troca-senha', '/complemento'];

function LoggedIn({ session, onLogout, onProfileSaved, theme }: {
  session: Session;
  onLogout: () => void;
  onProfileSaved: (s: Session) => void;
  theme: NuanceThemeName;
}) {
  const route = useHashRoute();
  const [expanded, setExpanded] = useSessionRailMode(session.id);
  const [delivered, setDelivered] = useState<DeliveredSections>(DEFAULT_DELIVERED);
  const [editing, setEditing] = useState(false);
  const items = useMemo(() => buildDestinations(delivered), [delivered]);
  const activeId = activeIdFromRoute(route);
  const showRail = !ROUTES_WITHOUT_RAIL.includes(route);

  return (
    <div className="pg-app" data-testid="app" data-route={route}>
      {showRail && (
        <NavigationRail
          items={items}
          activeId={activeId}
          expanded={expanded}
          onExpandedChange={setExpanded}
          userName={session.userName}
          avatar={{ src: session.photo }}
          mobileMenu={mobileMenu}
          renderProfileMenu={({ close }) => (
            <ProfileMenu onEditProfile={() => setEditing(true)} onLogout={onLogout} close={close} />
          )}
        />
      )}
      <main className="pg-app__main" data-testid="page">
        <h1>{showRail ? `Página: ${route}` : `Tela sem rail: ${route}`}</h1>
        <p>Sessão {session.id.slice(0, 8)} · tema {theme}</p>
        <nav className="pg-app__links" aria-label="Atalhos da simulação">
          <a href="#/inicio">Início</a>
          <a href="#/estabelecimentos">Estabelecimentos</a>
          <a href="#/estabelecimentos/123">Ficha do estabelecimento 123 (tela interna)</a>
          <a href="#/medicos">Médicos</a>
          <a href="#/troca-senha">Troca da senha inicial</a>
          <a href="#/complemento">Complemento do cadastro</a>
        </nav>
        <fieldset className="pg-app__delivered">
          <legend>Seções entregues (cada HU de seção ativa o clique do destino)</legend>
          {SECTION_IDS.map((id) => (
            <Checkbox
              key={id}
              id={`delivered-${id}`}
              labelText={id}
              checked={delivered[id]}
              onChange={(_e, { checked }) => setDelivered({ ...delivered, [id]: checked })}
            />
          ))}
        </fieldset>
        {editing && (
          <ProfileForm
            session={session}
            onCancel={() => setEditing(false)}
            onSave={(s) => {
              onProfileSaved(s);
              setEditing(false);
            }}
          />
        )}
      </main>
    </div>
  );
}

function ProfileForm({ session, onSave, onCancel }: {
  session: Session;
  onSave: (s: Session) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(session.userName);
  const [photo, setPhoto] = useState(session.photo ?? '');
  return (
    <form
      className="pg-app__form"
      aria-label="Meu cadastro"
      onSubmit={(e) => {
        e.preventDefault();
        onSave({ ...session, userName: name, photo: photo || undefined });
      }}>
      <TextInput id="pg-name" labelText="Nome" value={name} onChange={(e) => setName(e.target.value)} />
      <TextInput
        id="pg-photo"
        labelText="Endereço da foto (vazio = iniciais)"
        value={photo}
        onChange={(e) => setPhoto(e.target.value)}
      />
      <div className="pg-app__form-actions">
        <Button kind="secondary" type="button" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit">Salvar</Button>
      </div>
    </form>
  );
}

export function SimulatedApp({ theme }: { theme: NuanceThemeName }) {
  const [session, setSession] = useState<Session | null>(readSession);

  const save = (s: Session | null) => {
    try {
      if (s) sessionStorage.setItem(SESSION_KEY, JSON.stringify(s));
      else sessionStorage.removeItem(SESSION_KEY);
      if (s) localStorage.setItem(PROFILE_KEY, JSON.stringify({ userName: s.userName, photo: s.photo }));
    } catch {
      /* armazenamento indisponível */
    }
    setSession(s);
  };

  const login = () => {
    let profile = { userName: 'Natan Albuquerque', photo: undefined as string | undefined };
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (raw) profile = JSON.parse(raw);
    } catch {
      /* ignora */
    }
    // Cada login gera um identificador novo de sessão (RT 10: o rail volta a começar expandido).
    save({ id: crypto.randomUUID(), ...profile });
    window.location.hash = '#/inicio';
  };

  return (
    <NuanceTheme theme={theme} className="pg-app-shell">
      {session ? (
        <LoggedIn
          session={session}
          theme={theme}
          onLogout={() => save(null)}
          onProfileSaved={(s) => save(s)}
        />
      ) : (
        <main className="pg-login" data-testid="login">
          <h1>Login (simulado)</h1>
          <Button onClick={login}>Entrar</Button>
        </main>
      )}
    </NuanceTheme>
  );
}
