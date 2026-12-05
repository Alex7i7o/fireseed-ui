/* Developed by FireSeed - Fueling Innovation */
import { createContext, useContext, useMemo } from 'react';
import type { PrivacyContextValue } from './PrivacySpoiler.types';

export interface InternalPrivacyContextValue extends PrivacyContextValue {
  /** Contador incremental que resetea overrides individuales al accionar el control global */
  revision: number;
}

export const PrivacyContext = createContext<InternalPrivacyContextValue | null>(null);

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

  return useMemo<PrivacyContextValue>(
    () => ({
      isRevealed: ctx.isRevealed,
      setRevealed: ctx.setRevealed,
      toggle: ctx.toggle
    }),
    [ctx.isRevealed, ctx.setRevealed, ctx.toggle]
  );
}
