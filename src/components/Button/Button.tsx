/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';

export type ButtonVariant =
  | 'solid'
  | 'glow'
  | 'inset'
  | 'outline'
  | 'ghost'
  | 'destructive'
  | 'link';

export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  loadingText?: React.ReactNode;
  enableHaptics?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const BASE_STYLES =
  'inline-flex items-center justify-center font-medium rounded-xl transition-colors motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none whitespace-nowrap shrink-0';

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  solid:
    'bg-accent text-accent-foreground hover:bg-accent-hover active:brightness-95 shadow-sm font-semibold',
  glow:
    'bg-accent text-accent-foreground hover:bg-accent-hover border border-border glow-bottom font-semibold',
  inset:
    'inset-shadow-sm bg-primary text-primary-foreground bg-gradient-to-t from-foreground/10 to-transparent border border-border hover:border-border-hover hover:bg-primary-hover',
  outline:
    'border border-border bg-transparent text-foreground hover:bg-card/60 hover:border-border-hover',
  ghost: 'bg-transparent text-foreground hover:bg-card/60',
  destructive:
    'bg-destructive text-primary-foreground hover:bg-destructive/90 active:bg-destructive/80 shadow-sm font-semibold',
  link: 'text-accent underline-offset-4 hover:underline p-0 h-auto min-h-0'
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: 'min-h-[36px] h-9 px-3 py-1.5 text-xs gap-1.5',
  md: 'min-h-[44px] h-11 px-5 py-2.5 text-sm gap-2',
  lg: 'min-h-[48px] h-12 px-7 py-3 text-base gap-2.5',
  icon: 'min-h-[44px] min-w-[44px] h-11 w-11 p-0'
};

const LINK_SIZES: Record<ButtonSize, string> = {
  sm: 'text-xs gap-1.5',
  md: 'text-sm gap-2',
  lg: 'text-base gap-2.5',
  icon: 'text-sm'
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = 'solid',
      size = 'md',
      isLoading = false,
      loadingText = 'Cargando...',
      enableHaptics = true,
      leftIcon,
      rightIcon,
      disabled,
      type = 'button',
      onClick,
      whileHover,
      whileTap,
      transition,
      ...props
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const isDisabled = Boolean(disabled || isLoading);
    const shouldAnimate = !isDisabled && !prefersReducedMotion;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (enableHaptics && !isDisabled) {
        haptics.light();
      }
      onClick?.(e);
    };

    const showLoadingText = size !== 'icon' && loadingText !== null && loadingText !== undefined && loadingText !== '';

    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={isLoading || undefined}
        whileHover={shouldAnimate ? (whileHover ?? { scale: 1.015 }) : undefined}
        whileTap={shouldAnimate ? (whileTap ?? { scale: 0.98 }) : undefined}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : (transition ?? { type: 'spring', stiffness: 400, damping: 25 })
        }
        className={cn(
          BASE_STYLES,
          variant === 'link' ? LINK_SIZES[size] : BUTTON_SIZES[size],
          BUTTON_VARIANTS[variant],
          className
        )}
        onClick={handleClick}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              aria-hidden="true"
              className={cn(
                'animate-spin motion-reduce:animate-none h-4 w-4 opacity-80 shrink-0',
                showLoadingText && '-ml-1 mr-2'
              )}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            {showLoadingText && <span>{loadingText}</span>}
          </>
        ) : (
          <>
            {leftIcon && <span className="shrink-0">{leftIcon}</span>}
            {children}
            {rightIcon && <span className="shrink-0">{rightIcon}</span>}
          </>
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
