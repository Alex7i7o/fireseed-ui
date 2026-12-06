/* Developed by FireSeed - Fueling Innovation */
import React, { useId } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { useFireSeedMotion } from '../Provider';

export interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
}

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      className,
      containerClassName,
      id,
      disabled,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;
    const m = useFireSeedMotion();

    const describedBy =
      [ariaDescribedBy, error ? errorId : helperText ? helperId : undefined]
        .filter(Boolean)
        .join(' ') || undefined;

    return (
      <div className={cn('w-full space-y-1.5', containerClassName)}>
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <div
              aria-hidden="true"
              className="absolute left-3.5 flex items-center pointer-events-none text-muted-foreground"
            >
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            aria-invalid={ariaInvalid ?? (error ? true : undefined)}
            aria-describedby={describedBy}
            className={cn(
              'w-full min-h-[44px] h-11 rounded-xl border bg-surface-sunken px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors motion-reduce:transition-none outline-none focus-visible:outline-none focus-visible:ring-2 disabled:opacity-50 disabled:cursor-not-allowed',
              error
                ? 'border-destructive focus-visible:border-destructive focus-visible:ring-destructive/30'
                : 'border-border hover:border-border-hover focus-visible:border-ring focus-visible:ring-ring/30',
              leftIcon && 'pl-10',
              rightIcon && 'pr-10',
              className
            )}
            {...props}
          />

          {rightIcon && (
            <div className="absolute right-3.5 flex items-center text-muted-foreground">
              {rightIcon}
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          {error ? (
            <motion.p
              key="error"
              id={errorId}
              role="alert"
              initial={m.reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
              animate={m.reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={m.reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
              transition={m.snappy}
              className="text-xs font-medium text-destructive mt-1"
            >
              {error}
            </motion.p>
          ) : helperText ? (
            <p key="helper" id={helperId} className="text-xs text-muted-foreground mt-1">
              {helperText}
            </p>
          ) : null}
        </AnimatePresence>
      </div>
    );
  }
);

InputField.displayName = 'InputField';
