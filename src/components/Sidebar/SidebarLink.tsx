/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';

export interface SidebarLinkProps {
  href: string;
  label: string;
  isActive: boolean;
  as?: React.ElementType;
  linkPropName?: 'to' | 'href';
  innerRef?: React.Ref<HTMLLIElement>;
  layoutIdPrefix?: string;
  onClick?: () => void;
  className?: string;
}

export function SidebarLink({
  href,
  label,
  isActive,
  as: Component = 'a',
  linkPropName,
  innerRef,
  layoutIdPrefix,
  onClick,
  className,
}: SidebarLinkProps) {
  const prefersReducedMotion = useReducedMotion();
  const resolvedLinkProp = linkPropName ?? (Component === 'a' ? 'href' : 'to');
  const linkTargetProps = resolvedLinkProp === 'href' ? { href } : { to: href };
  const pillLayoutId = layoutIdPrefix
    ? `${layoutIdPrefix}-activeSidebarPill`
    : 'activeSidebarPill';

  return (
    <li ref={innerRef} className="relative">
      <Component
        {...linkTargetProps}
        aria-current={isActive ? 'page' : undefined}
        onClick={() => {
          if (!isActive) {
            haptics.light();
          }
          onClick?.();
        }}
        className={cn(
          'relative flex items-center justify-between rounded-xl px-3 py-2 text-xs sm:text-sm font-medium transition-colors motion-reduce:transition-none select-none z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
          isActive
            ? 'text-accent font-semibold'
            : 'text-foreground/70 hover:text-foreground hover:bg-card/40',
          className
        )}
      >
        <span>{label}</span>

        {isActive && (
          <motion.div
            layoutId={prefersReducedMotion ? undefined : pillLayoutId}
            aria-hidden="true"
            className="pointer-events-none !absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-accent/15 to-accent/5 border border-accent/30 shadow-glow"
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 500, damping: 35 }
            }
          />
        )}
      </Component>
    </li>
  );
}
