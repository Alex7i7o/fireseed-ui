/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';
import { useFireSeedMotion } from '../Provider';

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
  const m = useFireSeedMotion();
  const resolvedLinkProp = linkPropName ?? (Component === 'a' ? 'href' : 'to');
  const linkTargetProps = resolvedLinkProp === 'href' ? { href } : { to: href };
  const pillLayoutId = layoutIdPrefix
    ? `${layoutIdPrefix}-activeSidebarPill`
    : 'activeSidebarPill';

  return (
    <motion.li
      ref={innerRef}
      whileTap={m.reduced ? undefined : { scale: 0.985 }}
      transition={m.tactile}
      className="relative"
    >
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
            : 'text-foreground/70 hover:text-foreground hover:bg-card/50',
          className
        )}
      >
        <span className="truncate">{label}</span>

        {isActive && (
          <motion.div
            layoutId={m.reduced ? undefined : pillLayoutId}
            aria-hidden="true"
            className="pointer-events-none !absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-accent/14 via-accent/7 to-transparent border border-accent/25 shadow-[0_2px_10px_-3px_var(--color-accent-glow)]"
            transition={m.snappy}
          >
            <span className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-[2.5px] rounded-r-full bg-accent" />
          </motion.div>
        )}
      </Component>
    </motion.li>
  );
}
