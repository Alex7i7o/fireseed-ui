/* Developed by FireSeed - Fueling Innovation */
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useFireSeedMotion } from '../Provider';
import {
  useAvatarGroup,
  type AvatarShape,
  type AvatarSize,
  type AvatarStatus
} from './AvatarContext';

export type { AvatarSize, AvatarStatus, AvatarShape };

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  shape?: AvatarShape;
  status?: AvatarStatus;
  statusLabel?: string;
  fallback?: React.ReactNode;
}

const SIZE_CLASSES: Record<
  AvatarSize,
  { box: string; text: string; icon: number; status: string }
> = {
  xs: { box: 'w-6 h-6', text: 'text-[10px]', icon: 12, status: 'w-1.5 h-1.5 ring-1' },
  sm: { box: 'w-8 h-8', text: 'text-xs', icon: 14, status: 'w-2 h-2 ring-[1.5px]' },
  md: { box: 'w-10 h-10', text: 'text-sm', icon: 18, status: 'w-2.5 h-2.5 ring-2' },
  lg: { box: 'w-12 h-12', text: 'text-base', icon: 22, status: 'w-3 h-3 ring-2' },
  xl: { box: 'w-16 h-16', text: 'text-lg', icon: 28, status: 'w-4 h-4 ring-2' }
};

const STATUS_COLORS: Record<AvatarStatus, string> = {
  online: 'bg-success',
  offline: 'bg-muted',
  busy: 'bg-destructive',
  away: 'bg-warning'
};

const DEFAULT_STATUS_LABELS: Record<AvatarStatus, string> = {
  online: 'En línea',
  offline: 'Desconectado',
  busy: 'Ocupado',
  away: 'Ausente'
};

function getInitials(str?: string): string {
  if (!str) return '';
  const parts = str.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      src,
      alt,
      name,
      size: propSize,
      shape: propShape,
      status,
      statusLabel,
      fallback,
      className,
      ...props
    },
    ref
  ) => {
    const group = useAvatarGroup();
    const m = useFireSeedMotion();
    const size: AvatarSize = propSize ?? group?.size ?? 'md';
    const shape: AvatarShape = propShape ?? group?.shape ?? 'circle';

    const [hasError, setHasError] = useState(false);

    useEffect(() => {
      setHasError(false);
    }, [src]);

    const resolvedAlt = alt || name || 'Avatar';
    const showImage = Boolean(src) && !hasError;
    const initials = getInitials(name);
    const shapeClass = shape === 'circle' ? 'rounded-full' : 'rounded-2xl';

    return (
      <div
        ref={ref}
        className={cn(
          'relative inline-flex items-center justify-center shrink-0 select-none overflow-visible motion-reduce:transition-none',
          SIZE_CLASSES[size].box,
          className
        )}
        {...props}
      >
        <div
          role={showImage ? undefined : 'img'}
          aria-label={showImage ? undefined : resolvedAlt}
          className={cn(
            'relative w-full h-full overflow-hidden flex items-center justify-center font-bold tracking-tight',
            'bg-card text-foreground border border-border shadow-inner transition-colors motion-reduce:transition-none',
            shapeClass
          )}
        >
          {showImage ? (
            <motion.img
              key={src}
              src={src}
              alt={resolvedAlt}
              initial={m.reduced ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={m.backdrop}
              onError={() => setHasError(true)}
              className="w-full h-full object-cover"
            />
          ) : fallback ? (
            fallback
          ) : initials ? (
            <span className={cn('font-mono font-bold', SIZE_CLASSES[size].text)}>{initials}</span>
          ) : (
            <User
              size={SIZE_CLASSES[size].icon}
              aria-hidden="true"
              className="text-muted-foreground"
            />
          )}
        </div>

        {/* Indicador de Status */}
        {status && (
          <span
            role="status"
            aria-label={statusLabel ?? DEFAULT_STATUS_LABELS[status]}
            className={cn(
              'absolute bottom-0 right-0 rounded-full ring-background',
              SIZE_CLASSES[size].status,
              STATUS_COLORS[status]
            )}
          />
        )}
      </div>
    );
  }
);

Avatar.displayName = 'Avatar';
