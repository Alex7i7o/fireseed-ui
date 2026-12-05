/* Developed by FireSeed - Fueling Innovation */
import React, { useState, useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';

export interface SwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  className?: string;
  name?: string;
  value?: string;
  enableHaptics?: boolean;
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      checked,
      defaultChecked = false,
      onChange,
      label,
      description,
      disabled = false,
      className,
      name,
      value = 'on',
      id,
      enableHaptics = true,
      onClick,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const prefersReducedMotion = useReducedMotion();

    const generatedId = useId();
    const switchId = id ?? generatedId;
    const labelId = `${switchId}-label`;
    const descriptionId = `${switchId}-description`;

    const isControlled = checked !== undefined;
    const isChecked = isControlled ? checked : internalChecked;

    const toggle = () => {
      if (disabled) return;
      if (enableHaptics) {
        haptics.light();
      }
      const nextValue = !isChecked;
      if (!isControlled) {
        setInternalChecked(nextValue);
      }
      onChange?.(nextValue);
    };

    const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      toggle();
      onClick?.(e);
    };

    return (
      <div
        className={cn(
          'flex items-center justify-between gap-4 select-none',
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
          className
        )}
        onClick={toggle}
      >
        {(label || description) && (
          <div className="flex-1 pr-2">
            {label && (
              <p id={labelId} className="text-sm font-semibold text-foreground">
                {label}
              </p>
            )}
            {description && (
              <p id={descriptionId} className="text-xs text-muted-foreground">
                {description}
              </p>
            )}
          </div>
        )}

        {name && (
          <input
            type="checkbox"
            className="sr-only"
            name={name}
            value={value}
            checked={isChecked}
            readOnly
            disabled={disabled}
            tabIndex={-1}
            aria-hidden="true"
          />
        )}

        <button
          ref={ref}
          id={switchId}
          type="button"
          role="switch"
          aria-checked={isChecked}
          aria-disabled={disabled || undefined}
          aria-labelledby={ariaLabelledBy ?? (label ? labelId : undefined)}
          aria-describedby={ariaDescribedBy ?? (description ? descriptionId : undefined)}
          disabled={disabled}
          onClick={handleButtonClick}
          className={cn(
            'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border px-[3px] transition-colors duration-200 ease-in-out motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
            disabled ? 'cursor-not-allowed' : 'cursor-pointer',
            isChecked ? 'bg-accent border-accent' : 'bg-muted/30 border-border'
          )}
          {...props}
        >
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{ x: isChecked ? 20 : 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 500, damping: 30 }
            }
            className={cn(
              'pointer-events-none inline-block h-5 w-5 rounded-full shadow-soft ring-0 transition-colors motion-reduce:transition-none',
              isChecked ? 'bg-accent-foreground' : 'bg-foreground'
            )}
          />
        </button>
      </div>
    );
  }
);

Switch.displayName = 'Switch';
