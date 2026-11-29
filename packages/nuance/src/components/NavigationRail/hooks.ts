import { useCallback, useEffect, useRef, useState } from 'react';

/** Estado que pode ser controlado pela aplicação ou guardado no próprio componente. */
export function useControllableState<T>(
  controlled: T | undefined,
  defaultValue: T,
  onChange?: (value: T) => void
): [T, (value: T) => void] {
  const [internal, setInternal] = useState<T>(defaultValue);
  const isControlled = controlled !== undefined;
  const value = isControlled ? (controlled as T) : internal;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const setValue = useCallback(
    (next: T) => {
      if (!isControlled) setInternal(next);
      onChangeRef.current?.(next);
    },
    [isControlled]
  );
  return [value, setValue];
}

/** `true` quando a media query casa. Sem `window` (SSR), devolve `fallback`. */
export function useMediaQuery(query: string, fallback = true): boolean {
  const get = () =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia(query).matches
      : fallback;
  const [matches, setMatches] = useState<boolean>(get);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, [query]);

  return matches;
}

const STORAGE_PREFIX = 'nuance-rail-expanded:';

function readStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Remove o modo guardado de sessões anteriores: o modo não passa para o próximo login. */
function forgetOtherSessions(currentKey: string) {
  try {
    for (let i = window.localStorage.length - 1; i >= 0; i--) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(STORAGE_PREFIX) && k !== currentKey) window.localStorage.removeItem(k);
    }
  } catch {
    // Armazenamento indisponível.
  }
}

function writeStorage(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Armazenamento indisponível (modo privado, bloqueio): o modo vale só para a página atual.
  }
  forgetOtherSessions(key);
}

/**
 * Modo do rail durante a sessão de login (HT-007, RT 10 e RT 11; Recomendação 8).
 *
 * - Começa expandido a cada login: o modo é guardado por `sessionId`, então um
 *   login novo (com outro identificador) volta a começar expandido.
 * - Ao recarregar a página ou abrir outra aba na mesma sessão, o modo escolhido é mantido.
 * - O modo de sessões anteriores é apagado, e não passa para o próximo login.
 *
 * @param sessionId identificador do login atual (ex.: id da sessão emitido pelo back-end).
 */
export function useSessionRailMode(sessionId: string): [boolean, (expanded: boolean) => void] {
  const key = STORAGE_PREFIX + sessionId;
  const read = () => {
    if (typeof window === 'undefined') return true;
    const stored = readStorage(key);
    return stored === null ? true : stored === 'true';
  };
  const [expanded, setExpandedState] = useState<boolean>(read);

  // Login novo: lê o modo do novo identificador (ausente → expandido).
  const lastKey = useRef(key);
  useEffect(() => {
    if (typeof window !== 'undefined') forgetOtherSessions(key);
    if (lastKey.current !== key) {
      lastKey.current = key;
      setExpandedState(read());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const setExpanded = useCallback(
    (next: boolean) => {
      setExpandedState(next);
      if (typeof window !== 'undefined') writeStorage(key, String(next));
    },
    [key]
  );

  return [expanded, setExpanded];
}

/** Fecha algo ao clicar fora dos elementos indicados ou ao pressionar Esc. */
export function useDismiss(
  open: boolean,
  refs: Array<React.RefObject<HTMLElement | null>>,
  onDismiss: (reason: 'outside' | 'escape') => void
) {
  const onDismissRef = useRef(onDismiss);
  onDismissRef.current = onDismiss;
  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (refs.some((r) => r.current && r.current.contains(target))) return;
      onDismissRef.current('outside');
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onDismissRef.current('escape');
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('touchstart', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('touchstart', onPointer);
      document.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
}
