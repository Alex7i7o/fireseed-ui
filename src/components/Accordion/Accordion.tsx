/* Developed by FireSeed - Fueling Innovation */
import React, { useState, useId, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface AccordionProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultExpandedIds?: string[];
  expandedIds?: string[];
  onChange?: (expandedIds: string[]) => void;
  enableHaptics?: boolean;
}

export function Accordion({
  items,
  allowMultiple = false,
  defaultExpandedIds = [],
  expandedIds: controlledExpandedIds,
  onChange,
  className,
  enableHaptics = true,
  ...props
}: AccordionProps) {
  const accordionId = useId();
  const prefersReducedMotion = useReducedMotion();
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [internalExpanded, setInternalExpanded] = useState<string[]>(() =>
    allowMultiple ? defaultExpandedIds : defaultExpandedIds.slice(0, 1)
  );

  const isControlled = controlledExpandedIds !== undefined;
  const activeExpandedIds = isControlled ? controlledExpandedIds : internalExpanded;

  const computeNextExpanded = (prev: string[], id: string): string[] => {
    if (prev.includes(id)) {
      return prev.filter((x) => x !== id);
    }
    return allowMultiple ? [...prev, id] : [id];
  };

  const toggle = (item: AccordionItem) => {
    if (item.disabled) return;
    if (enableHaptics) {
      haptics.light();
    }

    if (isControlled) {
      onChange?.(computeNextExpanded(controlledExpandedIds, item.id));
    } else {
      const next = computeNextExpanded(internalExpanded, item.id);
      setInternalExpanded((prev) => computeNextExpanded(prev, item.id));
      onChange?.(next);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    const enabledIndices = items
      .map((item, idx) => (item.disabled ? -1 : idx))
      .filter((idx) => idx !== -1);

    if (enabledIndices.length === 0) return;

    const pos = enabledIndices.indexOf(currentIndex);
    let nextIndex: number | null = null;

    if (e.key === 'ArrowDown') {
      nextIndex = enabledIndices[(pos + 1) % enabledIndices.length];
    } else if (e.key === 'ArrowUp') {
      nextIndex = enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length];
    } else if (e.key === 'Home') {
      nextIndex = enabledIndices[0];
    } else if (e.key === 'End') {
      nextIndex = enabledIndices[enabledIndices.length - 1];
    }

    if (nextIndex !== null) {
      e.preventDefault();
      triggerRefs.current[nextIndex]?.focus();
    }
  };

  const chevronTransition = prefersReducedMotion ? { duration: 0 } : { duration: 0.2 };
  const panelTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.25, ease: 'easeInOut' as const };

  return (
    <div className={cn('space-y-2.5 w-full', className)} {...props}>
      {items.map((item, index) => {
        const isExpanded = activeExpandedIds.includes(item.id);
        const triggerId = `${accordionId}-trigger-${item.id}`;
        const panelId = `${accordionId}-panel-${item.id}`;

        return (
          <div
            key={item.id}
            className={cn(
              'rounded-2xl border border-border bg-card/60 overflow-hidden transition-colors motion-reduce:transition-none hover:border-border-hover',
              item.disabled && 'opacity-50'
            )}
          >
            <button
              ref={(el) => {
                triggerRefs.current[index] = el;
              }}
              id={triggerId}
              type="button"
              aria-expanded={isExpanded}
              aria-controls={panelId}
              disabled={item.disabled}
              onClick={() => toggle(item)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className="w-full flex items-center justify-between gap-3 p-4 sm:p-5 text-left text-sm sm:text-base font-semibold text-foreground min-h-[44px] cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
            >
              <span className="flex items-center gap-3 min-w-0">
                {item.icon && (
                  <span aria-hidden="true" className="text-accent shrink-0">
                    {item.icon}
                  </span>
                )}
                <span>{item.title}</span>
              </span>
              <motion.span
                aria-hidden="true"
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={chevronTransition}
                className="text-muted-foreground shrink-0 inline-flex"
              >
                <ChevronDown className="w-4 h-4" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={panelTransition}
                  className="overflow-hidden"
                >
                  <div className="px-4 sm:px-5 pt-3 pb-4 sm:pb-5 text-sm text-muted-foreground leading-relaxed border-t border-border">
                    {item.content}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
