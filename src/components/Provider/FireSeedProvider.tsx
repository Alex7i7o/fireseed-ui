/* Developed by FireSeed - Fueling Innovation */
import React, { useMemo, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  fireseedMotionPresets,
  type FireSeedMotionPreset,
  type FireSeedMotionTokens,
} from '../../utils/motion';
import {
  FireSeedContext,
  fireseedThemes,
  buildCssVariables,
  type FireSeedContextType,
  type FireSeedThemeTokens,
  type PredefinedTheme,
} from './FireSeedContext';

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
