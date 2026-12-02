/* Developed by FireSeed - Fueling Innovation */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { PrivacyContextValue, PrivacyProviderProps } from './PrivacySpoiler.types';

export interface InternalPrivacyContextValue extends PrivacyContextValue {
  /** Contador incremental que resetea overrides individuales al accionar el control global */
  revision: number;
}

const PrivacyContext = createContext<InternalPrivacyContextValue | null>(null);

function readStoredPrivacy(storageKey?: string, fallback = false): boolean {
  if (!storageKey || typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (raw === 'true') return true;
    if (raw === 'false') return false;
  } catch {
    // Fallback silencioso si localStorage está bloqueado (modo incógnito / SSR)
  }
  return fallback;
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
  const [isRevealed, setIsRevealedState] = useState<boolean>(() =>
    readStoredPrivacy(storageKey, defaultRevealed)
  );
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    if (!storageKey || typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(storageKey, String(isRevealed));
    } catch {
      // Ignorar errores de cuota o permisos de almacenamiento
    }
  }, [isRevealed, storageKey]);

  const setRevealed = useCallback((value: boolean) => {
    setIsRevealedState(value);
    setRevision((r) => r + 1);
  }, []);

  const toggle = useCallback(() => {
    setIsRevealedState((prev) => !prev);
    setRevision((r) => r + 1);
  }, []);

  const value = useMemo<InternalPrivacyContextValue>(
    () => ({ isRevealed, setRevealed, toggle, revision }),
    [isRevealed, setRevealed, toggle, revision]
  );

  return <PrivacyContext.Provider value={value}>{children}</PrivacyContext.Provider>;
}

/** Hook interno opcional que no lanza error si no hay PrivacyProvider */
export function useOptionalPrivacyContext(): InternalPrivacyContextValue | null {
  return useContext(PrivacyContext);
}

/**
 * Hook público para leer y controlar el estado global de privacidad dentro de `<PrivacyProvider />`.
 */
export function usePrivacyMode(): PrivacyContextValue {
  const ctx = useContext(PrivacyContext);
  if (!ctx) {
    throw new Error('usePrivacyMode debe utilizarse dentro de un <PrivacyProvider>.');
  }
  return {
    isRevealed: ctx.isRevealed,
    setRevealed: ctx.setRevealed,
    toggle: ctx.toggle
  };
}
