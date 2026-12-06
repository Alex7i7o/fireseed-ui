/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Check } from 'lucide-react';
import { StepBadge, type StepBadgeVariant } from '../StepBadge';
import { useFireSeedMotion } from '../Provider';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';

export type StepStatus = 'completed' | 'current' | 'pending' | 'error';

export interface StepItem {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  disabled?: boolean;
  status?: StepStatus;
}

export interface StepperProps extends React.OlHTMLAttributes<HTMLOListElement> {
  steps: StepItem[];
  currentStep: number;
  onStepClick?: (stepIndex: number) => void;
  orientation?: 'horizontal' | 'vertical';
  enableHaptics?: boolean;
}

function resolveBadgeVariant(status: StepStatus): StepBadgeVariant {
  switch (status) {
    case 'completed':
      return 'solid';
    case 'current':
      return 'glow';
    case 'error':
      return 'outline';
    case 'pending':
    default:
      return 'inset';
  }
}

export const Stepper = React.forwardRef<HTMLOListElement, StepperProps>(
  (
    {
      steps,
      currentStep,
      onStepClick,
      orientation = 'horizontal',
      className,
      enableHaptics = true,
      ...props
    },
    ref
  ) => {
    const m = useFireSeedMotion();
    const isVertical = orientation === 'vertical';

    const handleStep = (idx: number, disabled?: boolean) => {
      if (!onStepClick || disabled) return;
      if (enableHaptics) haptics.light();
      onStepClick(idx);
    };

    return (
      <ol
        ref={ref}
        className={cn(
          'w-full select-none',
          isVertical ? 'flex flex-col' : 'flex items-center justify-between',
          className
        )}
        {...props}
      >
        {steps.map((step, idx) => {
          const status: StepStatus =
            step.status ??
            (idx < currentStep ? 'completed' : idx === currentStep ? 'current' : 'pending');
          const isCompleted = status === 'completed';
          const isCurrent = status === 'current';
          const isError = status === 'error';
          const isLast = idx === steps.length - 1;
          const isInteractive = Boolean(onStepClick);

          const indicatorKey = isCompleted
            ? 'completed'
            : isError && !step.icon
              ? 'error'
              : step.icon
                ? 'icon'
                : 'number';

          const indicatorContent = isCompleted ? (
            <Check aria-hidden="true" className="w-4 h-4 stroke-[3]" />
          ) : isError && !step.icon ? (
            <AlertCircle aria-hidden="true" className="w-4 h-4" />
          ) : step.icon ? (
            <span aria-hidden="true" className="inline-flex items-center justify-center">
              {step.icon}
            </span>
          ) : (
            idx + 1
          );

          const stepBody = (
            <>
              <StepBadge
                variant={resolveBadgeVariant(status)}
                size="lg"
                aria-hidden="true"
                className={cn(
                  'w-9 h-9 rounded-xl text-xs transition-colors duration-200 motion-reduce:transition-none border',
                  isCompleted &&
                    'bg-accent border-accent text-accent-foreground shadow-md shadow-accent/20',
                  isCurrent &&
                    'bg-card border-accent text-accent ring-2 ring-accent/30 shadow-lg shadow-accent/30 animate-pulse motion-reduce:animate-none',
                  isError &&
                    'bg-destructive/15 border-destructive text-destructive',
                  status === 'pending' &&
                    'bg-surface-sunken border-border text-muted-foreground'
                )}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={indicatorKey}
                    initial={m.reduced ? false : { opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={m.reduced ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
                    transition={m.bouncy}
                    className="inline-flex items-center justify-center"
                  >
                    {indicatorContent}
                  </motion.span>
                </AnimatePresence>
              </StepBadge>

              <div className="flex flex-col text-left">
                <span
                  className={cn(
                    'text-xs sm:text-sm font-semibold transition-colors motion-reduce:transition-none',
                    isCurrent
                      ? 'text-accent'
                      : isCompleted
                        ? 'text-foreground'
                        : isError
                          ? 'text-destructive'
                          : 'text-muted-foreground'
                  )}
                >
                  {step.title}
                </span>
                {step.description && (
                  <span className="text-[11px] text-muted-foreground font-normal leading-tight">
                    {step.description}
                  </span>
                )}
              </div>
            </>
          );

          return (
            <li
              key={idx}
              aria-current={isCurrent ? 'step' : undefined}
              className={cn(
                isVertical
                  ? 'flex flex-col'
                  : isLast
                    ? 'flex items-center shrink-0'
                    : 'flex-1 flex items-center'
              )}
            >
              {isInteractive ? (
                <motion.button
                  type="button"
                  disabled={step.disabled}
                  aria-disabled={step.disabled || undefined}
                  whileTap={step.disabled || m.reduced ? undefined : { scale: 0.96 }}
                  transition={m.tactile}
                  onClick={() => handleStep(idx, step.disabled)}
                  className={cn(
                    'flex items-center gap-3 rounded-xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-opacity motion-reduce:transition-none',
                    step.disabled
                      ? 'opacity-45 cursor-not-allowed'
                      : 'cursor-pointer group'
                  )}
                >
                  {stepBody}
                </motion.button>
              ) : (
                <div
                  className={cn(
                    'flex items-center gap-3',
                    step.disabled && 'opacity-45'
                  )}
                >
                  {stepBody}
                </div>
              )}

              {/* Barra conectora horizontal */}
              {!isLast && !isVertical && (
                <div
                  aria-hidden="true"
                  className="flex-1 mx-3 h-0.5 bg-border relative overflow-hidden rounded-full"
                >
                  <motion.div
                    className="h-full bg-accent"
                    initial={false}
                    animate={{ width: isCompleted ? '100%' : '0%' }}
                    transition={m.smooth}
                  />
                </div>
              )}

              {/* Barra conectora vertical */}
              {!isLast && isVertical && (
                <div
                  aria-hidden="true"
                  className="ml-[17px] my-1.5 w-0.5 h-6 bg-border relative overflow-hidden rounded-full"
                >
                  <motion.div
                    className="w-full bg-accent"
                    initial={false}
                    animate={{ height: isCompleted ? '100%' : '0%' }}
                    transition={m.smooth}
                  />
                </div>
              )}
            </li>
          );
        })}
      </ol>
    );
  }
);

Stepper.displayName = 'Stepper';
