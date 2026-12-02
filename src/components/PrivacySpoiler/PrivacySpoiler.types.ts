/* Developed by FireSeed - Fueling Innovation */
import type React from 'react';

export interface PrivacySpoilerProps {
  /** Contenido sensible a proteger (ej: "$ 1.450.000") */
  children: React.ReactNode;

  /** Modo controlado: true = visible, false = oculto. Si se omite, lee PrivacyProvider o estado interno. */
  revealed?: boolean;

  /** Estado inicial en modo no controlado (default: false -> oculto por seguridad) */
  defaultRevealed?: boolean;

  /** Callback cuando cambia la visibilidad */
  onRevealChange?: (revealed: boolean) => void;

  /** Interacción que dispara el reveal individual (default: 'click') */
  revealOn?: 'click' | 'hover' | 'none';

  /** Si está dentro de PrivacyProvider, permite destapar solo este dato al hacer clic (default: true) */
  allowIndividualToggle?: boolean;

  /**
   * Seguridad anti-captura (default: true):
   * Mientras está oculto, el texto real queda con opacity: 0 y user-select: none
   * (no solo blur leve) para que sea imposible adivinar la cifra en una captura.
   */
  strictMask?: boolean;

  /**
   * Ancho mínimo o fijo cuando está oculto (ej: "7ch" o "110px").
   * Útil para que ni siquiera el largo del bloque delate si facturaste $100k o $10M.
   */
  maskedWidth?: string;

  /** Color de las partículas. Si no se pasa, hereda `currentColor` o el token primario del tema. */
  particleColor?: string;

  /** Densidad de partículas por cada 100px² (default: 0.18 — equilibrio entre lujo y legibilidad) */
  density?: number;

  /** Velocidad base de deriva orgánica (default: 0.35) */
  speed?: number;

  /** FPS objetivo de la animación (default: 30 — súper fluido con la mitad de gasto de batería) */
  fps?: number;

  /** Radio de borde del contenedor de partículas (default: '0.5rem') */
  borderRadius?: string;

  className?: string;
  ariaLabel?: string;
}

export interface PrivacyProviderProps {
  children: React.ReactNode;
  /** Estado inicial si no hay valor guardado en localStorage (default: false = montos ocultos) */
  defaultRevealed?: boolean;
  /** Clave opcional de localStorage (ej: "fireseed:privacy-mode") para recordar preferencia */
  storageKey?: string;
}

export interface PrivacyContextValue {
  isRevealed: boolean;
  setRevealed: (value: boolean) => void;
  toggle: () => void;
}

export interface PrivacyToggleProps {
  /** Si se usa sin PrivacyProvider, se puede controlar manualmente */
  revealed?: boolean;
  onToggle?: () => void;
  /** Texto opcional al lado del ojito cuando los montos están ocultos (ej: "Mostrar montos") */
  labelHidden?: string;
  /** Texto opcional al lado del ojito cuando los montos están visibles (ej: "Ocultar montos") */
  labelVisible?: string;
  /** Mostrar solo el ícono o pill con texto */
  variant?: 'icon' | 'pill' | 'ghost';
  size?: 'sm' | 'md';
  className?: string;
}
