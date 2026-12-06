/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn';
import { useFireSeedMotion } from '../Provider';

export type CardVariant = 'default' | 'glass' | 'elevated' | 'glow' | 'inset' | 'ghost';

export type CardTitleAs = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';

export interface CardProps extends HTMLMotionProps<'div'> {
  variant?: CardVariant;
  hoverEffect?: boolean;
}

export type CardHeaderProps = React.HTMLAttributes<HTMLDivElement>;

export interface CardTitleProps extends React.HTMLAttributes<HTMLElement> {
  as?: CardTitleAs;
}

export type CardDescriptionProps = React.HTMLAttributes<HTMLParagraphElement>;

export type CardContentProps = React.HTMLAttributes<HTMLDivElement>;

export type CardFooterProps = React.HTMLAttributes<HTMLDivElement>;

const CARD_VARIANTS: Record<CardVariant, string> = {
  default: 'bg-card/80 border-border text-card-foreground',
  glass: 'glass-card text-card-foreground',
  elevated: 'bg-card border-border shadow-card-elevated text-card-foreground',
  glow: 'bg-card border-accent/30 text-card-foreground glow-md',
  inset: 'inset-shadow-sm bg-surface-sunken border-border text-card-foreground',
  ghost: 'bg-transparent border-transparent text-card-foreground',
};

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    { children, className, variant = 'default', hoverEffect = false, whileHover, transition, ...props },
    ref
  ) => {
    const m = useFireSeedMotion();
    const shouldHover = hoverEffect && !m.reduced;

    return (
      <motion.div
        ref={ref}
        whileHover={whileHover ?? (shouldHover ? { y: -3, transition: m.smooth } : undefined)}
        transition={transition ?? (shouldHover ? m.smooth : undefined)}
        className={cn(
          'rounded-2xl border transition-colors motion-reduce:transition-none',
          variant !== 'glow' && 'overflow-hidden',
          CARD_VARIANTS[variant],
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  }
);
Card.displayName = 'Card';

export const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />
  )
);
CardHeader.displayName = 'CardHeader';

export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ as = 'h3', className, ...props }, ref) => {
    const Component = as;
    return (
      <Component
        ref={ref as React.Ref<HTMLHeadingElement & HTMLParagraphElement>}
        className={cn(
          'text-xl font-bold leading-none tracking-tight text-card-foreground',
          className
        )}
        {...props}
      />
    );
  }
);
CardTitle.displayName = 'CardTitle';

export const CardDescription = React.forwardRef<HTMLParagraphElement, CardDescriptionProps>(
  ({ className, ...props }, ref) => (
    <p
      ref={ref}
      className={cn('text-sm text-muted-foreground leading-relaxed', className)}
      {...props}
    />
  )
);
CardDescription.displayName = 'CardDescription';

export const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-6 pt-0 text-card-foreground/90', className)} {...props} />
  )
);
CardContent.displayName = 'CardContent';

export const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('flex items-center p-6 pt-4 border-t border-border mt-4', className)}
      {...props}
    />
  )
);
CardFooter.displayName = 'CardFooter';
