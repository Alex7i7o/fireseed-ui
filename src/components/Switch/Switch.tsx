/* Developed by FireSeed - Fueling Innovation */
import React, { useState, useId } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';
import { useFireSeedMotion } from '../Provider';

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
    const m = useFireSeedMotion();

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

        <motion.button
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
          whileTap={disabled || m.reduced ? undefined : { scale: 0.94 }}
          transition={m.tactile}
          className={cn(
            'relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border px-[3px] transition-colors duration-200 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
            disabled ? 'cursor-not-allowed' : 'cursor-pointer',
            isChecked ? 'bg-accent border-accent' : 'bg-muted/30 border-border'
          )}
          {...(props as Omit<HTMLMotionProps<'button'>, 'onChange'>)}
        >
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{ x: isChecked ? 20 : 0 }}
            transition={m.tactile}
            className={cn(
              'pointer-events-none inline-block h-5 w-5 rounded-full shadow-soft ring-0 transition-colors motion-reduce:transition-none',
              isChecked ? 'bg-accent-foreground' : 'bg-foreground'
            )}
          />
        </motion.button>
      </div>
    );
  }
);

Switch.displayName = 'Switch';
