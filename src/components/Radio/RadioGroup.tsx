/* Developed by FireSeed - Fueling Innovation */
import React, { useCallback, useId, useMemo, useState } from 'react';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';
import { RadioGroupContext, type RadioGroupContextType } from './RadioContext';

export interface RadioGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  name?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (val: string) => void;
  orientation?: 'vertical' | 'horizontal';
  disabled?: boolean;
  enableHaptics?: boolean;
  children: React.ReactNode;
  className?: string;
  label?: React.ReactNode;
  error?: string;
}

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  (
    {
      name: propName,
      value: controlledValue,
      defaultValue,
      onChange,
      orientation = 'vertical',
      disabled = false,
      enableHaptics = true,
      children,
      className,
      label,
      error,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const name = propName ?? `radio-group-${generatedId}`;
    const labelId = `${generatedId}-label`;
    const errorId = `${generatedId}-error`;

    const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
    const isControlled = controlledValue !== undefined;
    const value = isControlled ? controlledValue : internalValue;

    const handleChange = useCallback(
      (val: string) => {
        if (disabled) return;
        if (enableHaptics) haptics.light();
        if (!isControlled) {
          setInternalValue(val);
        }
        onChange?.(val);
      },
      [disabled, enableHaptics, isControlled, onChange]
    );

    const contextValue = useMemo<RadioGroupContextType>(
      () => ({
        name,
        value,
        onChange: handleChange,
        disabled,
        enableHaptics
      }),
      [name, value, handleChange, disabled, enableHaptics]
    );

    const describedBy =
      [ariaDescribedBy, error ? errorId : undefined].filter(Boolean).join(' ') || undefined;

    return (
      <RadioGroupContext.Provider value={contextValue}>
        <div
          ref={ref}
          role="radiogroup"
          aria-orientation={orientation}
          aria-labelledby={ariaLabelledBy ?? (label ? labelId : undefined)}
          aria-describedby={describedBy}
          aria-invalid={ariaInvalid ?? (error ? true : undefined)}
          aria-disabled={disabled || undefined}
          className={cn('flex flex-col gap-2', className)}
          {...props}
        >
          {label && (
            <span
              id={labelId}
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1"
            >
              {label}
            </span>
          )}
          <div
            className={cn(
              'flex gap-3',
              orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap'
            )}
          >
            {children}
          </div>
          {error && (
            <span id={errorId} role="alert" className="text-[11px] font-mono text-destructive mt-1">
              {error}
            </span>
          )}
        </div>
      </RadioGroupContext.Provider>
    );
  }
);

RadioGroup.displayName = 'RadioGroup';
