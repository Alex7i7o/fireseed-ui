/* Developed by FireSeed - Fueling Innovation */
import type { Transition } from 'framer-motion';

/**
 * Presets oficiales de física de movimiento de FireSeed UI.
 * Inspirados en Apple HIG, Linear y Emil Kowalski:
 * resortes físicos reales calibrados + curvas Expo de desaceleración natural.
 */

/** Respuesta táctil inmediata para botones, checkboxes, radios, chips, estrellas y switches */
export const FS_SPRING_TACTILE: Transition = {
  type: 'spring',
  stiffness: 480,
  damping: 28,
  mass: 0.8,
};

/** Popovers, dropdowns, tooltips, select, datepicker e indicadores deslizantes (layoutId) */
export const FS_SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 500,
  damping: 34,
  mass: 0.9,
};

/** Superficies medianas y grandes: modales, drawers, chat widget, cards y acordeones */
export const FS_SPRING_SMOOTH: Transition = {
  type: 'spring',
  stiffness: 340,
  damping: 30,
  mass: 1,
};

/** Entradas editoriales suaves: empty states, callouts, revelaciones sutiles */
export const FS_SPRING_GENTLE: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 28,
  mass: 1,
};

/** Micro-rebote elástico controlado para confirmaciones (checkmarks, estrellas, pills) */
export const FS_SPRING_BOUNCY: Transition = {
  type: 'spring',
  stiffness: 460,
  damping: 20,
  mass: 0.85,
};

/** Curva Expo de salida rápida estilo Apple/Emil Kowalski para opacidades, alturas y blurs */
export const FS_EASE_EXPO: readonly [number, number, number, number] = [0.23, 1, 0.32, 1];

/** Curva tipo iOS Sheet / Drawer para paneles que entran desde los bordes */
export const FS_EASE_DRAWER: readonly [number, number, number, number] = [0.32, 0.72, 0, 1];

/** Transición instantánea para modo prefers-reduced-motion */
export const FS_TRANSITION_INSTANT: Transition = {
  duration: 0,
};

export interface FireSeedMotionTokens {
  tactile: Transition;
  snappy: Transition;
  smooth: Transition;
  gentle: Transition;
  bouncy: Transition;
  backdrop: Transition;
  collapse: Transition;
}

export type FireSeedMotionPreset = 'default' | 'snappy' | 'gentle' | 'reduced';

export const fireseedMotionPresets: Record<FireSeedMotionPreset, FireSeedMotionTokens> = {
  default: {
    tactile: FS_SPRING_TACTILE,
    snappy: FS_SPRING_SNAPPY,
    smooth: FS_SPRING_SMOOTH,
    gentle: FS_SPRING_GENTLE,
    bouncy: FS_SPRING_BOUNCY,
    backdrop: { duration: 0.2, ease: FS_EASE_EXPO },
    collapse: { duration: 0.24, ease: FS_EASE_EXPO },
  },
  snappy: {
    tactile: { type: 'spring', stiffness: 620, damping: 34, mass: 0.7 },
    snappy: { type: 'spring', stiffness: 640, damping: 38, mass: 0.75 },
    smooth: { type: 'spring', stiffness: 460, damping: 34, mass: 0.85 },
    gentle: { type: 'spring', stiffness: 380, damping: 32, mass: 0.9 },
    bouncy: { type: 'spring', stiffness: 560, damping: 24, mass: 0.75 },
    backdrop: { duration: 0.14, ease: FS_EASE_EXPO },
    collapse: { duration: 0.18, ease: FS_EASE_EXPO },
  },
  gentle: {
    tactile: { type: 'spring', stiffness: 360, damping: 28, mass: 0.95 },
    snappy: { type: 'spring', stiffness: 380, damping: 32, mass: 1 },
    smooth: { type: 'spring', stiffness: 260, damping: 28, mass: 1.05 },
    gentle: { type: 'spring', stiffness: 200, damping: 26, mass: 1.1 },
    bouncy: { type: 'spring', stiffness: 340, damping: 20, mass: 0.95 },
    backdrop: { duration: 0.28, ease: FS_EASE_EXPO },
    collapse: { duration: 0.32, ease: FS_EASE_EXPO },
  },
  reduced: {
    tactile: FS_TRANSITION_INSTANT,
    snappy: FS_TRANSITION_INSTANT,
    smooth: FS_TRANSITION_INSTANT,
    gentle: FS_TRANSITION_INSTANT,
    bouncy: FS_TRANSITION_INSTANT,
    backdrop: FS_TRANSITION_INSTANT,
    collapse: FS_TRANSITION_INSTANT,
  },
};
