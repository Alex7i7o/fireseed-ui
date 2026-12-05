/* Developed by FireSeed - Fueling Innovation */
import React, { useId, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';
import { Badge } from '../Badge';

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
  enableHaptics?: boolean;
}

export function Tabs({
  items,
  activeId,
  onChange,
  className,
  enableHaptics = true,
  ...props
}: TabsProps) {
  const tabsId = useId();
  const prefersReducedMotion = useReducedMotion();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const firstEnabledIndex = items.findIndex((item) => !item.disabled);
  const hasActiveEnabled = items.some((item) => item.id === activeId && !item.disabled);

  const handleTabClick = (tab: TabItem) => {
    if (tab.disabled) return;
    if (enableHaptics && tab.id !== activeId) {
      haptics.light();
    }
    onChange(tab.id);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    const enabledIndices = items
      .map((item, idx) => (item.disabled ? -1 : idx))
      .filter((idx) => idx !== -1);

    if (enabledIndices.length === 0) return;

    const pos = enabledIndices.indexOf(currentIndex);
    let nextIndex: number | null = null;

    if (e.key === 'ArrowRight') {
      nextIndex = enabledIndices[(pos + 1) % enabledIndices.length];
    } else if (e.key === 'ArrowLeft') {
      nextIndex = enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length];
    } else if (e.key === 'Home') {
      nextIndex = enabledIndices[0];
    } else if (e.key === 'End') {
      nextIndex = enabledIndices[enabledIndices.length - 1];
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const targetTab = items[nextIndex];
      tabRefs.current[nextIndex]?.focus();
      if (targetTab) {
        handleTabClick(targetTab);
      }
    }
  };

  return (
    <div
      role="tablist"
      className={cn(
        'inline-flex items-center p-1 rounded-2xl bg-surface-sunken border border-border select-none overflow-x-auto max-w-full',
        className
      )}
      {...props}
    >
      {items.map((tab, index) => {
        const isActive = tab.id === activeId;
        const isFocusable = hasActiveEnabled ? isActive : index === firstEnabledIndex;

        return (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            id={`${tabsId}-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`${tabsId}-panel-${tab.id}`}
            disabled={tab.disabled}
            tabIndex={tab.disabled ? -1 : isFocusable ? 0 : -1}
            onClick={() => handleTabClick(tab)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={cn(
              'relative z-10 flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors motion-reduce:transition-none min-h-[38px] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-45 disabled:pointer-events-none',
              isActive
                ? 'text-accent-foreground'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {tab.icon && (
              <span aria-hidden="true" className="shrink-0">
                {tab.icon}
              </span>
            )}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <Badge
                variant={isActive ? 'outline' : 'secondary'}
                size="sm"
                className={cn(
                  'font-mono px-1.5 py-0.5',
                  isActive
                    ? 'bg-accent-foreground/15 text-accent-foreground border-accent-foreground/20'
                    : 'bg-card text-muted-foreground border-border'
                )}
              >
                {tab.badge}
              </Badge>
            )}

            {isActive && (
              <motion.div
                layoutId={`active-tab-pill-${tabsId}`}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 500, damping: 35 }
                }
                className="absolute inset-0 bg-accent rounded-xl -z-10 shadow-sm"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
