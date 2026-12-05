/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { cn } from '../../utils/cn';

export type StepBadgeVariant = 'solid' | 'glow' | 'inset' | 'outline';
export type StepBadgeSize = 'sm' | 'md' | 'lg';

export interface StepBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: StepBadgeVariant;
  size?: StepBadgeSize;
}

const BASE_STYLES =
  'inline-flex shrink-0 items-center justify-center rounded-full font-bold font-mono select-none';

const STEP_BADGE_VARIANTS: Record<StepBadgeVariant, string> = {
  solid: 'bg-accent text-accent-foreground',
  glow: 'bg-accent/15 text-accent border border-accent/30 shadow-glow',
  inset: 'bg-surface-sunken text-foreground border border-border inset-shadow-sm',
  outline: 'border border-border text-muted-foreground bg-transparent'
};

const STEP_BADGE_SIZES: Record<StepBadgeSize, string> = {
  sm: 'h-5 w-5 text-[10px]',
  md: 'h-6 w-6 text-xs',
  lg: 'h-8 w-8 text-sm'
};

export const StepBadge = React.forwardRef<HTMLDivElement, StepBadgeProps>(
  ({ children, className, variant = 'solid', size = 'md', ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          BASE_STYLES,
          STEP_BADGE_VARIANTS[variant],
          STEP_BADGE_SIZES[size],
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

StepBadge.displayName = 'StepBadge';
