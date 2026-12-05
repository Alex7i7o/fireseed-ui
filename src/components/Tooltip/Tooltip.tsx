/* Developed by FireSeed - Fueling Innovation */
import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'content'> {
  content: React.ReactNode;
  position?: TooltipPosition;
  delay?: number;
  children: React.ReactNode;
  className?: string;
  wrapperClassName?: string;
  disabled?: boolean;
}

const HOVER_CLOSE_GRACE_MS = 100;

const POSITION_CLASSES: Record<TooltipPosition, string> = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2'
};

const MOTION_VARIANTS: Record<
  TooltipPosition,
  { initial: { opacity: number; x?: number; y?: number; scale: number }; animate: { opacity: number; x?: number; y?: number; scale: number } }
> = {
  top: { initial: { opacity: 0, y: 4, scale: 0.95 }, animate: { opacity: 1, y: 0, scale: 1 } },
  bottom: { initial: { opacity: 0, y: -4, scale: 0.95 }, animate: { opacity: 1, y: 0, scale: 1 } },
  left: { initial: { opacity: 0, x: 4, scale: 0.95 }, animate: { opacity: 1, x: 0, scale: 1 } },
  right: { initial: { opacity: 0, x: -4, scale: 0.95 }, animate: { opacity: 1, x: 0, scale: 1 } }
};

export const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  (
    {
      content,
      position = 'top',
      delay = 150,
      children,
      className,
      wrapperClassName,
      disabled = false,
      onMouseEnter,
      onMouseLeave,
      onFocus,
      onBlur,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const tooltipId = useId();
    const shouldReduceMotion = useReducedMotion();
    const [isVisible, setIsVisible] = useState(false);

    const openTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const clearOpenTimer = useCallback(() => {
      if (openTimeoutRef.current !== null) {
        clearTimeout(openTimeoutRef.current);
        openTimeoutRef.current = null;
      }
    }, []);

    const clearCloseTimer = useCallback(() => {
      if (closeTimeoutRef.current !== null) {
        clearTimeout(closeTimeoutRef.current);
        closeTimeoutRef.current = null;
      }
    }, []);

    const clearTimers = useCallback(() => {
      clearOpenTimer();
      clearCloseTimer();
    }, [clearOpenTimer, clearCloseTimer]);

    // Limpieza garantizada al desmontar
    useEffect(() => {
      return () => {
        clearTimers();
      };
    }, [clearTimers]);

    // Si disabled pasa a true, cerrar y cancelar timers inmediatamente
    useEffect(() => {
      if (disabled) {
        clearTimers();
        setIsVisible(false);
      }
    }, [disabled, clearTimers]);

    const showTooltip = isVisible && !disabled && Boolean(content);

    // WCAG 1.4.13: Permitir descartar el tooltip con Escape mientras está visible
    useEffect(() => {
      if (!showTooltip) return;
      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          clearTimers();
          setIsVisible(false);
        }
      };
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }, [showTooltip, clearTimers]);

    const scheduleOpen = useCallback(() => {
      if (disabled) return;
      clearCloseTimer();
      clearOpenTimer();
      if (delay <= 0) {
        setIsVisible(true);
        return;
      }
      openTimeoutRef.current = setTimeout(() => {
        openTimeoutRef.current = null;
        setIsVisible(true);
      }, delay);
    }, [disabled, delay, clearCloseTimer, clearOpenTimer]);

    const scheduleClose = useCallback(() => {
      clearOpenTimer();
      clearCloseTimer();
      closeTimeoutRef.current = setTimeout(() => {
        closeTimeoutRef.current = null;
        setIsVisible(false);
      }, HOVER_CLOSE_GRACE_MS);
    }, [clearOpenTimer, clearCloseTimer]);

    const handleWrapperMouseEnter = (event: React.MouseEvent<HTMLDivElement>) => {
      scheduleOpen();
      onMouseEnter?.(event);
    };

    const handleWrapperMouseLeave = (event: React.MouseEvent<HTMLDivElement>) => {
      scheduleClose();
      onMouseLeave?.(event);
    };

    const handleWrapperFocus = (event: React.FocusEvent<HTMLDivElement>) => {
      scheduleOpen();
      onFocus?.(event);
    };

    const handleWrapperBlur = (event: React.FocusEvent<HTMLDivElement>) => {
      const nextTarget = event.relatedTarget as Node | null;
      if (!nextTarget || !event.currentTarget.contains(nextTarget)) {
        clearTimers();
        setIsVisible(false);
      }
      onBlur?.(event);
    };

    const handleTooltipMouseEnter = () => {
      if (disabled) return;
      clearCloseTimer();
    };

    const handleTooltipMouseLeave = () => {
      scheduleClose();
    };

    const describedBy =
      [ariaDescribedBy, showTooltip ? tooltipId : undefined].filter(Boolean).join(' ') || undefined;

    const initialMotion = shouldReduceMotion ? { opacity: 0 } : MOTION_VARIANTS[position].initial;
    const animateMotion = shouldReduceMotion ? { opacity: 1 } : MOTION_VARIANTS[position].animate;

    return (
      <div
        ref={ref}
        aria-describedby={describedBy}
        className={cn('relative inline-flex items-center', wrapperClassName)}
        onMouseEnter={handleWrapperMouseEnter}
        onMouseLeave={handleWrapperMouseLeave}
        onFocus={handleWrapperFocus}
        onBlur={handleWrapperBlur}
        {...props}
      >
        {children}

        <AnimatePresence>
          {showTooltip && (
            <motion.div
              id={tooltipId}
              role="tooltip"
              onMouseEnter={handleTooltipMouseEnter}
              onMouseLeave={handleTooltipMouseLeave}
              initial={initialMotion}
              animate={animateMotion}
              exit={initialMotion}
              transition={{ duration: shouldReduceMotion ? 0.08 : 0.15, ease: 'easeOut' }}
              className={cn(
                'absolute z-50 whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-medium',
                'bg-surface-elevated text-foreground border border-border shadow-lg backdrop-blur-md',
                POSITION_CLASSES[position],
                className
              )}
            >
              {content}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

Tooltip.displayName = 'Tooltip';
