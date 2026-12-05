/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { cn } from '../../utils/cn';

export type BadgeVariant =
  | 'solid'
  | 'secondary'
  | 'outline'
  | 'success'
  | 'warning'
  | 'error'
  | 'glow';

export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  dot?: boolean;
}

const BASE_STYLES =
  'inline-flex items-center gap-1.5 font-medium rounded-full transition-colors motion-reduce:transition-none select-none whitespace-nowrap shrink-0';

const BADGE_VARIANTS: Record<BadgeVariant, string> = {
  solid: 'bg-accent text-accent-foreground border border-accent/30 font-semibold',
  glow: 'bg-accent text-accent-foreground glow-md font-semibold shadow-sm',
  secondary: 'bg-secondary text-secondary-foreground border border-border',
  outline: 'bg-transparent text-foreground border border-border',
  success: 'bg-success/15 text-success border border-success/30',
  warning: 'bg-warning/15 text-warning border border-warning/30',
  error: 'bg-destructive/15 text-destructive border border-destructive/30'
};

const BADGE_DOT_COLORS: Record<BadgeVariant, string> = {
  solid: 'bg-accent-foreground',
  glow: 'bg-accent-foreground',
  secondary: 'bg-secondary-foreground/70',
  outline: 'bg-foreground/70',
  success: 'bg-success animate-pulse motion-reduce:animate-none',
  warning: 'bg-warning animate-pulse motion-reduce:animate-none',
  error: 'bg-destructive animate-pulse motion-reduce:animate-none'
};

const BADGE_SIZES: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-2.5 py-1 text-xs',
  lg: 'px-3.5 py-1.5 text-sm'
};

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ children, className, variant = 'solid', size = 'md', dot = false, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(BASE_STYLES, BADGE_VARIANTS[variant], BADGE_SIZES[size], className)}
        {...props}
      >
        {dot && (
          <span
            aria-hidden="true"
            className={cn('w-1.5 h-1.5 rounded-full shrink-0', BADGE_DOT_COLORS[variant])}
          />
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';
