/* Developed by FireSeed - Fueling Innovation */
import React, { useEffect, useId, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';
import { useFireSeedMotion } from '../Provider';

export interface SliderProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    'type' | 'value' | 'defaultValue' | 'onChange' | 'min' | 'max' | 'step'
  > {
  value?: number;
  defaultValue?: number;
  onChange?: (val: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  showValue?: boolean;
  formatValue?: (val: number) => string;
  disabled?: boolean;
  enableHaptics?: boolean;
  className?: string;
}

function clampValue(val: number, min: number, max: number): number {
  if (max <= min) return min;
  return Math.min(max, Math.max(min, val));
}

export const Slider = React.forwardRef<HTMLInputElement, SliderProps>(
  (
    {
      value: controlledValue,
      defaultValue,
      onChange,
      min = 0,
      max = 100,
      step = 1,
      label,
      showValue = true,
      formatValue = (v) => `${v}`,
      disabled = false,
      enableHaptics = true,
      className,
      id,
      'aria-valuetext': ariaValueText,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const sliderId = id ?? generatedId;
    const m = useFireSeedMotion();

    const [internalValue, setInternalValue] = useState<number>(() =>
      clampValue(defaultValue ?? min, min, max)
    );
    const [isHovered, setIsHovered] = useState(false);
    const [isPressed, setIsPressed] = useState(false);

    useEffect(() => {
      if (!isPressed) return;
      const handleRelease = () => setIsPressed(false);
      window.addEventListener('pointerup', handleRelease);
      window.addEventListener('pointercancel', handleRelease);
      return () => {
        window.removeEventListener('pointerup', handleRelease);
        window.removeEventListener('pointercancel', handleRelease);
      };
    }, [isPressed]);
    const isControlled = controlledValue !== undefined;
    const currentValue = isControlled ? controlledValue : internalValue;

    const lastHapticValue = useRef(currentValue);

    const percentage =
      max <= min
        ? 0
        : Math.min(100, Math.max(0, ((currentValue - min) / (max - min)) * 100));

    // Compensación de radio del thumb (w-5 = 20px -> radio = 10px) para evitar desbordes en 0% y 100%
    const thumbOffsetPx = 10 - percentage * 0.2;
    const thumbPosition = `calc(${percentage}% + ${thumbOffsetPx}px)`;
    const activeTrackWidth =
      percentage <= 0 ? '0%' : percentage >= 100 ? '100%' : thumbPosition;

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      const nextVal = Number(event.target.value);
      if (enableHaptics && Math.abs(nextVal - lastHapticValue.current) >= step * 2) {
        haptics.light();
        lastHapticValue.current = nextVal;
      }
      if (!isControlled) {
        setInternalValue(nextVal);
      }
      onChange?.(nextVal);
    };

    const formattedValue = formatValue(currentValue);

    return (
      <div
        className={cn(
          'flex flex-col gap-2 w-full select-none',
          disabled && 'opacity-50',
          className
        )}
      >
        {(label || showValue) && (
          <div className="flex items-center justify-between text-xs font-semibold">
            {label && (
              <label
                htmlFor={sliderId}
                className={cn(
                  'uppercase tracking-wider text-muted-foreground font-medium',
                  disabled ? 'cursor-not-allowed' : 'cursor-pointer'
                )}
              >
                {label}
              </label>
            )}
            {showValue && (
              <span className="font-mono text-accent font-bold bg-card px-2.5 py-0.5 rounded-lg border border-border shadow-sm ml-auto">
                {formattedValue}
              </span>
            )}
          </div>
        )}

        <div
          className="relative flex items-center w-full h-8 group"
          onPointerEnter={() => !disabled && setIsHovered(true)}
          onPointerLeave={() => setIsHovered(false)}
          onPointerDown={() => !disabled && setIsPressed(true)}
          onPointerUp={() => setIsPressed(false)}
        >
          {/* Barra de Fondo */}
          <div className="relative w-full h-2 rounded-full bg-surface-sunken border border-border overflow-hidden">
            {/* Barra Activa Iluminada */}
            <div
              className="h-full bg-gradient-to-r from-accent/40 via-accent/80 to-accent rounded-full"
              style={{ width: activeTrackWidth }}
            />
          </div>

          {/* Input Range Nativo Transparente */}
          <input
            ref={ref}
            id={sliderId}
            type="range"
            min={min}
            max={max}
            step={step}
            value={currentValue}
            disabled={disabled}
            onChange={handleChange}
            aria-valuetext={ariaValueText ?? formattedValue}
            className={cn(
              'peer absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20',
              disabled && 'cursor-not-allowed'
            )}
            {...props}
          />

          {/* Thumb Visual Estilizado (sin desborde en 0% / 100%, 1:1 en drag y spring en escala) */}
          <motion.div
            aria-hidden="true"
            animate={{
              scale: disabled || m.reduced ? 1 : isPressed ? 1.1 : isHovered ? 1.2 : 1
            }}
            transition={m.tactile}
            className={cn(
              'absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full pointer-events-none z-10',
              'bg-accent border-2 border-background shadow-[0_0_12px_var(--color-accent-glow)]',
              'peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background'
            )}
            style={{ left: thumbPosition }}
          />
        </div>
      </div>
    );
  }
);

Slider.displayName = 'Slider';
