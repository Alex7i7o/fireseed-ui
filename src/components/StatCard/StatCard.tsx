/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card, type CardProps } from '../Card';
import { Badge, type BadgeVariant } from '../Badge';
import { Skeleton } from '../Skeleton';
import { useFireSeedMotion } from '../Provider';
import { cn } from '../../utils/cn';

export type StatCardTrend = 'up' | 'down' | 'neutral';

export interface StatCardProps extends Omit<CardProps, 'title' | 'children'> {
  title: string;
  value: React.ReactNode;
  change?: string | number;
  trend?: StatCardTrend;
  changePeriod?: string;
  icon?: React.ReactNode;
  hoverEffect?: boolean;
  isLoading?: boolean;
  footer?: React.ReactNode;
  children?: React.ReactNode;
}

const TREND_BADGE_VARIANT: Record<StatCardTrend, BadgeVariant> = {
  up: 'success',
  down: 'error',
  neutral: 'secondary'
};

const TREND_SR_LABEL: Record<StatCardTrend, string> = {
  up: 'Tendencia positiva: ',
  down: 'Tendencia negativa: ',
  neutral: 'Sin variación: '
};

export function StatCard({
  title,
  value,
  change,
  trend = 'neutral',
  changePeriod = 'vs mes anterior',
  icon,
  hoverEffect = true,
  isLoading = false,
  footer,
  children,
  className,
  initial,
  animate,
  transition,
  ...props
}: StatCardProps) {
  const m = useFireSeedMotion();

  if (isLoading) {
    return (
      <Card
        hoverEffect={false}
        aria-busy="true"
        className={cn('p-6 space-y-3 relative overflow-hidden', className)}
        {...props}
      >
        <div className="flex items-center justify-between gap-3">
          <Skeleton variant="text" className="h-3.5 w-28" />
          <Skeleton variant="rounded" className="h-9 w-9 shrink-0" />
        </div>
        <Skeleton variant="rounded" className="h-9 w-36" />
        <div className="space-y-1.5 pt-1">
          <Skeleton variant="rounded" className="h-5 w-20 rounded-full" />
          <Skeleton variant="text" className="h-3 w-32" />
        </div>
      </Card>
    );
  }

  const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;

  return (
    <Card
      hoverEffect={hoverEffect}
      initial={initial ?? (m.reduced ? false : { opacity: 0, y: 6 })}
      animate={animate ?? { opacity: 1, y: 0 }}
      transition={transition ?? m.smooth}
      className={cn('p-6 space-y-3 relative overflow-hidden', className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-3 text-muted-foreground">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </h3>
        {icon && (
          <div
            aria-hidden="true"
            className="p-2 rounded-xl bg-accent/10 text-accent shrink-0"
          >
            {icon}
          </div>
        )}
      </div>

      <div className="space-y-1">
        <p className="text-3xl font-extrabold tracking-tight text-foreground tabular-nums">
          {value}
        </p>
      </div>

      {change !== undefined && (
        <div className="space-y-1.5 pt-1 text-xs">
          <motion.div
            key={`${trend}-${String(change)}`}
            initial={m.reduced ? false : { opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={m.bouncy}
            className="flex items-center gap-1.5"
          >
            <Badge
              variant={TREND_BADGE_VARIANT[trend]}
              size="sm"
              className="gap-1 font-semibold px-2.5 py-0.5 text-[11px]"
            >
              <TrendIcon aria-hidden="true" className="w-3 h-3 stroke-[2.5] shrink-0" />
              <span className="sr-only">{TREND_SR_LABEL[trend]}</span>
              <span>{change}</span>
            </Badge>
          </motion.div>
          {changePeriod && (
            <p className="text-muted-foreground text-xs leading-snug line-clamp-2">
              {changePeriod}
            </p>
          )}
        </div>
      )}

      {children}

      {footer && <div className="pt-3 border-t border-border">{footer}</div>}
    </Card>
  );
}
