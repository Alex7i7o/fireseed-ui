/* Developed by FireSeed - Fueling Innovation */
import { useCallback, useMemo, useState, useSyncExternalStore } from 'react';
import type { PrivacyProviderProps } from './PrivacySpoiler.types';
import { PrivacyContext, type InternalPrivacyContextValue } from './usePrivacyMode';

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function readStoredPrivacy(storageKey?: string): boolean | null {
  if (!storageKey || typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (raw === 'true') return true;
    if (raw === 'false') return false;
  } catch {
    // Fallback silencioso si localStorage está bloqueado (modo incógnito / SSR)
  }
  return null;
}

function writeStoredPrivacy(storageKey: string | undefined, value: boolean): void {
  if (!storageKey || typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(storageKey, String(value));
  } catch {
    // Ignorar errores de cuota o permisos de almacenamiento
  }
}

/**
 * Proveedor global de Modo Privacidad para sincronizar múltiples `<PrivacySpoiler />`
 * y controles `<PrivacyToggle />` en dashboards y reportes ejecutivos.
 */
export function PrivacyProvider({
  children,
  defaultRevealed = false,
  storageKey
}: PrivacyProviderProps) {
  const isClient = useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot);
  const [localState, setLocalState] = useState<{
    key: string | undefined;
    value: boolean;
  } | null>(null);
  const [revision, setRevision] = useState(0);

  const storedValue = isClient ? readStoredPrivacy(storageKey) : null;
  const hasLocalForKey = localState !== null && localState.key === storageKey;
  const isRevealed = hasLocalForKey ? localState.value : (storedValue ?? defaultRevealed);

  const setRevealed = useCallback(
    (value: boolean) => {
      setLocalState({ key: storageKey, value });
      writeStoredPrivacy(storageKey, value);
      setRevision((r) => r + 1);
    },
    [storageKey]
  );

  const toggle = useCallback(() => {
    const next = !isRevealed;
    setLocalState({ key: storageKey, value: next });
    writeStoredPrivacy(storageKey, next);
    setRevision((r) => r + 1);
  }, [isRevealed, storageKey]);

  const value = useMemo<InternalPrivacyContextValue>(
    () => ({ isRevealed, setRevealed, toggle, revision }),
    [isRevealed, setRevealed, toggle, revision]
  );

  return <PrivacyContext.Provider value={value}>{children}</PrivacyContext.Provider>;
}
