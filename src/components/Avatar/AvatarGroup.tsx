/* Developed by FireSeed - Fueling Innovation */
import React, { useMemo } from 'react';
import { cn } from '../../utils/cn';
import {
  AvatarGroupContext,
  type AvatarGroupContextValue,
  type AvatarShape,
  type AvatarSize
} from './AvatarContext';

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  max?: number;
  size?: AvatarSize;
  shape?: AvatarShape;
}

const SIZE_CLASSES: Record<AvatarSize, { box: string; text: string }> = {
  xs: { box: 'w-6 h-6', text: 'text-[9px]' },
  sm: { box: 'w-8 h-8', text: 'text-[11px]' },
  md: { box: 'w-10 h-10', text: 'text-xs' },
  lg: { box: 'w-12 h-12', text: 'text-sm' },
  xl: { box: 'w-16 h-16', text: 'text-base' }
};

export const AvatarGroup = React.forwardRef<HTMLDivElement, AvatarGroupProps>(
  (
    {
      children,
      max,
      size = 'md',
      shape = 'circle',
      className,
      'aria-label': ariaLabel = 'Grupo de avatares',
      ...props
    },
    ref
  ) => {
    const childrenArray = React.Children.toArray(children);
    const total = childrenArray.length;
    const showCount = max !== undefined && total > max;
    const visibleChildren = showCount ? childrenArray.slice(0, max) : childrenArray;
    const remaining = max !== undefined ? total - max : 0;

    const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-2xl';

    const contextValue = useMemo<AvatarGroupContextValue>(
      () => ({ size, shape }),
      [size, shape]
    );

    return (
      <AvatarGroupContext.Provider value={contextValue}>
        <div
          ref={ref}
          role="group"
          aria-label={ariaLabel}
          className={cn('inline-flex items-center -space-x-2.5 overflow-visible', className)}
          {...props}
        >
          {visibleChildren.map((child, idx) => (
            <div
              key={React.isValidElement(child) && child.key !== null ? child.key : idx}
              className={cn(
                'relative ring-2 ring-background transition-transform motion-reduce:transition-none hover:z-20 hover:scale-105 motion-reduce:hover:scale-100',
                shapeClass
              )}
            >
              {child}
            </div>
          ))}

          {showCount && remaining > 0 && (
            <div
              aria-label={`${remaining} más`}
              className={cn(
                'relative z-10 flex items-center justify-center font-mono font-bold select-none',
                'bg-card text-foreground border border-border ring-2 ring-background shadow-md',
                shapeClass,
                SIZE_CLASSES[size].box,
                SIZE_CLASSES[size].text
              )}
            >
              +{remaining}
            </div>
          )}
        </div>
      </AvatarGroupContext.Provider>
    );
  }
);

AvatarGroup.displayName = 'AvatarGroup';
