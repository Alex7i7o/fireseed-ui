/* Developed by FireSeed - Fueling Innovation */
import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Separator } from '../Separator';
import { useFireSeedMotion } from '../Provider';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';

export interface DropdownMenuItem {
  id?: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  destructive?: boolean;
  disabled?: boolean;
  divider?: boolean;
  onClick?: () => void;
}

export interface DropdownMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  trigger: React.ReactNode;
  items: DropdownMenuItem[];
  align?: 'left' | 'right';
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  enableHaptics?: boolean;
}

function assignRef<T>(ref: React.ForwardedRef<T>, value: T | null) {
  if (typeof ref === 'function') {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
}

export const DropdownMenu = React.forwardRef<HTMLDivElement, DropdownMenuProps>(
  (
    {
      trigger,
      items,
      align = 'right',
      open: controlledOpen,
      onOpenChange,
      className,
      enableHaptics = true,
      ...props
    },
    forwardedRef
  ) => {
    const m = useFireSeedMotion();
    const menuId = useId();

    const [internalOpen, setInternalOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState<number>(-1);
    const pendingFocusRef = useRef<'first' | 'last' | null>(null);

    const containerRef = useRef<HTMLDivElement>(null);
    const triggerWrapperRef = useRef<HTMLDivElement>(null);
    const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

    const isControlled = controlledOpen !== undefined;
    const isOpen = isControlled ? controlledOpen : internalOpen;

    const setOpen = useCallback(
      (next: boolean) => {
        if (!isControlled) {
          setInternalOpen(next);
        }
        onOpenChange?.(next);
      },
      [isControlled, onOpenChange]
    );

    const focusTrigger = useCallback(() => {
      const wrapper = triggerWrapperRef.current;
      if (!wrapper) return;
      const focusable = wrapper.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      (focusable ?? wrapper).focus();
    }, []);

    const findEnabledIndex = useCallback(
      (start: number, step: 1 | -1): number => {
        if (items.length === 0) return -1;
        for (let i = 0; i < items.length; i++) {
          const idx = (start + i * step + items.length) % items.length;
          if (!items[idx]?.disabled) {
            return idx;
          }
        }
        return -1;
      },
      [items]
    );

    // Suscribir listeners únicamente cuando el menú está abierto
    useEffect(() => {
      if (!isOpen) return;

      const handleClickOutside = (e: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
          setOpen(false);
        }
      };

      const handleDocumentKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          setOpen(false);
          focusTrigger();
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleDocumentKeyDown);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleDocumentKeyDown);
      };
    }, [isOpen, setOpen, focusTrigger]);

    // Gestionar foco inicial al abrir el menú
    useEffect(() => {
      if (!isOpen) return;
      const targetMode = pendingFocusRef.current ?? 'first';
      pendingFocusRef.current = null;
      const targetIdx =
        targetMode === 'last'
          ? findEnabledIndex(items.length - 1, -1)
          : findEnabledIndex(0, 1);

      if (targetIdx >= 0) {
        const rafId = window.requestAnimationFrame(() => {
          setActiveIndex(targetIdx);
          itemRefs.current[targetIdx]?.focus();
        });
        return () => window.cancelAnimationFrame(rafId);
      }
      return undefined;
    }, [isOpen, findEnabledIndex, items.length]);

    const openWithFocus = (mode: 'first' | 'last') => {
      pendingFocusRef.current = mode;
      if (enableHaptics) haptics.light();
      setOpen(true);
    };

    const handleTriggerToggle = () => {
      if (enableHaptics) haptics.light();
      if (isOpen) {
        setOpen(false);
      } else {
        pendingFocusRef.current = 'first';
        setOpen(true);
      }
    };

    const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        openWithFocus('first');
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        openWithFocus('last');
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault();
        setOpen(false);
      }
    };

    const handleItemClick = (item: DropdownMenuItem) => {
      if (item.disabled) return;
      if (enableHaptics) {
        if (item.destructive) haptics.warning();
        else haptics.light();
      }
      setOpen(false);
      focusTrigger();
      item.onClick?.();
    };

    const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      const currentIdx = activeIndex >= 0 ? activeIndex : findEnabledIndex(0, 1);

      switch (e.key) {
        case 'ArrowDown': {
          e.preventDefault();
          const next = findEnabledIndex(currentIdx + 1, 1);
          if (next >= 0) {
            setActiveIndex(next);
            itemRefs.current[next]?.focus();
          }
          break;
        }
        case 'ArrowUp': {
          e.preventDefault();
          const prev = findEnabledIndex(currentIdx - 1, -1);
          if (prev >= 0) {
            setActiveIndex(prev);
            itemRefs.current[prev]?.focus();
          }
          break;
        }
        case 'Home': {
          e.preventDefault();
          const first = findEnabledIndex(0, 1);
          if (first >= 0) {
            setActiveIndex(first);
            itemRefs.current[first]?.focus();
          }
          break;
        }
        case 'End': {
          e.preventDefault();
          const last = findEnabledIndex(items.length - 1, -1);
          if (last >= 0) {
            setActiveIndex(last);
            itemRefs.current[last]?.focus();
          }
          break;
        }
        case 'Escape': {
          e.preventDefault();
          setOpen(false);
          focusTrigger();
          break;
        }
        case 'Tab': {
          setOpen(false);
          break;
        }
        default:
          break;
      }
    };

    const renderTrigger = () => {
      if (React.isValidElement<React.HTMLAttributes<HTMLElement>>(trigger)) {
        const existingOnClick = trigger.props.onClick;
        const existingOnKeyDown = trigger.props.onKeyDown;

        return React.cloneElement(trigger, {
          'aria-haspopup': 'menu',
          'aria-expanded': isOpen,
          'aria-controls': isOpen ? menuId : undefined,
          onClick: (e: React.MouseEvent<HTMLElement>) => {
            existingOnClick?.(e);
            if (!e.defaultPrevented) {
              handleTriggerToggle();
            }
          },
          onKeyDown: (e: React.KeyboardEvent<HTMLElement>) => {
            existingOnKeyDown?.(e);
            if (!e.defaultPrevented) {
              handleTriggerKeyDown(e);
            }
          }
        });
      }

      return (
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={isOpen}
          aria-controls={isOpen ? menuId : undefined}
          onClick={handleTriggerToggle}
          onKeyDown={handleTriggerKeyDown}
          className="cursor-pointer inline-flex items-center rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {trigger}
        </button>
      );
    };

    return (
      <div
        ref={(node) => {
          containerRef.current = node;
          assignRef(forwardedRef, node);
        }}
        className={cn('relative inline-flex items-center select-none', className)}
        {...props}
      >
        {/* Gatillador */}
        <div ref={triggerWrapperRef} className="inline-flex items-center">
          {renderTrigger()}
        </div>

        {/* Menú Desplegable */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id={menuId}
              role="menu"
              aria-orientation="vertical"
              onKeyDown={handleMenuKeyDown}
              initial={m.reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: -4 }}
              animate={m.reduced ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
              exit={m.reduced ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: -4 }}
              transition={m.snappy}
              className={cn(
                'absolute top-full mt-1.5 z-50 min-w-[200px] p-1.5 rounded-2xl shadow-2xl',
                'bg-surface-elevated/95 border border-border backdrop-blur-xl text-foreground',
                align === 'right' ? 'right-0 origin-top-right' : 'left-0 origin-top-left'
              )}
            >
              {items.map((item, idx) => (
                <React.Fragment key={item.id ?? idx}>
                  {item.divider && (
                    <Separator
                      decorative={false}
                      gradient={false}
                      className="my-1 mx-1 w-auto"
                    />
                  )}
                  <motion.button
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    type="button"
                    role="menuitem"
                    disabled={item.disabled}
                    aria-disabled={item.disabled || undefined}
                    tabIndex={idx === activeIndex ? 0 : -1}
                    whileTap={item.disabled || m.reduced ? undefined : { scale: 0.98 }}
                    transition={m.tactile}
                    onClick={() => handleItemClick(item)}
                    onMouseEnter={() => {
                      if (!item.disabled) setActiveIndex(idx);
                    }}
                    onFocus={() => {
                      if (!item.disabled) setActiveIndex(idx);
                    }}
                    className={cn(
                      'w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors motion-reduce:transition-none cursor-pointer text-left',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      item.destructive
                        ? 'text-destructive hover:bg-destructive/15 focus-visible:bg-destructive/15'
                        : 'text-foreground hover:bg-card focus-visible:bg-card',
                      item.disabled && 'opacity-35 cursor-not-allowed pointer-events-none'
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon && (
                        <span
                          aria-hidden="true"
                          className="w-4 h-4 shrink-0 inline-flex items-center justify-center"
                        >
                          {item.icon}
                        </span>
                      )}
                      <span>{item.label}</span>
                    </span>

                    {item.shortcut && (
                      <kbd className="font-mono text-[10px] bg-card text-muted px-1.5 py-0.5 rounded border border-border">
                        {item.shortcut}
                      </kbd>
                    )}
                  </motion.button>
                </React.Fragment>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

DropdownMenu.displayName = 'DropdownMenu';
