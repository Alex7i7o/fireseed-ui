/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';
import { useOptionalPrivacyContext } from './usePrivacyMode';
import type { PrivacyToggleProps } from './PrivacySpoiler.types';

/**
 * Botón "ojito" con física Framer Motion listo para cabeceras de dashboards y reportes.
 * Se conecta automáticamente a `<PrivacyProvider />` o puede controlarse de forma manual.
 */
export const PrivacyToggle = React.forwardRef<HTMLButtonElement, PrivacyToggleProps>(
  (
    {
      revealed,
      onToggle,
      labelHidden = 'Mostrar contenido',
      labelVisible = 'Ocultar contenido',
      variant = 'pill',
      size = 'md',
      enableHaptics = true,
      className,
      onClick,
      type = 'button',
      whileTap,
      transition,
      'aria-label': ariaLabelProp,
      title: titleProp,
      ...props
    },
    ref
  ) => {
    const privacyCtx = useOptionalPrivacyContext();
    const prefersReducedMotion = Boolean(useReducedMotion());

    const isRevealed = revealed !== undefined ? revealed : (privacyCtx?.isRevealed ?? false);
    const currentLabel = isRevealed ? labelVisible : labelHidden;
    const Icon = isRevealed ? EyeOff : Eye;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (enableHaptics) haptics.light();
      if (onToggle) {
        onToggle();
      } else if (privacyCtx) {
        privacyCtx.toggle();
      }
      onClick?.(e);
    };

    const sizeClasses =
      variant === 'icon'
        ? size === 'sm'
          ? 'h-8 w-8 p-0'
          : 'h-10 w-10 p-0'
        : size === 'sm'
          ? 'h-8 px-3 text-xs gap-1.5'
          : 'h-10 px-4 text-xs sm:text-sm gap-2';

    const variantClasses = {
      pill: isRevealed
        ? 'rounded-full border border-border bg-card/80 text-foreground hover:border-border-hover hover:text-accent'
        : 'rounded-full border border-accent/40 bg-accent/15 text-accent hover:bg-accent/25 shadow-glow',
      icon: isRevealed
        ? 'rounded-xl border border-border bg-card/70 text-foreground/85 hover:border-border-hover hover:text-accent'
        : 'rounded-xl border border-accent/40 bg-accent/15 text-accent hover:bg-accent/25',
      ghost: isRevealed
        ? 'rounded-xl bg-transparent text-muted hover:bg-card/60 hover:text-foreground'
        : 'rounded-xl bg-accent/10 text-accent hover:bg-accent/20'
    }[variant];

    return (
      <motion.button
        ref={ref}
        type={type}
        onClick={handleClick}
        aria-pressed={isRevealed}
        aria-label={ariaLabelProp ?? currentLabel}
        title={titleProp ?? currentLabel}
        whileTap={prefersReducedMotion ? undefined : (whileTap ?? { scale: 0.94 })}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : (transition ?? { type: 'spring', duration: 0.22, bounce: 0.15 })
        }
        className={cn(
          'inline-flex items-center justify-center font-medium transition-colors duration-200 motion-reduce:transition-none cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          sizeClasses,
          variantClasses,
          className
        )}
        {...props}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={isRevealed ? 'eye-off' : 'eye'}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.78, rotate: -14 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, rotate: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.78, rotate: 14 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.14, ease: 'easeOut' }
                : { type: 'spring', duration: 0.26, bounce: 0.2 }
            }
            className="inline-flex items-center justify-center shrink-0"
          >
            <Icon
              aria-hidden="true"
              className={cn('shrink-0', size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4')}
            />
          </motion.span>
        </AnimatePresence>
        {variant !== 'icon' && <span className="whitespace-nowrap">{currentLabel}</span>}
      </motion.button>
    );
  }
);

PrivacyToggle.displayName = 'PrivacyToggle';
