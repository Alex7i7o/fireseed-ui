/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { cn } from '../../utils/cn';

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  label?: React.ReactNode;
  gradient?: boolean;
  decorative?: boolean;
}

export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  (
    {
      orientation = 'horizontal',
      label,
      gradient = true,
      decorative = false,
      className,
      ...props
    },
    ref
  ) => {
    const ariaProps = decorative
      ? { role: 'none' as const, 'aria-hidden': true as const }
      : { role: 'separator' as const, 'aria-orientation': orientation };

    if (orientation === 'vertical') {
      return (
        <div
          ref={ref}
          {...ariaProps}
          className={cn(
            'inline-block w-px self-stretch min-h-[1em]',
            gradient
              ? 'bg-gradient-to-b from-transparent via-border to-transparent'
              : 'bg-border',
            className
          )}
          {...props}
        />
      );
    }

    if (label) {
      return (
        <div
          ref={ref}
          {...ariaProps}
          className={cn('flex items-center my-4 w-full select-none', className)}
          {...props}
        >
          <div
            aria-hidden="true"
            className={cn(
              'flex-1 h-px',
              gradient ? 'bg-gradient-to-r from-transparent to-border' : 'bg-border'
            )}
          />
          <span className="px-3 text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider">
            {label}
          </span>
          <div
            aria-hidden="true"
            className={cn(
              'flex-1 h-px',
              gradient ? 'bg-gradient-to-l from-transparent to-border' : 'bg-border'
            )}
          />
        </div>
      );
    }

    return (
      <div
        ref={ref}
        {...ariaProps}
        className={cn(
          'w-full h-px my-4',
          gradient
            ? 'bg-gradient-to-r from-transparent via-border to-transparent'
            : 'bg-border',
          className
        )}
        {...props}
      />
    );
  }
);

Separator.displayName = 'Separator';
