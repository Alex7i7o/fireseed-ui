/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { Info, CheckCircle2, AlertTriangle, AlertCircle, Sparkles } from 'lucide-react';
import { cn } from '../../utils/cn';

export type CalloutVariant = 'default' | 'info' | 'success' | 'warning' | 'error' | 'glow';

export type CalloutHeadingAs = 'h3' | 'h4' | 'p';

export interface CalloutProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  variant?: CalloutVariant;
  icon?: React.ReactNode;
  title?: string;
  headingAs?: CalloutHeadingAs;
  children?: React.ReactNode;
}

const CALLOUT_VARIANTS: Record<CalloutVariant, string> = {
  default: 'bg-card/80 border-border text-card-foreground',
  info: 'bg-muted/10 border-muted/35 text-foreground',
  success: 'bg-success/10 border-success/35 text-foreground',
  warning: 'bg-warning/10 border-warning/35 text-foreground',
  error: 'bg-destructive/10 border-destructive/35 text-foreground',
  glow: 'bg-accent/10 border-accent/35 text-foreground glow-md',
};

const CALLOUT_ICON_CLASSES: Record<CalloutVariant, string> = {
  default: 'text-muted',
  info: 'text-muted',
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-destructive',
  glow: 'text-accent',
};

function renderDefaultIcon(variant: CalloutVariant): React.ReactNode {
  const iconProps = {
    className: cn('w-4 h-4 shrink-0', CALLOUT_ICON_CLASSES[variant]),
    'aria-hidden': true as const,
  };

  switch (variant) {
    case 'success':
      return <CheckCircle2 {...iconProps} />;
    case 'warning':
      return <AlertTriangle {...iconProps} />;
    case 'error':
      return <AlertCircle {...iconProps} />;
    case 'glow':
      return <Sparkles {...iconProps} />;
    case 'info':
    case 'default':
    default:
      return <Info {...iconProps} />;
  }
}

export const Callout = React.forwardRef<HTMLDivElement, CalloutProps>(
  (
    {
      children,
      className,
      variant = 'default',
      icon,
      title,
      headingAs = 'h4',
      role,
      initial,
      animate,
      transition,
      ...props
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion();

    const resolvedIcon = icon !== undefined ? icon : renderDefaultIcon(variant);
    const defaultRole = variant === 'error' || variant === 'warning' ? 'alert' : 'note';
    const Heading = headingAs;

    return (
      <motion.div
        ref={ref}
        role={role ?? defaultRole}
        initial={initial !== undefined ? initial : prefersReducedMotion ? false : { opacity: 0, y: 4 }}
        animate={animate !== undefined ? animate : { opacity: 1, y: 0 }}
        transition={
          transition !== undefined
            ? transition
            : prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.25 }
        }
        className={cn(
          'rounded-xl p-4 border transition-colors motion-reduce:transition-none flex gap-3 text-sm',
          CALLOUT_VARIANTS[variant],
          className
        )}
        {...props}
      >
        {resolvedIcon !== null && resolvedIcon !== false && (
          <div className="shrink-0 select-none mt-0.5 flex items-start">{resolvedIcon}</div>
        )}
        <div className="flex-1 min-w-0 space-y-1">
          {title && (
            <Heading className="font-semibold text-foreground tracking-tight leading-snug">
              {title}
            </Heading>
          )}
          <div className="leading-relaxed text-foreground/90">{children}</div>
        </div>
      </motion.div>
    );
  }
);

Callout.displayName = 'Callout';
