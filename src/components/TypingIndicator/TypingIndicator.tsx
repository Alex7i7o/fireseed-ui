/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';

export type TypingIndicatorVariant =
  | 'accent'
  | 'muted'
  | 'success'
  /** @deprecated Usá 'accent' en su lugar */
  | 'primary'
  /** @deprecated Usá 'accent' en su lugar */
  | 'gold'
  /** @deprecated Usá 'muted' en su lugar */
  | 'periwinkle'
  /** @deprecated Usá 'success' en su lugar */
  | 'emerald';

export interface TypingIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Texto opcional que acompaña a la animación (ej: "Asistente escribiendo...") */
  label?: string;
  /** Texto accesible alternativo para lectores de pantalla cuando `label` está vacío */
  srLabel?: string;
  /** Variante semántica de los puntos: 'accent' | 'muted' | 'success' (mantiene aliases 'primary' | 'gold' | 'periwinkle' | 'emerald') */
  variant?: TypingIndicatorVariant;
}

const DOT_COLOR_MAP: Record<TypingIndicatorVariant, string> = {
  accent: 'bg-accent',
  primary: 'bg-accent',
  gold: 'bg-accent',
  muted: 'bg-muted',
  periwinkle: 'bg-muted',
  success: 'bg-success',
  emerald: 'bg-success',
};

const DOTS = [0, 1, 2] as const;

export const TypingIndicator = React.forwardRef<HTMLDivElement, TypingIndicatorProps>(
  (
    {
      label = 'Escribiendo...',
      srLabel = 'Escribiendo...',
      variant = 'accent',
      className,
      role = 'status',
      'aria-live': ariaLive = 'polite',
      ...props
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const dotColor = DOT_COLOR_MAP[variant] ?? DOT_COLOR_MAP.accent;
    const hasVisibleLabel = Boolean(label && label.trim().length > 0);

    return (
      <div
        ref={ref}
        role={role}
        aria-live={ariaLive}
        className={cn(
          'inline-flex items-center gap-2 px-3 py-2 rounded-2xl bg-card/85 border border-border backdrop-blur-xs text-xs text-foreground shadow-2xs',
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-1.5 py-0.5" aria-hidden="true">
          {DOTS.map((i) =>
            prefersReducedMotion ? (
              <span
                key={i}
                aria-hidden="true"
                className={cn('w-1.5 h-1.5 rounded-full opacity-80', dotColor)}
              />
            ) : (
              <motion.span
                key={i}
                aria-hidden="true"
                className={cn('w-1.5 h-1.5 rounded-full', dotColor)}
                animate={{
                  y: [0, -4, 0],
                  opacity: [0.4, 1, 0.4],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.18,
                  ease: 'easeInOut',
                }}
              />
            )
          )}
        </div>
        {hasVisibleLabel ? (
          <span className="text-[11px] font-medium tracking-wide text-muted-foreground">
            {label}
          </span>
        ) : (
          <span className="sr-only">{srLabel}</span>
        )}
      </div>
    );
  }
);

TypingIndicator.displayName = 'TypingIndicator';
