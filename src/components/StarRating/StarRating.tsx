/* Developed by FireSeed - Fueling Innovation */
import React, { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Star } from 'lucide-react';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';

export type StarRatingSize = 'sm' | 'md' | 'lg';

export interface StarRatingProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange'> {
  value: number;
  max?: number;
  onChange?: (rating: number) => void;
  readOnly?: boolean;
  disabled?: boolean;
  size?: StarRatingSize;
  enableHaptics?: boolean;
  getStarLabel?: (star: number, max: number) => string;
}

const STAR_SIZES: Record<StarRatingSize, string> = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8'
};

const BUTTON_HIT_AREAS: Record<StarRatingSize, string> = {
  sm: 'min-w-[36px] min-h-[36px] p-1.5',
  md: 'min-w-[40px] min-h-[40px] p-1.5',
  lg: 'min-w-[44px] min-h-[44px] p-1.5'
};

function defaultGetStarLabel(star: number, max: number): string {
  return `Calificar con ${star} ${star === 1 ? 'estrella' : 'estrellas'} de ${max}`;
}

export function StarRating({
  value,
  max = 5,
  onChange,
  readOnly = false,
  disabled = false,
  size = 'md',
  className,
  enableHaptics = true,
  getStarLabel = defaultGetStarLabel,
  'aria-label': ariaLabel,
  ...props
}: StarRatingProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hoverValue, setHoverValue] = useState<number | null>(null);
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const isInteractive = !readOnly && !disabled && Boolean(onChange);
  const canAnimate = isInteractive && !prefersReducedMotion;
  const roundedValue = Math.round(value);
  const activeTabIndexStar = roundedValue >= 1 && roundedValue <= max ? roundedValue : 1;

  const handleSelect = (rating: number) => {
    if (!isInteractive || !onChange) return;
    if (enableHaptics) {
      haptics.light();
    }
    onChange(rating);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, starNumber: number) => {
    if (!isInteractive) return;

    let targetStar: number | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      targetStar = Math.min(max, starNumber + 1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      targetStar = Math.max(1, starNumber - 1);
    } else if (e.key === 'Home') {
      targetStar = 1;
    } else if (e.key === 'End') {
      targetStar = max;
    }

    if (targetStar !== null) {
      e.preventDefault();
      handleSelect(targetStar);
      buttonRefs.current[targetStar - 1]?.focus();
    }
  };

  if (readOnly) {
    const readOnlyLabel =
      ariaLabel ?? `Calificación: ${value} de ${max} ${max === 1 ? 'estrella' : 'estrellas'}`;

    return (
      <div
        role="img"
        aria-label={readOnlyLabel}
        className={cn('inline-flex items-center gap-1.5 select-none', className)}
        {...props}
      >
        {Array.from({ length: max }, (_, index) => {
          const starNumber = index + 1;
          const isFilled = starNumber <= value;
          return (
            <Star
              key={starNumber}
              aria-hidden="true"
              className={cn(
                STAR_SIZES[size],
                isFilled ? 'text-accent fill-accent' : 'text-muted/35'
              )}
            />
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel ?? 'Calificación por estrellas'}
      aria-disabled={disabled || undefined}
      className={cn(
        'inline-flex items-center gap-0.5 select-none',
        disabled && 'opacity-50',
        className
      )}
      onMouseLeave={() => isInteractive && setHoverValue(null)}
      {...props}
    >
      {Array.from({ length: max }, (_, index) => {
        const starNumber = index + 1;
        const isFilled = starNumber <= (hoverValue ?? value);
        const isChecked = starNumber === roundedValue;

        return (
          <motion.button
            key={starNumber}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isChecked}
            aria-label={getStarLabel(starNumber, max)}
            disabled={disabled}
            tabIndex={disabled ? -1 : starNumber === activeTabIndexStar ? 0 : -1}
            whileHover={canAnimate ? { scale: 1.15 } : undefined}
            whileTap={canAnimate ? { scale: 0.9 } : undefined}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.15 }}
            onClick={() => handleSelect(starNumber)}
            onKeyDown={(e) => handleKeyDown(e, starNumber)}
            onMouseEnter={() => isInteractive && setHoverValue(starNumber)}
            className={cn(
              'inline-flex items-center justify-center rounded-md transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              BUTTON_HIT_AREAS[size],
              isInteractive ? 'cursor-pointer' : 'cursor-default',
              disabled && 'cursor-not-allowed'
            )}
          >
            <Star
              aria-hidden="true"
              className={cn(
                STAR_SIZES[size],
                'transition-colors motion-reduce:transition-none',
                isFilled
                  ? 'text-accent fill-accent'
                  : cn('text-muted/35', isInteractive && 'hover:text-accent/60')
              )}
            />
          </motion.button>
        );
      })}
    </div>
  );
}
