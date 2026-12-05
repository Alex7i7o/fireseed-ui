/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { cn } from '../../utils/cn';

export type InlineCodeVariant = 'solid' | 'terminal' | 'accent';
export type InlineCodeSize = 'sm' | 'md' | 'lg';

export interface InlineCodeProps extends React.HTMLAttributes<HTMLElement> {
  variant?: InlineCodeVariant;
  size?: InlineCodeSize;
}

const BASE_STYLES = 'inline-block rounded-md font-mono leading-tight align-baseline border';

const INLINE_CODE_VARIANTS: Record<InlineCodeVariant, string> = {
  solid: 'bg-surface-sunken text-foreground border-border',
  terminal: 'bg-success/10 text-success border-success/30 font-semibold',
  accent: 'bg-accent/15 text-accent border-accent/30'
};

const INLINE_CODE_SIZES: Record<InlineCodeSize, string> = {
  sm: 'text-[11px] px-1.5 py-0.5',
  md: 'text-xs px-2 py-0.5',
  lg: 'text-sm px-2.5 py-1'
};

export const InlineCode = React.forwardRef<HTMLElement, InlineCodeProps>(
  ({ children, className, variant = 'solid', size = 'md', ...props }, ref) => {
    return (
      <code
        ref={ref}
        className={cn(
          BASE_STYLES,
          INLINE_CODE_VARIANTS[variant],
          INLINE_CODE_SIZES[size],
          className
        )}
        {...props}
      >
        {children}
      </code>
    );
  }
);

InlineCode.displayName = 'InlineCode';

/** @deprecated Usá InlineCode */
export const Inlinecode = InlineCode;

/** @deprecated Usá InlineCodeProps */
export type InlinecodeProps = InlineCodeProps;
