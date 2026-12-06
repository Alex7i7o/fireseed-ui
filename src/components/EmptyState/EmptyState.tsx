/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { Inbox } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useFireSeedMotion } from '../Provider';

export type EmptyStateHeadingTag = 'h2' | 'h3' | 'h4' | 'p';

export interface EmptyStateProps extends Omit<HTMLMotionProps<'div'>, 'title' | 'children'> {
  title: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  headingAs?: EmptyStateHeadingTag;
  children?: React.ReactNode;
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
      initial,
      animate,
      transition,
      ...props
    },
    ref
  ) => {
    const m = useFireSeedMotion();
    const Heading = headingAs;

    return (
      <motion.div
        ref={ref}
        initial={
          initial ?? (m.reduced ? false : { opacity: 0, y: 8, scale: 0.98 })
        }
        animate={animate ?? { opacity: 1, y: 0, scale: 1 }}
        transition={transition ?? m.gentle}
        className={cn(
          'flex flex-col items-center justify-center p-8 sm:p-12 text-center rounded-2xl border border-dashed border-border bg-card/40 space-y-4 max-w-lg mx-auto',
          className
        )}
        {...props}
      >
        <motion.div
          aria-hidden="true"
          initial={m.reduced ? false : { opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={m.reduced ? undefined : { scale: 1.05, y: -2 }}
          transition={m.smooth}
          className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shadow-inner"
        >
          {icon ?? <Inbox aria-hidden="true" className="w-7 h-7 stroke-[1.5]" />}
        </motion.div>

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
      </motion.div>
    );
  }
);

EmptyState.displayName = 'EmptyState';
