/* Developed by FireSeed - Fueling Innovation */
import React, { createContext, useContext, useMemo, useEffect } from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import {
  fireseedMotionPresets,
  type FireSeedMotionPreset,
  type FireSeedMotionTokens,
} from '../../utils/motion';

export interface FireSeedThemeTokens {
  /** Superficie principal de la app / canvas */
  background?: string;
  /** Texto principal de alto contraste */
  foreground?: string;
  /** Superficie de tarjetas y contenedores elevados */
  card?: string;
  /** Texto sobre tarjetas */
  cardForeground?: string;
  /** Superficie hundida (inputs, bloques de código, áreas internas) */
  surfaceSunken?: string;
  /** Superficie elevada (popovers, modales, dropdowns) */
  surfaceElevated?: string;
  /** Color de marca primario */
  primary?: string;
  /** Texto sobre superficie primaria */
  primaryForeground?: string;
  /** Hover de superficie primaria */
  primaryHover?: string;
  /** Color de marca secundario */
  secondary?: string;
  /** Texto sobre superficie secundaria */
  secondaryForeground?: string;
  /** Hover de superficie secundaria */
  secondaryHover?: string;
  /** Color de acento de alto impacto (CTAs, estados activos) */
  accent?: string;
  /** Texto sobre el color de acento */
  accentForeground?: string;
  /** Hover del color de acento */
  accentHover?: string;
  /** Estado active / gradiente final del acento */
  accentActive?: string;
  /** Color de resplandor / sombra de acento */
  accentGlow?: string;
  /** Color neutro secundario (etiquetas, íconos sutiles) */
  muted?: string;
  /** Texto descriptivo atenuado */
  mutedForeground?: string;
  /** Color de borde estándar */
  border?: string;
  /** Color de borde en hover */
  borderHover?: string;
  /** Color del anillo de foco accesible (focus-visible) */
  ring?: string;
  /** Color semántico de éxito */
  success?: string;
  /** Color semántico de advertencia */
  warning?: string;
  /** Color semántico de error / acción destructiva */
  destructive?: string;

  /* Aliases retrocompatibles (se recomienda usar los tokens semánticos arriba) */
  /** @deprecated Usá `primary` en su lugar */
  primaryMain?: string;
  /** @deprecated Usá `surfaceElevated` o `card` en su lugar */
  primarySurface?: string;
  /** @deprecated Usá `accent` en su lugar */
  accentMain?: string;
  /** @deprecated Usá `accentActive` en su lugar */
  accentAmber?: string;
  /** @deprecated Usá `muted` en su lugar */
  techPeriwinkle?: string;
  /** @deprecated Usá `foreground` en su lugar */
  creamSilk?: string;
}

/**
 * Presets agnósticos incluidos en el motor FireSeed UI.
 * Para marcas de clientes específicas (ej. Pilates, Estética, SaaS),
 * pasá directamente un objeto `FireSeedThemeTokens` cargado desde tu configuración.
 */
export type PredefinedTheme = 'fireseed' | 'dark' | 'light';

export const fireseedThemes: Record<PredefinedTheme, FireSeedThemeTokens> = {
  fireseed: {
    background: '#0D041A',
    foreground: '#FFF6DF',
    card: '#241142',
    cardForeground: '#FFF6DF',
    surfaceSunken: '#120524',
    surfaceElevated: '#241142',
    primary: '#120524',
    primaryForeground: '#FFF6DF',
    primaryHover: '#31165a',
    secondary: '#241142',
    secondaryForeground: '#FFF6DF',
    secondaryHover: '#31165a',
    accent: '#FBBF24',
    accentForeground: '#120524',
    accentHover: '#F59E0B',
    accentActive: '#E67E22',
    accentGlow: 'rgba(251, 191, 36, 0.35)',
    muted: '#9EA2E2',
    mutedForeground: 'rgba(255, 246, 223, 0.72)',
    border: 'rgba(158, 162, 226, 0.22)',
    borderHover: 'rgba(251, 191, 36, 0.4)',
    ring: '#FBBF24',
    success: '#10B981',
    warning: '#F59E0B',
    destructive: '#EF4444',
  },
  dark: {
    background: '#09090B',
    foreground: '#FAFAFA',
    card: '#18181B',
    cardForeground: '#FAFAFA',
    surfaceSunken: '#111114',
    surfaceElevated: '#27272A',
    primary: '#18181B',
    primaryForeground: '#FAFAFA',
    primaryHover: '#27272A',
    secondary: '#27272A',
    secondaryForeground: '#FAFAFA',
    secondaryHover: '#3F3F46',
    accent: '#3B82F6',
    accentForeground: '#FFFFFF',
    accentHover: '#2563EB',
    accentActive: '#1D4ED8',
    accentGlow: 'rgba(59, 130, 246, 0.35)',
    muted: '#A1A1AA',
    mutedForeground: 'rgba(250, 250, 250, 0.7)',
    border: 'rgba(161, 161, 170, 0.24)',
    borderHover: 'rgba(59, 130, 246, 0.45)',
    ring: '#3B82F6',
    success: '#10B981',
    warning: '#F59E0B',
    destructive: '#EF4444',
  },
  light: {
    background: '#F8FAFC',
    foreground: '#0F172A',
    card: '#FFFFFF',
    cardForeground: '#0F172A',
    surfaceSunken: '#F1F5F9',
    surfaceElevated: '#FFFFFF',
    primary: '#0F172A',
    primaryForeground: '#F8FAFC',
    primaryHover: '#1E293B',
    secondary: '#E2E8F0',
    secondaryForeground: '#0F172A',
    secondaryHover: '#CBD5E1',
    accent: '#D97706',
    accentForeground: '#FFFFFF',
    accentHover: '#B45309',
    accentActive: '#92400E',
    accentGlow: 'rgba(217, 119, 6, 0.25)',
    muted: '#64748B',
    mutedForeground: '#475569',
    border: 'rgba(15, 23, 42, 0.14)',
    borderHover: 'rgba(217, 119, 6, 0.45)',
    ring: '#D97706',
    success: '#059669',
    warning: '#D97706',
    destructive: '#DC2626',
  },
};

export interface FireSeedContextType {
  themeName?: PredefinedTheme;
  tokens: FireSeedThemeTokens;
  /** Variables CSS listas para re-inyectar en Portals (Modal, Drawer, Popover) */
  cssVariables: Record<string, string>;
  /** Preset global de físicas Framer Motion */
  motionPreset?: FireSeedMotionPreset;
  /** Tokens de físicas Framer Motion resueltos */
  motion: FireSeedMotionTokens;
  /** True si el provider forzó motion="reduced" */
  forceReducedMotion: boolean;
}

function buildCssVariables(tokens: FireSeedThemeTokens): Record<string, string> {
  const vars: Record<string, string> = {};

  const background = tokens.background;
  const foreground = tokens.foreground ?? tokens.creamSilk;
  const card = tokens.card ?? tokens.primarySurface;
  const cardForeground = tokens.cardForeground ?? foreground;
  const surfaceSunken = tokens.surfaceSunken;
  const surfaceElevated = tokens.surfaceElevated ?? card;
  const primary = tokens.primary ?? tokens.primaryMain;
  const primaryForeground = tokens.primaryForeground ?? foreground;
  const primaryHover = tokens.primaryHover;
  const secondary = tokens.secondary;
  const secondaryForeground = tokens.secondaryForeground ?? foreground;
  const secondaryHover = tokens.secondaryHover;
  const accent = tokens.accent ?? tokens.accentMain;
  const accentForeground = tokens.accentForeground;
  const accentHover = tokens.accentHover;
  const accentActive = tokens.accentActive ?? tokens.accentAmber;
  const accentGlow = tokens.accentGlow;
  const muted = tokens.muted ?? tokens.techPeriwinkle;
  const mutedForeground = tokens.mutedForeground;
  const border = tokens.border;
  const borderHover = tokens.borderHover;
  const ring = tokens.ring ?? accent;
  const success = tokens.success;
  const warning = tokens.warning;
  const destructive = tokens.destructive;

  if (background) vars['--color-background'] = background;
  if (foreground) vars['--color-foreground'] = foreground;
  if (card) vars['--color-card'] = card;
  if (cardForeground) vars['--color-card-foreground'] = cardForeground;
  if (surfaceSunken) vars['--color-surface-sunken'] = surfaceSunken;
  if (surfaceElevated) vars['--color-surface-elevated'] = surfaceElevated;
  if (primary) vars['--color-primary'] = primary;
  if (primaryForeground) vars['--color-primary-foreground'] = primaryForeground;
  if (primaryHover) vars['--color-primary-hover'] = primaryHover;
  if (secondary) vars['--color-secondary'] = secondary;
  if (secondaryForeground) vars['--color-secondary-foreground'] = secondaryForeground;
  if (secondaryHover) vars['--color-secondary-hover'] = secondaryHover;
  if (accent) vars['--color-accent'] = accent;
  if (accentForeground) vars['--color-accent-foreground'] = accentForeground;
  if (accentHover) vars['--color-accent-hover'] = accentHover;
  if (accentActive) vars['--color-accent-active'] = accentActive;
  if (accentGlow) vars['--color-accent-glow'] = accentGlow;
  if (muted) vars['--color-muted'] = muted;
  if (mutedForeground) vars['--color-muted-foreground'] = mutedForeground;
  if (border) vars['--color-border'] = border;
  if (borderHover) vars['--color-border-hover'] = borderHover;
  if (ring) vars['--color-ring'] = ring;
  if (success) vars['--color-success'] = success;
  if (warning) vars['--color-warning'] = warning;
  if (destructive) vars['--color-destructive'] = destructive;

  return vars;
}

const defaultCssVariables = buildCssVariables(fireseedThemes.fireseed);

const FireSeedContext = createContext<FireSeedContextType>({
  themeName: 'fireseed',
  tokens: fireseedThemes.fireseed,
  cssVariables: defaultCssVariables,
  motionPreset: 'default',
  motion: fireseedMotionPresets.default,
  forceReducedMotion: false,
});

export function useFireSeedTheme(): FireSeedContextType {
  return useContext(FireSeedContext);
}

export interface ResolvedFireSeedMotion extends FireSeedMotionTokens {
  /** Preset activo en el FireSeedProvider (si aplica) */
  preset?: FireSeedMotionPreset;
  /** True cuando el SO prefiere movimiento reducido o FireSeedProvider usa motion="reduced" */
  reduced: boolean;
}

/**
 * Hook oficial de físicas de FireSeed UI.
 * Combina el preset global de <FireSeedProvider motion="..." /> con prefers-reduced-motion del SO.
 */
export function useFireSeedMotion(): ResolvedFireSeedMotion {
  const { motionPreset, motion, forceReducedMotion } = useContext(FireSeedContext);
  const systemReduced = Boolean(useReducedMotion());
  const reduced = forceReducedMotion || systemReduced;

  return useMemo<ResolvedFireSeedMotion>(() => {
    const resolved = reduced ? fireseedMotionPresets.reduced : motion;
    return {
      ...resolved,
      preset: reduced ? 'reduced' : motionPreset,
      reduced,
    };
  }, [motionPreset, motion, reduced]);
}

export interface FireSeedProviderProps {
  theme?: PredefinedTheme | FireSeedThemeTokens;
  /** Preset global o mapa parcial de físicas Framer Motion ('default' | 'snappy' | 'gentle' | 'reduced') */
  motion?: FireSeedMotionPreset | Partial<FireSeedMotionTokens>;
  children: React.ReactNode;
  /** Inyecta las variables CSS en document.documentElement con limpieza automática al desmontar */
  global?: boolean;
  className?: string;
}

export function FireSeedProvider({
  theme = 'fireseed',
  motion = 'default',
  children,
  global = false,
  className,
}: FireSeedProviderProps) {
  const tokens = useMemo<FireSeedThemeTokens>(() => {
    if (typeof theme === 'string') {
      return fireseedThemes[theme] || fireseedThemes.fireseed;
    }
    return { ...fireseedThemes.fireseed, ...theme };
  }, [theme]);

  const motionPreset = typeof motion === 'string' ? motion : undefined;
  const forceReducedMotion = motion === 'reduced';

  const resolvedMotion = useMemo<FireSeedMotionTokens>(() => {
    if (typeof motion === 'string') {
      return fireseedMotionPresets[motion] || fireseedMotionPresets.default;
    }
    return { ...fireseedMotionPresets.default, ...motion };
  }, [motion]);

  const cssVariables = useMemo(() => buildCssVariables(tokens), [tokens]);

  useEffect(() => {
    if (!global || typeof document === 'undefined') return;
    const root = document.documentElement;
    const previousValues: Array<[string, string]> = [];

    Object.entries(cssVariables).forEach(([key, val]) => {
      previousValues.push([key, root.style.getPropertyValue(key)]);
      root.style.setProperty(key, val);
    });

    return () => {
      previousValues.forEach(([key, prev]) => {
        if (prev) {
          root.style.setProperty(key, prev);
        } else {
          root.style.removeProperty(key);
        }
      });
    };
  }, [global, cssVariables]);

  const themeName = typeof theme === 'string' ? theme : undefined;

  const contextValue = useMemo<FireSeedContextType>(
    () => ({
      themeName,
      tokens,
      cssVariables,
      motionPreset,
      motion: resolvedMotion,
      forceReducedMotion,
    }),
    [themeName, tokens, cssVariables, motionPreset, resolvedMotion, forceReducedMotion]
  );

  return (
    <MotionConfig reducedMotion={forceReducedMotion ? 'always' : 'user'}>
      <FireSeedContext.Provider value={contextValue}>
        {global ? (
          children
        ) : (
          <div
            data-fireseed-theme={themeName || 'custom'}
            data-fireseed-motion={motionPreset || 'custom'}
            style={cssVariables as React.CSSProperties}
            className={className}
          >
            {children}
          </div>
        )}
      </FireSeedContext.Provider>
    </MotionConfig>
  );
}
