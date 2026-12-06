/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn';

export type SidebarVariant = 'solid' | 'glow' | 'inset';

export type SidebarSize = 'sm' | 'md' | 'lg';

export interface SidebarProps extends HTMLMotionProps<'aside'> {
  variant?: SidebarVariant;
  size?: SidebarSize;
  stickyOffsetClass?: string;
}

const SIDEBAR_VARIANTS: Record<SidebarVariant, string> = {
  solid: 'border-border bg-primary/75 text-foreground',
  glow: 'border-accent/30 bg-primary/75 text-foreground shadow-[inset_-1px_0_0_0_var(--color-accent-glow)]',
  inset: 'border-border bg-surface-sunken/90 text-foreground',
};

const SIDEBAR_SIZES: Record<SidebarSize, string> = {
  sm: 'w-60',
  md: 'w-68',
  lg: 'w-76',
};

export const Sidebar = React.forwardRef<HTMLElement, SidebarProps>(
  (
    {
      children,
      className,
      variant = 'solid',
      size = 'md',
      stickyOffsetClass = 'top-16 h-[calc(100vh-4rem)]',
      ...props
    },
    ref
  ) => {
    return (
      <motion.aside
        ref={ref}
        className={cn(
          'sticky shrink-0 overflow-y-auto p-4 sm:p-5 border-r backdrop-blur-2xl transition-colors duration-300 motion-reduce:transition-none custom-scrollbar',
          stickyOffsetClass,
          SIDEBAR_VARIANTS[variant],
          SIDEBAR_SIZES[size],
          className
        )}
        {...props}
      >
        {children}
      </motion.aside>
    );
  }
);

Sidebar.displayName = 'Sidebar';
