/* Developed by FireSeed - Fueling Innovation */
import React, { useState, useRef, useEffect, useLayoutEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';
import { useFireSeedMotion } from '../Provider';
import { Button, type ButtonProps } from '../Button';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export type FeedbackButtonStatus = 'idle' | 'loading' | 'success';

export interface FeedbackButtonProps extends Omit<ButtonProps, 'onClick' | 'isLoading' | 'children'> {
  children?: React.ReactNode;
  initialText?: React.ReactNode;
  loadingText?: React.ReactNode;
  successText?: React.ReactNode;
  successIcon?: React.ReactNode;
  status?: FeedbackButtonStatus;
  successDurationMs?: number;
  preserveWidth?: boolean;
  onError?: (error: unknown) => void;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => Promise<unknown> | void;
}

export const FeedbackButton = React.forwardRef<HTMLButtonElement, FeedbackButtonProps>(
  (
    {
      children,
      initialText,
      loadingText = 'Cargando...',
      successText = 'Completado',
      successIcon,
      leftIcon,
      rightIcon,
      className,
      variant = 'solid',
      size = 'md',
      status: externalStatus,
      successDurationMs = 2000,
      preserveWidth = true,
      enableHaptics = true,
      disabled,
      onError,
      onClick,
      style,
      ...props
    },
    ref
  ) => {
    const m = useFireSeedMotion();
    const [internalStatus, setInternalStatus] = useState<FeedbackButtonStatus>('idle');
    const internalRef = useRef<HTMLButtonElement | null>(null);
    const idleWidthRef = useRef<number | undefined>(undefined);
    const successTimerRef = useRef<number | null>(null);
    const releaseWidthTimerRef = useRef<number | null>(null);
    const isMountedRef = useRef(true);

    const currentStatus: FeedbackButtonStatus =
      externalStatus !== undefined ? externalStatus : internalStatus;

    const setRefs = useCallback(
      (node: HTMLButtonElement | null) => {
        internalRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref]
    );

    // Cleanup de timers al desmontar
    useEffect(() => {
      isMountedRef.current = true;
      return () => {
        isMountedRef.current = false;
        if (successTimerRef.current !== null && typeof window !== 'undefined') {
          window.clearTimeout(successTimerRef.current);
          successTimerRef.current = null;
        }
        if (releaseWidthTimerRef.current !== null && typeof window !== 'undefined') {
          window.clearTimeout(releaseWidthTimerRef.current);
          releaseWidthTimerRef.current = null;
        }
      };
    }, []);

    // Haptics en transición a success
    useEffect(() => {
      if (currentStatus === 'success' && enableHaptics) {
        haptics.success();
      }
    }, [currentStatus, enableHaptics]);

    // Medir y preservar el ancho tanto en modo controlado como no controlado
    useIsomorphicLayoutEffect(() => {
      const el = internalRef.current;
      if (!el) return;

      const rawMinWidth = style?.minWidth;
      const userMinWidth =
        typeof rawMinWidth === 'number'
          ? `${rawMinWidth}px`
          : typeof rawMinWidth === 'string'
            ? rawMinWidth
            : '';

      if (!preserveWidth) {
        el.style.minWidth = userMinWidth;
        idleWidthRef.current = undefined;
        return;
      }

      if (releaseWidthTimerRef.current !== null) {
        window.clearTimeout(releaseWidthTimerRef.current);
        releaseWidthTimerRef.current = null;
      }

      if (currentStatus === 'idle') {
        if (el.style.minWidth && el.style.minWidth !== userMinWidth) {
          releaseWidthTimerRef.current = window.setTimeout(() => {
            releaseWidthTimerRef.current = null;
            if (!internalRef.current) return;
            internalRef.current.style.minWidth = userMinWidth;
            idleWidthRef.current = internalRef.current.offsetWidth;
          }, 300);
        } else {
          idleWidthRef.current = el.offsetWidth;
        }
      } else if (idleWidthRef.current !== undefined && idleWidthRef.current > 0) {
        el.style.minWidth = `${idleWidthRef.current}px`;
      }
    }, [preserveWidth, currentStatus, initialText, children, size, variant, style?.minWidth]);

    const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
      if (currentStatus !== 'idle' || disabled) {
        e.preventDefault();
        return;
      }

      if (preserveWidth && internalRef.current) {
        const width = internalRef.current.offsetWidth;
        idleWidthRef.current = width;
        if (width > 0) {
          internalRef.current.style.minWidth = `${width}px`;
        }
      }

      if (!onClick) return;

      if (externalStatus === undefined) {
        setInternalStatus('loading');
      }

      try {
        const result = onClick(e);
        if (result instanceof Promise) {
          await result;
        }
        if (!isMountedRef.current) return;

        if (externalStatus === undefined) {
          setInternalStatus('success');
          if (successTimerRef.current !== null) {
            window.clearTimeout(successTimerRef.current);
          }
          successTimerRef.current = window.setTimeout(() => {
            successTimerRef.current = null;
            if (isMountedRef.current) {
              setInternalStatus('idle');
            }
          }, successDurationMs);
        }
      } catch (err) {
        if (enableHaptics) {
          haptics.error();
        }
        if (isMountedRef.current && externalStatus === undefined) {
          setInternalStatus('idle');
        }
        onError?.(err);
      }
    };

    const motionVariants = m.reduced
      ? {
          initial: { opacity: 1 },
          animate: { opacity: 1 },
          exit: { opacity: 1 }
        }
      : {
          initial: { opacity: 0, y: 6, scale: 0.94 },
          animate: { opacity: 1, y: 0, scale: 1 },
          exit: { opacity: 0, y: -6, scale: 0.94 }
        };

    const idleContent = initialText !== undefined ? initialText : children;

    return (
      <Button
        ref={setRefs}
        variant={variant}
        size={size}
        enableHaptics={enableHaptics}
        isLoading={false}
        disabled={disabled || currentStatus !== 'idle'}
        aria-busy={currentStatus === 'loading' || undefined}
        onClick={handleClick}
        style={style}
        className={cn(
          'relative overflow-hidden transition-[background-color,border-color,color,min-width,width,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none',
          currentStatus !== 'idle' && 'disabled:opacity-90',
          className
        )}
        {...props}
      >
        <span aria-live="polite" className="relative inline-flex items-center justify-center">
          <AnimatePresence mode="popLayout" initial={false}>
            {currentStatus === 'idle' && (
              <motion.span
                key="idle"
                initial={motionVariants.initial}
                animate={motionVariants.animate}
                exit={motionVariants.exit}
                transition={m.snappy}
                className="inline-flex items-center justify-center gap-2"
              >
                {leftIcon && (
                  <span aria-hidden="true" className="shrink-0">
                    {leftIcon}
                  </span>
                )}
                <span>{idleContent}</span>
                {rightIcon && (
                  <span aria-hidden="true" className="shrink-0">
                    {rightIcon}
                  </span>
                )}
              </motion.span>
            )}

            {currentStatus === 'loading' && (
              <motion.span
                key="loading"
                initial={motionVariants.initial}
                animate={motionVariants.animate}
                exit={motionVariants.exit}
                transition={m.snappy}
                className="inline-flex items-center justify-center gap-2"
              >
                <Loader2
                  aria-hidden="true"
                  className="h-4 w-4 animate-spin motion-reduce:animate-none shrink-0 text-current"
                />
                {size !== 'icon' && <span>{loadingText}</span>}
              </motion.span>
            )}

            {currentStatus === 'success' && (
              <motion.span
                key="success"
                initial={motionVariants.initial}
                animate={motionVariants.animate}
                exit={motionVariants.exit}
                transition={m.snappy}
                className="inline-flex items-center justify-center gap-1.5 font-bold"
              >
                {successIcon ? (
                  <motion.span
                    aria-hidden="true"
                    initial={m.reduced ? false : { scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={m.bouncy}
                    className="inline-flex shrink-0"
                  >
                    {successIcon}
                  </motion.span>
                ) : (
                  <motion.span
                    aria-hidden="true"
                    initial={m.reduced ? false : { scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={m.bouncy}
                    className="inline-flex shrink-0"
                  >
                    <Check aria-hidden="true" className="w-4 h-4 stroke-[3] shrink-0" />
                  </motion.span>
                )}
                {size !== 'icon' && <span>{successText}</span>}
              </motion.span>
            )}
          </AnimatePresence>
        </span>
      </Button>
    );
  }
);

FeedbackButton.displayName = 'FeedbackButton';
