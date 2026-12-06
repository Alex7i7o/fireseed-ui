/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { motion, type HTMLMotionProps, type Transition } from 'framer-motion';
import { cn } from '../../utils/cn';
import { FS_EASE_EXPO } from '../../utils/motion';
import { useFireSeedMotion } from '../Provider';

export type AnimateInVariant = 'solid' | 'glow' | 'inset' | 'bare';

export type AnimateInSize = 'sm' | 'md' | 'lg';

export type AnimateInDirection = 'up' | 'down' | 'left' | 'right' | 'none';

export interface AnimateInProps extends HTMLMotionProps<'div'> {
  variant?: AnimateInVariant;
  size?: AnimateInSize;
  direction?: AnimateInDirection;
  delay?: number;
  duration?: number;
  once?: boolean;
  triggerKey?: unknown;
}

const ANIMATE_IN_VARIANTS: Record<AnimateInVariant, string> = {
  solid: 'bg-card text-card-foreground border border-border shadow-soft',
  glow: 'bg-card border border-accent/40 text-card-foreground shadow-glow',
  inset: 'inset-shadow-sm bg-surface-sunken text-card-foreground border border-border',
  bare: '',
};

const ANIMATE_IN_SIZES: Record<AnimateInSize, string> = {
  sm: 'p-4 text-sm',
  md: 'p-6 text-base',
  lg: 'p-8 text-lg',
};

const DIRECTION_OFFSETS: Record<AnimateInDirection, { x: number; y: number }> = {
  up: { x: 0, y: 14 },
  down: { x: 0, y: -14 },
  left: { x: 14, y: 0 },
  right: { x: -14, y: 0 },
  none: { x: 0, y: 0 },
};

function resolveTriggerKey(triggerKey: unknown): React.Key | undefined {
  if (typeof triggerKey === 'string' || typeof triggerKey === 'number') {
    return triggerKey;
  }
  if (typeof triggerKey === 'boolean' || typeof triggerKey === 'bigint') {
    return String(triggerKey);
  }
  return undefined;
}

export const AnimateIn = React.forwardRef<HTMLDivElement, AnimateInProps>(
  (
    {
      children,
      className,
      variant = 'solid',
      size = 'md',
      direction = 'up',
      delay = 0,
      duration,
      once,
      triggerKey,
      initial,
      animate,
      whileInView,
      viewport,
      transition,
      ...props
    },
    ref
  ) => {
    const m = useFireSeedMotion();
    const offset = DIRECTION_OFFSETS[direction];

    const computedInitial =
      initial !== undefined
        ? initial
        : m.reduced
          ? false
          : {
              opacity: 0,
              x: offset.x,
              y: offset.y,
              scale: direction === 'none' ? 1 : 0.98,
            };

    const targetState = m.reduced
      ? { opacity: 1 }
      : { opacity: 1, x: 0, y: 0, scale: 1 };

    const computedTransition: Transition =
      transition !== undefined
        ? transition
        : m.reduced
          ? m.smooth
          : duration !== undefined
            ? { duration, delay, ease: FS_EASE_EXPO }
            : delay > 0
              ? { ...m.smooth, delay }
              : m.smooth;

    const useViewportTrigger = once !== undefined || whileInView !== undefined;

    return (
      <motion.div
        ref={ref}
        key={resolveTriggerKey(triggerKey)}
        initial={computedInitial}
        animate={useViewportTrigger ? animate : (animate ?? targetState)}
        whileInView={useViewportTrigger ? (whileInView ?? targetState) : undefined}
        viewport={
          useViewportTrigger
            ? (viewport ?? { once: once ?? true, amount: 'some' })
            : viewport
        }
        transition={computedTransition}
        className={cn(
          variant !== 'bare' && 'rounded-2xl',
          ANIMATE_IN_VARIANTS[variant],
          variant !== 'bare' && ANIMATE_IN_SIZES[size],
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);

AnimateIn.displayName = 'AnimateIn';
