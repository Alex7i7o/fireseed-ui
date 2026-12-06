/* Developed by FireSeed - Fueling Innovation */
import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { useFireSeedMotion } from '../Provider';

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  autoResize?: boolean;
  showCount?: boolean;
  maxLength?: number;
}

function getTextLength(
  val: TextareaProps['value'] | TextareaProps['defaultValue']
): number {
  if (typeof val === 'string') return val.length;
  if (typeof val === 'number') return String(val).length;
  if (Array.isArray(val)) return val.join(',').length;
  return 0;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      hint,
      autoResize = false,
      showCount = false,
      maxLength,
      className,
      value,
      defaultValue,
      onChange,
      id,
      rows = 3,
      disabled,
      'aria-invalid': ariaInvalid,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const errorId = `${textareaId}-error`;
    const hintId = `${textareaId}-hint`;
    const m = useFireSeedMotion();

    const internalRef = useRef<HTMLTextAreaElement | null>(null);
    const [internalLength, setInternalLength] = useState<number>(() =>
      getTextLength(value !== undefined ? value : defaultValue)
    );

    const setMergedRef = useCallback(
      (element: HTMLTextAreaElement | null) => {
        internalRef.current = element;
        if (typeof ref === 'function') {
          ref(element);
        } else if (ref) {
          ref.current = element;
        }
      },
      [ref]
    );

    const adjustHeight = useCallback(() => {
      if (autoResize && internalRef.current) {
        internalRef.current.style.height = 'auto';
        internalRef.current.style.height = `${internalRef.current.scrollHeight}px`;
      }
    }, [autoResize]);

    // Auto-resize dinámico al montar o cuando cambia value
    useEffect(() => {
      adjustHeight();
    }, [value, adjustHeight]);

    const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      setInternalLength(event.target.value.length);
      adjustHeight();
      onChange?.(event);
    };

    const currentLength = value !== undefined ? getTextLength(value) : internalLength;
    const hasStaticFooter = Boolean(hint || (showCount && maxLength !== undefined));

    const describedBy =
      [ariaDescribedBy, error ? errorId : hint ? hintId : undefined].filter(Boolean).join(' ') ||
      undefined;

    return (
      <div className="flex flex-col gap-1.5 w-full text-left">
        {label && (
          <label
            htmlFor={textareaId}
            className="text-xs font-semibold uppercase tracking-wider text-muted-foreground select-none"
          >
            {label}
          </label>
        )}

        <div className="relative w-full">
          <textarea
            id={textareaId}
            ref={setMergedRef}
            rows={rows}
            maxLength={maxLength}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            disabled={disabled}
            aria-invalid={ariaInvalid ?? (error ? true : undefined)}
            aria-describedby={describedBy}
            className={cn(
              'w-full px-4 py-3 rounded-xl text-sm font-sans transition-all duration-200 motion-reduce:transition-none outline-none',
              autoResize ? 'resize-none overflow-hidden' : 'resize-y',
              'bg-surface-sunken text-foreground placeholder:text-muted-foreground/60 border border-border hover:border-border-hover',
              'focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30',
              disabled && 'opacity-60 cursor-not-allowed hover:border-border',
              error &&
                'border-destructive hover:border-destructive focus-visible:border-destructive focus-visible:ring-destructive/30',
              className
            )}
            {...props}
          />
        </div>

        {/* Footer con Error / Hint y Contador */}
        {hasStaticFooter ? (
          <div className="flex items-center justify-between gap-2 text-[11px] font-mono mt-0.5 px-1">
            <div>
              <AnimatePresence mode="wait">
                {error ? (
                  <motion.span
                    key="error"
                    id={errorId}
                    role="alert"
                    initial={m.reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    animate={m.reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={m.reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={m.snappy}
                    className="inline-block text-destructive font-medium"
                  >
                    {error}
                  </motion.span>
                ) : hint ? (
                  <span key="hint" id={hintId} className="text-muted-foreground">
                    {hint}
                  </span>
                ) : null}
              </AnimatePresence>
            </div>

            {showCount && maxLength !== undefined && (
              <span
                className={cn(
                  'text-muted-foreground ml-auto shrink-0',
                  currentLength >= maxLength && 'text-destructive font-bold'
                )}
              >
                {currentLength} / {maxLength}
              </span>
            )}
          </div>
        ) : (
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                key="error-footer"
                initial={m.reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                animate={m.reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={m.reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={m.snappy}
                className="flex items-center justify-between gap-2 text-[11px] font-mono mt-0.5 px-1"
              >
                <span id={errorId} role="alert" className="text-destructive font-medium">
                  {error}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
