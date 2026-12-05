/* Developed by FireSeed - Fueling Innovation */
import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Calendar as CalendarIcon, X } from 'lucide-react';
import { Calendar, type CalendarEvent, type CalendarProps } from '../Calendar';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';

export interface DatePickerProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date | null) => void;
  label?: string;
  placeholder?: string;
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: CalendarProps['disabledDates'];
  events?: CalendarEvent[];
  locale?: 'es' | 'en';
  clearLabel?: string;
  dialogLabel?: string;
  disabled?: boolean;
  error?: string;
  enableHaptics?: boolean;
}

function assignRef<T>(ref: React.ForwardedRef<T>, value: T | null) {
  if (typeof ref === 'function') {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
}

export const DatePicker = React.forwardRef<HTMLDivElement, DatePickerProps>(
  (
    {
      value: controlledValue,
      defaultValue = null,
      onChange,
      label,
      placeholder = 'Seleccionar fecha...',
      minDate,
      maxDate,
      disabledDates,
      events,
      locale = 'es',
      clearLabel,
      dialogLabel,
      disabled = false,
      error,
      className,
      enableHaptics = true,
      id: idProp,
      ...props
    },
    forwardedRef
  ) => {
    const prefersReducedMotion = Boolean(useReducedMotion());
    const generatedId = useId();
    const pickerId = idProp ?? `${generatedId}-trigger`;
    const popoverId = `${generatedId}-popover`;
    const errorId = `${generatedId}-error`;

    const [internalValue, setInternalValue] = useState<Date | null>(defaultValue);
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);

    const selectedDate = controlledValue !== undefined ? controlledValue : internalValue;
    const resolvedClearLabel = clearLabel ?? (locale === 'en' ? 'Clear date' : 'Limpiar fecha');
    const resolvedDialogLabel =
      dialogLabel ?? label ?? (locale === 'en' ? 'Choose date' : 'Seleccionar fecha');

    const closePopover = useCallback((restoreFocus = false) => {
      setIsOpen(false);
      if (restoreFocus) {
        triggerRef.current?.focus();
      }
    }, []);

    // Cerrar al hacer click afuera o presionar Escape (solo cuando está abierto)
    useEffect(() => {
      if (!isOpen) return;

      const handleClickOutside = (e: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
          closePopover(false);
        }
      };

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          closePopover(true);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleKeyDown);
      };
    }, [isOpen, closePopover]);

    const handleSelectDate = (date: Date) => {
      if (enableHaptics) haptics.light();
      if (controlledValue === undefined) {
        setInternalValue(date);
      }
      onChange?.(date);
      closePopover(true);
    };

    const handleClear = (e: React.MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      if (disabled) return;
      if (enableHaptics) haptics.light();
      if (controlledValue === undefined) {
        setInternalValue(null);
      }
      onChange?.(null);
      triggerRef.current?.focus();
    };

    const handleTriggerClick = () => {
      if (disabled) return;
      if (enableHaptics) haptics.light();
      setIsOpen((prev) => !prev);
    };

    const formattedDate = selectedDate
      ? selectedDate.toLocaleDateString(locale === 'en' ? 'en-US' : 'es-AR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        })
      : '';

    const showClearButton = Boolean(selectedDate && !disabled);

    return (
      <div
        ref={(node) => {
          containerRef.current = node;
          assignRef(forwardedRef, node);
        }}
        className={cn('relative flex flex-col gap-1.5 w-full select-none', className)}
        {...props}
      >
        {label && (
          <label
            htmlFor={pickerId}
            className="text-xs font-semibold uppercase tracking-wider text-muted"
          >
            {label}
          </label>
        )}

        {/* Contenedor Trigger + Botón Limpiar (hermanos para evitar botones anidados) */}
        <div className="relative flex items-center">
          <button
            ref={triggerRef}
            id={pickerId}
            type="button"
            role="combobox"
            disabled={disabled}
            aria-expanded={isOpen}
            aria-haspopup="dialog"
            aria-controls={isOpen ? popoverId : undefined}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={error ? errorId : undefined}
            onClick={handleTriggerClick}
            className={cn(
              'w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-sm transition-all motion-reduce:transition-none cursor-pointer text-left',
              'bg-surface-sunken text-foreground border-border',
              'hover:border-border-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              showClearButton && 'pr-10',
              isOpen && 'border-accent ring-2 ring-ring/30',
              disabled && 'opacity-40 cursor-not-allowed',
              error && 'border-destructive focus-visible:ring-destructive'
            )}
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <CalendarIcon aria-hidden="true" className="w-4 h-4 text-accent shrink-0" />
              <span
                className={cn(
                  'truncate',
                  selectedDate ? 'text-foreground font-medium' : 'text-muted-foreground'
                )}
              >
                {selectedDate ? formattedDate : placeholder}
              </span>
            </span>
          </button>

          {showClearButton && (
            <button
              type="button"
              onClick={handleClear}
              aria-label={resolvedClearLabel}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-card/80 transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X aria-hidden="true" className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {error && (
          <span id={errorId} role="alert" className="text-[11px] font-mono text-destructive mt-0.5">
            {error}
          </span>
        )}

        {/* Popover Flotante con Calendar */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id={popoverId}
              role="dialog"
              aria-modal="false"
              aria-label={resolvedDialogLabel}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.16, ease: 'easeOut' }
              }
              className="absolute top-full left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-0 z-50 mt-2 shadow-2xl"
            >
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={handleSelectDate}
                minDate={minDate}
                maxDate={maxDate}
                disabledDates={disabledDates}
                events={events}
                locale={locale}
                enableHaptics={enableHaptics}
                className="border border-border shadow-2xl"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

DatePicker.displayName = 'DatePicker';
