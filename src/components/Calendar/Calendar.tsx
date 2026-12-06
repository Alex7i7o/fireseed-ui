/* Developed by FireSeed - Fueling Innovation */
import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, RotateCcw } from 'lucide-react';
import { useFireSeedMotion } from '../Provider';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';

export type CalendarSelectionMode = 'single' | 'range' | 'multiple';

export interface CalendarEvent {
  date: Date | string; // Date, 'YYYY-MM-DD', o ISO string
  title?: string;
  color?: string;
}

export interface DateRange {
  start?: Date | null;
  end?: Date | null;
}

export interface CalendarLabels {
  today?: string;
  goToToday?: string;
  previousMonth?: string;
  nextMonth?: string;
  calendar?: string;
}

export interface CalendarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  mode?: CalendarSelectionMode;

  // Single selection
  selected?: Date | null;
  onSelect?: (date: Date) => void;

  // Range selection
  selectedRange?: DateRange;
  onSelectRange?: (range: DateRange) => void;

  // Multiple selection
  selectedDates?: Date[];
  onSelectMultiple?: (dates: Date[]) => void;

  // Restricciones
  minDate?: Date;
  maxDate?: Date;
  disabledDates?: ((date: Date) => boolean) | Date[];

  // Eventos / Indicadores
  events?: CalendarEvent[];

  // Configuración
  initialMonth?: Date;
  currentMonth?: Date;
  onMonthChange?: (month: Date) => void;
  locale?: 'es' | 'en';
  labels?: CalendarLabels;
  showTodayButton?: boolean;
  enableHaptics?: boolean;
}

const MONTH_NAMES_ES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

const MONTH_NAMES_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const WEEKDAYS_ES = ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'];
const WEEKDAYS_EN = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

const WEEKDAYS_FULL_ES = [
  'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'
];
const WEEKDAYS_FULL_EN = [
  'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'
];

const DEFAULT_LABELS: Record<'es' | 'en', Required<CalendarLabels>> = {
  es: {
    today: 'Hoy',
    goToToday: 'Ir a hoy',
    previousMonth: 'Mes anterior',
    nextMonth: 'Mes siguiente',
    calendar: 'Calendario'
  },
  en: {
    today: 'Today',
    goToToday: 'Go to today',
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    calendar: 'Calendar'
  }
};

function isSameDay(d1?: Date | null, d2?: Date | null): boolean {
  if (!d1 || !d2) return false;
  return (
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate()
  );
}

function normalizeDate(d: Date | string): Date {
  if (typeof d === 'string') {
    const dateOnlyMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d.trim());
    if (dateOnlyMatch) {
      const y = Number(dateOnlyMatch[1]);
      const m = Number(dateOnlyMatch[2]);
      const day = Number(dateOnlyMatch[3]);
      return new Date(y, m - 1, day);
    }
    const parsed = new Date(d);
    if (!Number.isNaN(parsed.getTime())) {
      return new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
    }
    return new Date(NaN);
  }
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function formatDateKey(date: Date): string {
  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

function isDateInRange(date: Date, start?: Date | null, end?: Date | null): boolean {
  if (!start || !end) return false;
  const t = normalizeDate(date).getTime();
  const s = normalizeDate(start).getTime();
  const e = normalizeDate(end).getTime();
  return t >= Math.min(s, e) && t <= Math.max(s, e);
}

interface GridDay {
  date: Date;
  isCurrentMonth: boolean;
  dayNumber: number;
}

export const Calendar = React.forwardRef<HTMLDivElement, CalendarProps>(
  (
    {
      mode = 'single',
      selected,
      onSelect,
      selectedRange,
      onSelectRange,
      selectedDates = [],
      onSelectMultiple,
      minDate,
      maxDate,
      disabledDates,
      events = [],
      initialMonth,
      currentMonth: controlledMonth,
      onMonthChange,
      locale = 'es',
      labels,
      showTodayButton = true,
      enableHaptics = true,
      className,
      ...props
    },
    ref
  ) => {
    const m = useFireSeedMotion();
    const headingId = useId();
    const gridRef = useRef<HTMLDivElement>(null);
    const shouldFocusDayRef = useRef(false);

    const today = useMemo(() => normalizeDate(new Date()), []);
    const [internalMonth, setInternalMonth] = useState<Date>(() => {
      const base = initialMonth || selected || today;
      return new Date(base.getFullYear(), base.getMonth(), 1);
    });
    const [direction, setDirection] = useState<-1 | 1>(1);
    const [focusedDate, setFocusedDate] = useState<Date | null>(null);

    const viewMonth = controlledMonth || internalMonth;
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();

    const monthNames = locale === 'es' ? MONTH_NAMES_ES : MONTH_NAMES_EN;
    const weekdays = locale === 'es' ? WEEKDAYS_ES : WEEKDAYS_EN;
    const weekdaysFull = locale === 'es' ? WEEKDAYS_FULL_ES : WEEKDAYS_FULL_EN;
    const intlLocale = locale === 'en' ? 'en-US' : 'es-AR';

    const localeDefaults = DEFAULT_LABELS[locale];
    const resolvedLabels = {
      today: labels?.today ?? localeDefaults.today,
      goToToday: labels?.goToToday ?? localeDefaults.goToToday,
      previousMonth: labels?.previousMonth ?? localeDefaults.previousMonth,
      nextMonth: labels?.nextMonth ?? localeDefaults.nextMonth,
      calendar: labels?.calendar ?? localeDefaults.calendar
    };

    const navigateToMonth = useCallback(
      (targetYear: number, targetMonth: number, explicitDirection?: -1 | 1) => {
        const currentYm = year * 12 + month;
        const targetYm = targetYear * 12 + targetMonth;
        if (explicitDirection !== undefined) {
          setDirection(explicitDirection);
        } else if (targetYm !== currentYm) {
          setDirection(targetYm < currentYm ? -1 : 1);
        }
        const newDate = new Date(targetYear, targetMonth, 1);
        if (!controlledMonth) setInternalMonth(newDate);
        onMonthChange?.(newDate);
      },
      [controlledMonth, month, onMonthChange, year]
    );

    const handlePrevMonth = () => {
      if (enableHaptics) haptics.light();
      navigateToMonth(year, month - 1, -1);
    };

    const handleNextMonth = () => {
      if (enableHaptics) haptics.light();
      navigateToMonth(year, month + 1, 1);
    };

    const handleGoToday = () => {
      if (enableHaptics) haptics.light();
      navigateToMonth(today.getFullYear(), today.getMonth());
      setFocusedDate(today);
    };

    // Construir la grilla de 7 columnas agrupada por semanas
    const gridDays = useMemo<GridDay[]>(() => {
      const firstDayIndex = new Date(year, month, 1).getDay();
      const startOffset = (firstDayIndex + 6) % 7;

      const daysInCurrentMonth = new Date(year, month + 1, 0).getDate();
      const daysInPrevMonth = new Date(year, month, 0).getDate();

      const days: GridDay[] = [];

      for (let i = startOffset - 1; i >= 0; i--) {
        const d = daysInPrevMonth - i;
        days.push({
          date: new Date(year, month - 1, d),
          isCurrentMonth: false,
          dayNumber: d
        });
      }

      for (let d = 1; d <= daysInCurrentMonth; d++) {
        days.push({
          date: new Date(year, month, d),
          isCurrentMonth: true,
          dayNumber: d
        });
      }

      const remaining = (7 - (days.length % 7)) % 7;
      for (let d = 1; d <= remaining; d++) {
        days.push({
          date: new Date(year, month + 1, d),
          isCurrentMonth: false,
          dayNumber: d
        });
      }

      return days;
    }, [year, month]);

    const weeks = useMemo<GridDay[][]>(() => {
      const rows: GridDay[][] = [];
      for (let i = 0; i < gridDays.length; i += 7) {
        rows.push(gridDays.slice(i, i + 7));
      }
      return rows;
    }, [gridDays]);

    // Mapa de eventos agrupados por fecha
    const eventMap = useMemo(() => {
      const map = new Map<string, CalendarEvent[]>();
      events.forEach((ev) => {
        const d = normalizeDate(ev.date);
        if (Number.isNaN(d.getTime())) return;
        const key = formatDateKey(d);
        const existing = map.get(key) ?? [];
        existing.push(ev);
        map.set(key, existing);
      });
      return map;
    }, [events]);

    const isDateDisabled = useCallback(
      (date: Date): boolean => {
        const targetTime = normalizeDate(date).getTime();
        if (minDate && targetTime < normalizeDate(minDate).getTime()) {
          return true;
        }
        if (maxDate && targetTime > normalizeDate(maxDate).getTime()) {
          return true;
        }
        if (typeof disabledDates === 'function') {
          return disabledDates(date);
        }
        if (Array.isArray(disabledDates)) {
          return disabledDates.some((d) => isSameDay(d, date));
        }
        return false;
      },
      [disabledDates, maxDate, minDate]
    );

    // Determinar la celda con tabIndex={0} para roving tabindex
    const activeTabDate = useMemo<Date | null>(() => {
      const isVisibleEnabled = (candidate?: Date | null) =>
        Boolean(
          candidate &&
            gridDays.some((g) => isSameDay(g.date, candidate)) &&
            !isDateDisabled(candidate)
        );

      if (isVisibleEnabled(focusedDate)) return focusedDate;
      if (mode === 'single' && isVisibleEnabled(selected)) return selected ?? null;
      if (mode === 'range' && isVisibleEnabled(selectedRange?.start)) {
        return selectedRange?.start ?? null;
      }
      if (mode === 'multiple') {
        const found = selectedDates.find((d) => isVisibleEnabled(d));
        if (found) return found;
      }
      if (today.getMonth() === month && today.getFullYear() === year && !isDateDisabled(today)) {
        return today;
      }
      const firstCurrentEnabled = gridDays.find(
        (g) => g.isCurrentMonth && !isDateDisabled(g.date)
      );
      if (firstCurrentEnabled) return firstCurrentEnabled.date;
      const firstAnyEnabled = gridDays.find((g) => !isDateDisabled(g.date));
      return firstAnyEnabled?.date ?? null;
    }, [focusedDate, gridDays, isDateDisabled, mode, month, selected, selectedDates, selectedRange, today, year]);

    const focusDateButton = useCallback((target: Date | null) => {
      if (!target || !gridRef.current) return;
      const key = formatDateKey(target);
      const btn = gridRef.current.querySelector<HTMLButtonElement>(`button[data-date="${key}"]`);
      if (btn) {
        btn.focus();
        shouldFocusDayRef.current = false;
      }
    }, []);

    useEffect(() => {
      if (!shouldFocusDayRef.current || !focusedDate) return;
      focusDateButton(focusedDate);
    }, [focusedDate, year, month, focusDateButton]);

    const handleDayClick = (date: Date) => {
      const normalized = normalizeDate(date);
      if (isDateDisabled(normalized)) {
        if (enableHaptics) haptics.warning();
        return;
      }

      if (enableHaptics) haptics.light();
      setFocusedDate(normalized);

      if (normalized.getMonth() !== month || normalized.getFullYear() !== year) {
        navigateToMonth(normalized.getFullYear(), normalized.getMonth());
      }

      if (mode === 'single') {
        onSelect?.(normalized);
      } else if (mode === 'range') {
        if (!selectedRange?.start || (selectedRange.start && selectedRange.end)) {
          onSelectRange?.({ start: normalized, end: null });
        } else {
          const normalizedStart = normalizeDate(selectedRange.start);
          if (normalized.getTime() < normalizedStart.getTime()) {
            onSelectRange?.({ start: normalized, end: normalizedStart });
          } else {
            onSelectRange?.({ start: normalizedStart, end: normalized });
          }
        }
      } else if (mode === 'multiple') {
        const exists = selectedDates.some((d) => isSameDay(d, normalized));
        const nextDates = exists
          ? selectedDates.filter((d) => !isSameDay(d, normalized))
          : [...selectedDates, normalized];
        onSelectMultiple?.(nextDates);
      }
    };

    const handleDayKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentDate: Date) => {
      let nextDate: Date;

      switch (e.key) {
        case 'ArrowLeft':
          nextDate = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            currentDate.getDate() - 1
          );
          break;
        case 'ArrowRight':
          nextDate = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            currentDate.getDate() + 1
          );
          break;
        case 'ArrowUp':
          nextDate = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            currentDate.getDate() - 7
          );
          break;
        case 'ArrowDown':
          nextDate = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            currentDate.getDate() + 7
          );
          break;
        case 'Home': {
          const dayOfWeek = (currentDate.getDay() + 6) % 7;
          nextDate = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            currentDate.getDate() - dayOfWeek
          );
          break;
        }
        case 'End': {
          const dayOfWeek = (currentDate.getDay() + 6) % 7;
          nextDate = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            currentDate.getDate() + (6 - dayOfWeek)
          );
          break;
        }
        case 'PageUp':
          nextDate = e.shiftKey
            ? new Date(currentDate.getFullYear() - 1, currentDate.getMonth(), currentDate.getDate())
            : new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, currentDate.getDate());
          break;
        case 'PageDown':
          nextDate = e.shiftKey
            ? new Date(currentDate.getFullYear() + 1, currentDate.getMonth(), currentDate.getDate())
            : new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, currentDate.getDate());
          break;
        default:
          return;
      }

      e.preventDefault();

      const normalizedNext = normalizeDate(nextDate);
      shouldFocusDayRef.current = true;
      setFocusedDate(normalizedNext);

      if (normalizedNext.getMonth() !== month || normalizedNext.getFullYear() !== year) {
        navigateToMonth(normalizedNext.getFullYear(), normalizedNext.getMonth());
      }
    };

    const motionVariants = m.reduced
      ? {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: m.snappy
        }
      : {
          initial: { opacity: 0, x: direction * 20 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -direction * 20 },
          transition: m.snappy
        };

    return (
      <div
        ref={ref}
        aria-label={resolvedLabels.calendar}
        className={cn(
          'w-full max-w-[350px] sm:max-w-[370px] select-none rounded-2xl p-4 sm:p-5',
          'bg-primary/95 border border-border shadow-2xl backdrop-blur-xl',
          'font-sans text-foreground',
          className
        )}
        {...props}
      >
        {/* 1. CABECERA: Mes / Año y Navegadores */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <CalendarIcon aria-hidden="true" className="w-5 h-5 text-accent" />
            <h2
              id={headingId}
              aria-live="polite"
              aria-atomic="true"
              className="text-base sm:text-lg font-bold font-display tracking-tight text-foreground"
            >
              {monthNames[month]} <span className="text-muted font-mono">{year}</span>
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            {showTodayButton && (
              <motion.button
                type="button"
                whileTap={m.reduced ? undefined : { scale: 0.92 }}
                transition={m.tactile}
                onClick={handleGoToday}
                title={resolvedLabels.goToToday}
                aria-label={resolvedLabels.goToToday}
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-lg bg-card text-accent border border-accent/30 hover:bg-accent hover:text-accent-foreground transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <RotateCcw aria-hidden="true" className="w-3 h-3" />
                <span className="hidden sm:inline">{resolvedLabels.today}</span>
              </motion.button>
            )}

            <motion.button
              type="button"
              whileTap={m.reduced ? undefined : { scale: 0.92 }}
              transition={m.tactile}
              onClick={handlePrevMonth}
              aria-label={resolvedLabels.previousMonth}
              className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-card/80 transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronLeft aria-hidden="true" className="w-5 h-5" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={m.reduced ? undefined : { scale: 0.92 }}
              transition={m.tactile}
              onClick={handleNextMonth}
              aria-label={resolvedLabels.nextMonth}
              className="p-1.5 rounded-lg text-muted hover:text-foreground hover:bg-card/80 transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ChevronRight aria-hidden="true" className="w-5 h-5" />
            </motion.button>
          </div>
        </div>

        {/* 2. GRILLA WAI-ARIA */}
        <div role="grid" aria-labelledby={headingId} ref={gridRef}>
          {/* Días de la semana */}
          <div role="row" className="grid grid-cols-7 mb-2 text-center">
            {weekdays.map((day, idx) => (
              <div
                key={day}
                role="columnheader"
                aria-label={weekdaysFull[idx]}
                className={cn(
                  'text-[11px] sm:text-xs font-mono font-semibold py-1 uppercase tracking-wider',
                  idx >= 5 ? 'text-accent/70' : 'text-muted/70'
                )}
              >
                {day}
              </div>
            ))}
          </div>

          {/* 3. GRILLA DE DÍAS ANIMADA */}
          <div className="relative overflow-hidden min-h-[290px] p-1">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={`${year}-${month}`}
                custom={direction}
                initial={motionVariants.initial}
                animate={motionVariants.animate}
                exit={motionVariants.exit}
                transition={motionVariants.transition}
                onAnimationComplete={() => {
                  if (shouldFocusDayRef.current && focusedDate) {
                    focusDateButton(focusedDate);
                  }
                }}
                className="flex flex-col gap-1 sm:gap-1.5 p-0.5"
              >
                {weeks.map((week, weekIdx) => (
                  <div key={weekIdx} role="row" className="grid grid-cols-7 gap-1 sm:gap-1.5">
                    {week.map(({ date, isCurrentMonth, dayNumber }) => {
                      const disabled = isDateDisabled(date);
                      const isTodayDate = isSameDay(date, today);

                      const isSingleSelected = mode === 'single' && isSameDay(date, selected);

                      const isRangeStart = mode === 'range' && isSameDay(date, selectedRange?.start);
                      const isRangeEnd = mode === 'range' && isSameDay(date, selectedRange?.end);
                      const inRange =
                        mode === 'range' &&
                        isDateInRange(date, selectedRange?.start, selectedRange?.end);

                      const isMultipleSelected =
                        mode === 'multiple' && selectedDates.some((d) => isSameDay(d, date));

                      const isSelected =
                        isSingleSelected || isRangeStart || isRangeEnd || isMultipleSelected;

                      const key = formatDateKey(date);
                      const dayEvents = eventMap.get(key) ?? [];
                      const eventTitles = dayEvents
                        .map((ev) => ev.title)
                        .filter((t): t is string => Boolean(t));

                      const formattedFullDate = date.toLocaleDateString(intlLocale, {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric'
                      });
                      const ariaLabelText =
                        eventTitles.length > 0
                          ? `${formattedFullDate} — ${eventTitles.join(', ')}`
                          : formattedFullDate;

                      const isTabTarget = Boolean(activeTabDate && isSameDay(date, activeTabDate));

                      return (
                        <div
                          key={key}
                          role="gridcell"
                          aria-selected={isSelected}
                          className="relative flex items-center justify-center"
                        >
                          {/* Relleno de fondo continuo para rango */}
                          {inRange && !isRangeStart && !isRangeEnd && (
                            <div
                              aria-hidden="true"
                              className="absolute inset-x-0 h-9 sm:h-10 bg-accent/15 z-0"
                            />
                          )}
                          {isRangeStart &&
                            selectedRange?.end &&
                            !isSameDay(selectedRange.start, selectedRange.end) && (
                              <div
                                aria-hidden="true"
                                className="absolute right-0 w-1/2 h-9 sm:h-10 bg-accent/15 z-0"
                              />
                            )}
                          {isRangeEnd &&
                            selectedRange?.start &&
                            !isSameDay(selectedRange.start, selectedRange.end) && (
                              <div
                                aria-hidden="true"
                                className="absolute left-0 w-1/2 h-9 sm:h-10 bg-accent/15 z-0"
                              />
                            )}

                          <motion.button
                            type="button"
                            data-date={key}
                            tabIndex={disabled ? -1 : isTabTarget ? 0 : -1}
                            whileTap={disabled || m.reduced ? undefined : { scale: 0.92 }}
                            transition={m.tactile}
                            onClick={() => handleDayClick(date)}
                            onKeyDown={(e) => handleDayKeyDown(e, date)}
                            onFocus={() => setFocusedDate(date)}
                            disabled={disabled}
                            aria-current={isTodayDate ? 'date' : undefined}
                            aria-label={ariaLabelText}
                            title={eventTitles.length > 0 ? eventTitles.join(' · ') : undefined}
                            className={cn(
                              'relative z-10 w-9 h-9 sm:w-10 sm:h-10 flex flex-col items-center justify-center rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-150 motion-reduce:transition-none cursor-pointer',
                              'min-w-[36px] min-h-[36px] sm:min-w-[40px] sm:min-h-[40px]',
                              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                              !isCurrentMonth && 'text-muted/30',
                              isCurrentMonth && !isSelected && 'text-foreground hover:bg-card/80',
                              disabled && 'opacity-20 cursor-not-allowed line-through hover:bg-transparent',
                              isSelected &&
                                'bg-accent text-accent-foreground font-bold shadow-lg shadow-accent/30',
                              isTodayDate && !isSelected && 'border border-accent/60 font-bold text-accent'
                            )}
                          >
                            <span>{dayNumber}</span>

                            {/* Indicadores de Eventos */}
                            {dayEvents.length > 0 && (
                              <div
                                aria-hidden="true"
                                className="absolute bottom-1 flex items-center gap-0.5"
                              >
                                {dayEvents.slice(0, 3).map((ev, i) => (
                                  <span
                                    key={i}
                                    className={cn(
                                      'w-1 h-1 rounded-full',
                                      isSelected ? 'bg-accent-foreground' : 'bg-accent'
                                    )}
                                    style={
                                      !isSelected && ev.color
                                        ? { backgroundColor: ev.color }
                                        : undefined
                                    }
                                  />
                                ))}
                              </div>
                            )}
                          </motion.button>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    );
  }
);

Calendar.displayName = 'Calendar';
