/* Developed by FireSeed - Fueling Innovation */
import React, { useId } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { useRadioGroup } from './RadioContext';

export interface RadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'value'> {
  value: string;
  label?: React.ReactNode;
  description?: string;
  disabled?: boolean;
  className?: string;
  id?: string;
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  (
    {
      value,
      label,
      description,
      disabled: propDisabled,
      className,
      id,
      name: propName,
      checked: propChecked,
      onChange: propOnChange,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const group = useRadioGroup();
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const descriptionId = `${inputId}-description`;
    const shouldReduceMotion = useReducedMotion();

    const resolvedName = propName ?? group?.name;
    const isChecked = propChecked !== undefined ? propChecked : group ? group.value === value : false;
    const isDisabled = Boolean(propDisabled || group?.disabled);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (isDisabled) return;
      group?.onChange?.(value);
      propOnChange?.(event);
    };

    const describedBy =
      [ariaDescribedBy, description ? descriptionId : undefined].filter(Boolean).join(' ') ||
      undefined;

    return (
      <label
        htmlFor={inputId}
        className={cn(
          'relative inline-flex items-start gap-3 cursor-pointer group',
          isDisabled && 'opacity-50 cursor-not-allowed',
          className
        )}
      >
        <input
          ref={ref}
          id={inputId}
          type="radio"
          name={resolvedName}
          value={value}
          checked={isChecked}
          disabled={isDisabled}
          onChange={handleChange}
          aria-describedby={describedBy}
          className="peer sr-only"
          {...props}
        />

        {/* Círculo Exterior */}
        <span
          aria-hidden="true"
          className={cn(
            'relative shrink-0 mt-0.5 w-5 h-5 rounded-full flex items-center justify-center border select-none transition-all duration-200 motion-reduce:transition-none',
            'peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background',
            isChecked
              ? 'border-accent bg-accent shadow-sm'
              : 'border-border bg-surface-sunken group-hover:border-border-hover',
            isDisabled && 'group-hover:border-border'
          )}
        >
          {/* Punto Interior Animado */}
          <AnimatePresence initial={false}>
            {isChecked && (
              <motion.span
                key="dot"
                initial={shouldReduceMotion ? { opacity: 0 } : { scale: 0, opacity: 0 }}
                animate={shouldReduceMotion ? { opacity: 1 } : { scale: 1, opacity: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { scale: 0, opacity: 0 }}
                transition={
                  shouldReduceMotion
                    ? { duration: 0.08 }
                    : { type: 'spring', stiffness: 500, damping: 30 }
                }
                className="w-2 h-2 rounded-full bg-accent-foreground"
              />
            )}
          </AnimatePresence>
        </span>

        {/* Textos */}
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
    );
  }
);

Radio.displayName = 'Radio';
