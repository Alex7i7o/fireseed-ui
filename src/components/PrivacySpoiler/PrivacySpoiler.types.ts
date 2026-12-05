/* Developed by FireSeed - Fueling Innovation */
import type React from 'react';
import type { HTMLMotionProps } from 'framer-motion';

export type PrivacySpoilerVariant = 'pill' | 'solid' | 'ghost';
export type PrivacySpoilerAnimation = 'burst' | 'ripple' | 'sweep';
export type PrivacySpoilerParticleSize = 'sm' | 'md' | 'lg' | number;

export interface PrivacySpoilerProps {
  /** Contenido sensible a proteger (ej: "$ 1.450.000") */
  children: React.ReactNode;

  /**
   * Variante estructural (el color se controla de forma independiente con `particleColor`, `backgroundColor` o clases Tailwind):
   * - 'pill' (default): Cápsula translúcida con borde sutil (animación por defecto: `'burst'`).
   * - 'solid': Cápsula con fondo 100% sólido elegible con `backgroundColor` (animación por defecto: `'ripple'`).
   * - 'ghost': Sin fondo ni borde — solo partículas flotando sobre el texto (animación por defecto: `'sweep'`).
   */
  variant?: PrivacySpoilerVariant;

  /**
   * Estilo de animación general al revelar y ocultar (atajo para ambas; sobrescribe el default de la variante):
   * - 'burst': Dispersión radial clásica de todas las partículas juntas (default en `pill`).
   * - 'ripple': Onda circular expansiva desde el punto exacto donde tocás (default en `solid`).
   * - 'sweep': Barrido horizontal tipo cortina: izquierda → derecha al revelar y derecha → izquierda al volver a ocultar (default en `ghost`).
   */
  animation?: PrivacySpoilerAnimation;

  /**
   * Animación específica al revelar el dato (entrada del contenido).
   * Si se omite, hereda `animation` (o el default de `variant`).
   */
  revealAnimation?: PrivacySpoilerAnimation;

  /**
   * Animación específica al volver a ocultar el dato (salida del contenido).
   * Si se omite, hereda `animation` (o el default de `variant`).
   */
  hideAnimation?: PrivacySpoilerAnimation;

  /**
   * Duración en milisegundos de la animación de revelado (al ocultar dura ~74% proporcionalmente).
   * Si se omite, usa el ritmo calibrado de cada animación (`460ms` en burst, `700ms` en ripple, `650ms` en sweep).
   */
  animationDuration?: number;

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
   * Ancho mínimo estable (ej: "10ch" o "110px").
   * Oculta la magnitud real del número ($100k vs $10M) y mantiene el tamaño exacto de la tarjeta/tabla al revelar (0 layout shift).
   */
  maskedWidth?: string;

  /** Color CSS personalizado de las partículas (sobrescribe el color de la variante). */
  particleColor?: string;

  /** Color CSS personalizado del fondo traslúcido de la cápsula (sobrescribe el de la variante). */
  backgroundColor?: string;

  /** Tamaño de las partículas: 'sm' | 'md' | 'lg' o multiplicador numérico (default: 'md') */
  particleSize?: PrivacySpoilerParticleSize;

  /** Densidad de partículas por cada 100px² (default: 1.0 — grilla estratificada con órbitas ancladas sin apilamientos) */
  density?: number;

  /** Velocidad base de órbita orgánica en reposo (default: 0.35) */
  speed?: number;

  /** Fuerza del impulso radial/lateral de las partículas al revelar (default: 1 — 0 desactiva el impulso) */
  burstStrength?: number;

  /** FPS objetivo de la animación en reposo (default: 30 — durante revelar/ocultar corre a 60fps) */
  fps?: number;

  /** Radio de borde explícito por prop (opcional; por defecto hereda `rounded-lg` o cualquier clase `rounded-*` de Tailwind) */
  borderRadius?: string;

  className?: string;
  ariaLabel?: string;
  /** Etiqueta ARIA por defecto cuando el dato está visible (default: "Ocultar dato sensible") */
  hideAriaLabel?: string;
  /** Etiqueta ARIA por defecto cuando el dato está oculto (default: "Revelar dato sensible protegido") */
  revealAriaLabel?: string;
}

export interface PrivacyProviderProps {
  children: React.ReactNode;
  /** Estado inicial si no hay valor guardado en localStorage (default: false = contenido oculto) */
  defaultRevealed?: boolean;
  /** Clave opcional de localStorage (ej: "fireseed:privacy-mode") para recordar preferencia */
  storageKey?: string;
}

export interface PrivacyContextValue {
  isRevealed: boolean;
  setRevealed: (value: boolean) => void;
  toggle: () => void;
}

export interface PrivacyToggleProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  /** Si se usa sin PrivacyProvider, se puede controlar manualmente */
  revealed?: boolean;
  onToggle?: () => void;
  /** Texto opcional al lado del ícono cuando el contenido está oculto (default: "Mostrar contenido") */
  labelHidden?: string;
  /** Texto opcional al lado del ícono cuando el contenido está visible (default: "Ocultar contenido") */
  labelVisible?: string;
  /** Mostrar solo el ícono o pill con texto */
  variant?: 'icon' | 'pill' | 'ghost';
  size?: 'sm' | 'md';
  enableHaptics?: boolean;
}
