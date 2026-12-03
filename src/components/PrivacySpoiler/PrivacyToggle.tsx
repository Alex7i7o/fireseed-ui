/* Developed by FireSeed - Fueling Innovation */
import { Eye, EyeOff } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';
import { useOptionalPrivacyContext } from './PrivacyContext';
import type { PrivacyToggleProps } from './PrivacySpoiler.types';

/**
 * Botón "ojito" con física Framer Motion listo para cabeceras de dashboards y reportes.
 * Se conecta automáticamente a `<PrivacyProvider />` o puede controlarse de forma manual.
 */
export function PrivacyToggle({
  revealed,
  onToggle,
  labelHidden = 'Mostrar montos',
  labelVisible = 'Ocultar montos',
  variant = 'pill',
  size = 'md',
  className
}: PrivacyToggleProps) {
  const privacyCtx = useOptionalPrivacyContext();
  const prefersReducedMotion = Boolean(useReducedMotion());

  const isRevealed = revealed !== undefined ? revealed : (privacyCtx?.isRevealed ?? false);
  const currentLabel = isRevealed ? labelVisible : labelHidden;
  const Icon = isRevealed ? EyeOff : Eye;

  const handleClick = () => {
    haptics.light();
    if (onToggle) {
      onToggle();
    } else if (privacyCtx) {
      privacyCtx.toggle();
    }
  };

  const sizeClasses =
    variant === 'icon'
      ? size === 'sm'
        ? 'h-8 w-8 p-0'
        : 'h-10 w-10 p-0'
      : size === 'sm'
        ? 'h-8 px-3 text-xs gap-1.5'
        : 'h-10 px-4 text-xs sm:text-sm gap-2';

  const variantClasses = {
    pill: isRevealed
      ? 'rounded-full border border-[#9EA2E2]/30 bg-[#241142]/80 text-[#FFF6DF] hover:border-[#FBBF24]/50 hover:text-[#FBBF24]'
      : 'rounded-full border border-[#FBBF24]/45 bg-[#FBBF24]/15 text-[#FBBF24] hover:bg-[#FBBF24]/25 shadow-[0_0_20px_-6px_rgba(251,191,36,0.45)]',
    icon: isRevealed
      ? 'rounded-xl border border-[#9EA2E2]/25 bg-[#241142]/70 text-[#FFF6DF]/85 hover:border-[#FBBF24]/45 hover:text-[#FBBF24]'
      : 'rounded-xl border border-[#FBBF24]/45 bg-[#FBBF24]/15 text-[#FBBF24] hover:bg-[#FBBF24]/25',
    ghost: isRevealed
      ? 'rounded-xl bg-transparent text-[#9EA2E2] hover:bg-white/5 hover:text-[#FFF6DF]'
      : 'rounded-xl bg-[#FBBF24]/10 text-[#FBBF24] hover:bg-[#FBBF24]/20'
  }[variant];

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      aria-pressed={isRevealed}
      aria-label={currentLabel}
      title={currentLabel}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
      transition={{ type: 'spring', duration: 0.22, bounce: 0.15 }}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-colors duration-200 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]/70',
        sizeClasses,
        variantClasses,
        className
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isRevealed ? 'eye-off' : 'eye'}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.78, rotate: -14 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, rotate: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.78, rotate: 14 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.14, ease: 'easeOut' }
              : { type: 'spring', duration: 0.26, bounce: 0.2 }
          }
          className="inline-flex items-center justify-center shrink-0"
        >
          <Icon className={cn('shrink-0', size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4')} />
        </motion.span>
      </AnimatePresence>
      {variant !== 'icon' && <span className="whitespace-nowrap">{currentLabel}</span>}
    </motion.button>
  );
}
