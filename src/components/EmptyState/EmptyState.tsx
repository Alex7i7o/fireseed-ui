/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { Inbox } from 'lucide-react';
import { cn } from '../../utils/cn';

export type EmptyStateHeadingTag = 'h2' | 'h3' | 'h4' | 'p';

export interface EmptyStateProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  headingAs?: EmptyStateHeadingTag;
}

export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  (
    {
      title,
      description,
      icon,
      action,
      headingAs = 'h3',
      children,
      className,
      ...props
    },
    ref
  ) => {
    const Heading = headingAs;

    return (
      <div
        ref={ref}
        className={cn(
          'flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-2xl border border-dashed border-border bg-card/40 space-y-4 max-w-lg mx-auto',
          className
        )}
        {...props}
      >
        <div
          aria-hidden="true"
          className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shadow-inner"
        >
          {icon ?? <Inbox aria-hidden="true" className="w-7 h-7 stroke-[1.5]" />}
        </div>

        <div className="space-y-1.5 max-w-sm">
          <Heading className="text-lg font-bold text-foreground tracking-tight">
            {title}
          </Heading>
          {description && (
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>

        {children && <div className="w-full">{children}</div>}

        {action && <div className="pt-2">{action}</div>}
      </div>
    );
  }
);

EmptyState.displayName = 'EmptyState';
