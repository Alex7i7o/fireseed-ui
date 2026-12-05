/* Developed by FireSeed - Fueling Innovation */
import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';

export type CheckboxSize = 'sm' | 'md' | 'lg';

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange' | 'type'> {
  checked?: boolean;
  defaultChecked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  label?: React.ReactNode;
  description?: string;
  error?: string;
  disabled?: boolean;
  size?: CheckboxSize;
  className?: string;
  enableHaptics?: boolean;
  id?: string;
}

const BOX_SIZES: Record<CheckboxSize, string> = {
  sm: 'w-4 h-4 rounded-md',
  md: 'w-5 h-5 rounded-lg',
  lg: 'w-6 h-6 rounded-lg'
};

const ICON_SIZES: Record<CheckboxSize, number> = {
  sm: 12,
  md: 14,
  lg: 16
};

const ERROR_PADDING: Record<CheckboxSize, string> = {
  sm: 'pl-7',
  md: 'pl-8',
  lg: 'pl-9'
};

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      checked: controlledChecked,
      defaultChecked = false,
      indeterminate = false,
      onChange,
      label,
      description,
      error,
      disabled = false,
      size = 'md',
      className,
      enableHaptics = true,
      id,
      'aria-invalid': ariaInvalid,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;
    const errorId = `${inputId}-error`;

    const shouldReduceMotion = useReducedMotion();
    const internalRef = useRef<HTMLInputElement | null>(null);
    const [internalChecked, setInternalChecked] = useState(defaultChecked);

    const isControlled = controlledChecked !== undefined;
    const isChecked = isControlled ? controlledChecked : internalChecked;

    const setMergedRef = useCallback(
      (element: HTMLInputElement | null) => {
        internalRef.current = element;
        if (typeof ref === 'function') {
          ref(element);
        } else if (ref) {
          ref.current = element;
        }
      },
      [ref]
    );

    useEffect(() => {
      if (internalRef.current) {
        internalRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      if (enableHaptics) haptics.light();
      const next = event.target.checked;
      if (!isControlled) {
        setInternalChecked(next);
      }
      onChange?.(next);
    };

    const describedBy =
      [ariaDescribedBy, description ? descriptionId : undefined, error ? errorId : undefined]
        .filter(Boolean)
        .join(' ') || undefined;

    const isVisualActive = isChecked || indeterminate;

    return (
      <div className={cn('inline-flex flex-col', className)}>
        <label
          htmlFor={inputId}
          className={cn(
            'relative inline-flex items-start gap-3 cursor-pointer group',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        >
          <input
            ref={setMergedRef}
            id={inputId}
            type="checkbox"
            checked={isChecked}
            disabled={disabled}
            onChange={handleChange}
            aria-checked={indeterminate ? 'mixed' : undefined}
            aria-invalid={ariaInvalid ?? (error ? true : undefined)}
            aria-describedby={describedBy}
            className="peer sr-only"
            {...props}
          />

          {/* Caja visual del Checkbox */}
          <span
            aria-hidden="true"
            className={cn(
              'relative shrink-0 mt-0.5 flex items-center justify-center border select-none transition-all duration-200 motion-reduce:transition-none',
              'peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background',
              BOX_SIZES[size],
              isVisualActive
                ? 'bg-accent border-accent text-accent-foreground shadow-sm'
                : 'bg-surface-sunken border-border text-transparent group-hover:border-border-hover',
              error && !isVisualActive && 'border-destructive',
              disabled && 'group-hover:border-border'
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              {indeterminate ? (
                <motion.span
                  key="indeterminate"
                  initial={shouldReduceMotion ? { opacity: 0 } : { scale: 0, opacity: 0 }}
                  animate={shouldReduceMotion ? { opacity: 1 } : { scale: 1, opacity: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { scale: 0, opacity: 0 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.08 }
                      : { type: 'spring', stiffness: 500, damping: 30 }
                  }
                  className="flex items-center justify-center"
                >
                  <Minus size={ICON_SIZES[size]} strokeWidth={3} />
                </motion.span>
              ) : isChecked ? (
                <motion.span
                  key="checked"
                  initial={
                    shouldReduceMotion ? { opacity: 0 } : { scale: 0, rotate: -15, opacity: 0 }
                  }
                  animate={
                    shouldReduceMotion ? { opacity: 1 } : { scale: 1, rotate: 0, opacity: 1 }
                  }
                  exit={shouldReduceMotion ? { opacity: 0 } : { scale: 0, opacity: 0 }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.08 }
                      : { type: 'spring', stiffness: 500, damping: 25 }
                  }
                  className="flex items-center justify-center"
                >
                  <Check size={ICON_SIZES[size]} strokeWidth={3} />
                </motion.span>
              ) : null}
            </AnimatePresence>
          </span>

          {/* Textos: Label y Descripción */}
          {(label || description) && (
            <span className="flex flex-col text-left">
              {label && (
                <span className="text-xs sm:text-sm font-medium text-foreground transition-colors motion-reduce:transition-none">
                  {label}
                </span>
              )}
              {description && (
                <span
                  id={descriptionId}
                  className="text-[11px] sm:text-xs text-muted-foreground leading-normal mt-0.5"
                >
                  {description}
                </span>
              )}
            </span>
          )}
        </label>

        {error && (
          <span
            id={errorId}
            role="alert"
            className={cn('text-[11px] font-mono text-destructive mt-1', ERROR_PADDING[size])}
          >
            {error}
          </span>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';
