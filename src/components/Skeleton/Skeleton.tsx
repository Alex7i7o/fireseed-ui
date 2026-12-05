/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { cn } from '../../utils/cn';

export type SkeletonVariant = 'text' | 'circular' | 'rounded' | 'card';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: SkeletonVariant;
  width?: string | number;
  height?: string | number;
}

const SKELETON_VARIANTS: Record<SkeletonVariant, string> = {
  text: 'h-4 w-full rounded',
  circular: 'rounded-full aspect-square',
  rounded: 'rounded-xl',
  card: 'rounded-2xl h-48 w-full'
};

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = 'rounded', width, height, style, ...props }, ref) => {
    const customStyle: React.CSSProperties = {
      ...style,
      ...(width !== undefined ? { width } : {}),
      ...(height !== undefined ? { height } : {})
    };

    return (
      <div
        ref={ref}
        aria-hidden="true"
        style={customStyle}
        className={cn(
          'relative overflow-hidden bg-muted/20 animate-pulse motion-reduce:animate-none',
          SKELETON_VARIANTS[variant],
          className
        )}
        {...props}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] motion-reduce:animate-none bg-gradient-to-r from-transparent via-foreground/10 to-transparent"
        />
      </div>
    );
  }
);

Skeleton.displayName = 'Skeleton';
