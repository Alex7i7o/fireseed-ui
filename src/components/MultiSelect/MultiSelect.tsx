/* Developed by FireSeed - Fueling Innovation */
import React, { useState, useRef, useEffect, useId } from 'react';
import { motion, AnimatePresence, useIsPresent } from 'framer-motion';
import { X, Check, Search, ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';
import { useFireSeedMotion } from '../Provider';
import { Badge } from '../Badge';

export interface MultiSelectOption {
  value: string;
  label: string;
  description?: string;
}

export interface MultiSelectProps<T = MultiSelectOption> {
  items: T[];
  selectedValues: string[];
  onChange: (values: string[]) => void;
  getValue?: (item: T) => string;
  getLabel?: (item: T) => string;
  getDescription?: (item: T) => string | undefined;
  placeholder?: string;
  label?: string;
  error?: string;
  emptyText?: string;
  disabled?: boolean;
  className?: string;
  enableHaptics?: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function defaultGetValue<T>(item: T): string {
  if (isRecord(item) && typeof item.value === 'string') {
    return item.value;
  }
  return String(item);
}

function defaultGetLabel<T>(item: T): string {
  if (isRecord(item) && typeof item.label === 'string') {
    return item.label;
  }
  return String(item);
}

function defaultGetDescription<T>(item: T): string | undefined {
  if (isRecord(item) && typeof item.description === 'string') {
    return item.description;
  }
  return undefined;
}

interface MultiSelectChipProps {
  label: string;
  disabled: boolean;
  onRemove: (e: React.MouseEvent) => void;
}

const MultiSelectChip = React.forwardRef<HTMLSpanElement, MultiSelectChipProps>(
  ({ label, disabled, onRemove }, ref) => {
    const m = useFireSeedMotion();
    const isPresent = useIsPresent();

    return (
      <motion.span
        ref={ref}
        layout={!m.reduced}
        aria-hidden={!isPresent || undefined}
        initial={m.reduced ? false : { opacity: 0, scale: 0.82 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={m.reduced ? { opacity: 0 } : { opacity: 0, scale: 0.82 }}
        transition={m.tactile}
        className={cn('inline-flex', !isPresent && 'pointer-events-none')}
      >
        <Badge
          variant="outline"
          size="md"
          className="bg-accent/15 text-accent border-accent/25 rounded-lg gap-1.5 pr-1.5"
        >
          <span>{label}</span>
          <button
            type="button"
            disabled={disabled || !isPresent}
            tabIndex={isPresent ? undefined : -1}
            onClick={onRemove}
            aria-label={`Quitar ${label}`}
            className="hover:text-destructive p-0.5 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer disabled:pointer-events-none"
          >
            <X className="w-3 h-3" aria-hidden="true" />
          </button>
        </Badge>
      </motion.span>
    );
  }
);
MultiSelectChip.displayName = 'MultiSelectChip';

export function MultiSelect<T = MultiSelectOption>({
  items,
  selectedValues = [],
  onChange,
  getValue = defaultGetValue,
  getLabel = defaultGetLabel,
  getDescription = defaultGetDescription,
  placeholder = 'Buscar y seleccionar...',
  label,
  error,
  emptyText = 'No se encontraron resultados',
  disabled = false,
  className,
  enableHaptics = true
}: MultiSelectProps<T>) {
  const m = useFireSeedMotion();
  const baseId = useId();
  const inputId = `${baseId}-input`;
  const listboxId = `${baseId}-listbox`;
  const errorId = `${baseId}-error`;

  const [search, setSearch] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Suscribir click-outside solo cuando el menú está abierto
  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const query = search.trim().toLowerCase();
  const filteredItems = items.filter((item) => {
    if (!query) return true;
    const itemLabel = getLabel(item).toLowerCase();
    const itemDesc = getDescription(item)?.toLowerCase() ?? '';
    return itemLabel.includes(query) || itemDesc.includes(query);
  });

  const safeActiveIndex =
    activeIndex >= 0 && activeIndex < filteredItems.length ? activeIndex : -1;

  const activeDescendantId =
    isOpen && safeActiveIndex >= 0 ? `${listboxId}-opt-${safeActiveIndex}` : undefined;

  const toggleItem = (val: string) => {
    if (disabled) return;
    if (enableHaptics) {
      haptics.light();
    }
    if (selectedValues.includes(val)) {
      onChange(selectedValues.filter((x) => x !== val));
    } else {
      onChange([...selectedValues, val]);
    }
  };

  const removeItem = (e: React.MouseEvent, val: string) => {
    e.stopPropagation();
    if (disabled) return;
    if (enableHaptics) {
      haptics.light();
    }
    onChange(selectedValues.filter((x) => x !== val));
  };

  const handleToggleOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (disabled) return;
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        inputRef.current?.focus();
      } else {
        setActiveIndex(-1);
      }
      return next;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setActiveIndex(filteredItems.length > 0 ? 0 : -1);
      } else if (filteredItems.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filteredItems.length);
      }
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (!isOpen) {
        setIsOpen(true);
        setActiveIndex(filteredItems.length > 0 ? filteredItems.length - 1 : -1);
      } else if (filteredItems.length > 0) {
        setActiveIndex((prev) => (prev <= 0 ? filteredItems.length - 1 : prev - 1));
      }
      return;
    }

    if (e.key === 'Enter') {
      if (isOpen && safeActiveIndex >= 0 && filteredItems[safeActiveIndex]) {
        e.preventDefault();
        toggleItem(getValue(filteredItems[safeActiveIndex]));
        setSearch('');
      }
      return;
    }

    if (e.key === 'Escape') {
      if (isOpen) {
        e.preventDefault();
        setIsOpen(false);
        setActiveIndex(-1);
      }
      return;
    }

    if (e.key === 'Backspace' && search === '' && selectedValues.length > 0) {
      e.preventDefault();
      if (enableHaptics) {
        haptics.light();
      }
      onChange(selectedValues.slice(0, -1));
    }
  };

  return (
    <div className={cn('relative w-full space-y-1.5', className)} ref={wrapperRef}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        >
          {label}
        </label>
      )}

      <div
        className={cn(
          'min-h-[44px] w-full p-2 rounded-xl border bg-surface-sunken text-foreground text-sm flex flex-wrap gap-1.5 items-center transition-all motion-reduce:transition-none focus-within:ring-2 focus-within:ring-ring focus-within:border-accent',
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-text',
          error
            ? 'border-destructive focus-within:ring-destructive/40 focus-within:border-destructive'
            : 'border-border hover:border-border-hover'
        )}
        onClick={() => {
          if (disabled) return;
          setIsOpen(true);
          inputRef.current?.focus();
        }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {selectedValues.map((val) => {
            const item = items.find((i) => getValue(i) === val);
            if (!item) return null;
            const itemLabel = getLabel(item);
            return (
              <MultiSelectChip
                key={val}
                label={itemLabel}
                disabled={disabled}
                onRemove={(e) => removeItem(e, val)}
              />
            );
          })}
        </AnimatePresence>

        <div className="flex-1 flex items-center min-w-[120px]">
          <input
            ref={inputRef}
            id={inputId}
            type="text"
            role="combobox"
            aria-expanded={isOpen}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={activeDescendantId}
            aria-invalid={Boolean(error) || undefined}
            aria-describedby={error ? errorId : undefined}
            disabled={disabled}
            placeholder={selectedValues.length === 0 ? placeholder : ''}
            className="w-full outline-none text-sm bg-transparent text-foreground placeholder:text-muted-foreground/60 px-1 disabled:cursor-not-allowed"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setIsOpen(true);
              setActiveIndex(0);
            }}
            onFocus={() => !disabled && setIsOpen(true)}
            onKeyDown={handleKeyDown}
          />
        </div>

        <button
          type="button"
          tabIndex={-1}
          disabled={disabled}
          onClick={handleToggleOpen}
          aria-label={isOpen ? 'Cerrar opciones' : 'Abrir opciones'}
          className="p-1 rounded-md text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring shrink-0 ml-auto cursor-pointer disabled:pointer-events-none"
        >
          <motion.span
            aria-hidden="true"
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={m.tactile}
            className="inline-flex"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && !disabled && (
          <motion.div
            id={listboxId}
            role="listbox"
            aria-multiselectable="true"
            aria-label={label || 'Opciones disponibles'}
            initial={m.reduced ? { opacity: 1 } : { opacity: 0, y: -4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={m.reduced ? { opacity: 0 } : { opacity: 0, y: -4, scale: 0.96 }}
            transition={m.snappy}
            className="origin-top absolute z-50 w-full mt-1.5 max-h-60 overflow-y-auto bg-surface-elevated border border-border rounded-xl shadow-glass custom-scrollbar overscroll-contain"
          >
            {filteredItems.length > 0 ? (
              filteredItems.map((item, index) => {
                const val = getValue(item);
                const itemLabel = getLabel(item);
                const itemDesc = getDescription(item);
                const isSelected = selectedValues.includes(val);
                const isHighlighted = index === safeActiveIndex;

                return (
                  <div
                    key={val}
                    id={`${listboxId}-opt-${index}`}
                    role="option"
                    aria-selected={isSelected}
                    className={cn(
                      'p-3 px-4 text-sm cursor-pointer flex items-center justify-between gap-3 transition-colors motion-reduce:transition-none text-foreground',
                      isHighlighted ? 'bg-accent/15' : 'hover:bg-card/80',
                      isSelected && 'bg-accent/10 font-semibold text-accent'
                    )}
                    onMouseEnter={() => setActiveIndex(index)}
                    onMouseDown={(e) => {
                      e.preventDefault();
                    }}
                    onClick={() => {
                      toggleItem(val);
                      setSearch('');
                      inputRef.current?.focus();
                    }}
                  >
                    <div className="min-w-0">
                      <span className="block truncate">{itemLabel}</span>
                      {itemDesc && (
                        <span className="block text-xs font-normal text-muted-foreground mt-0.5 truncate">
                          {itemDesc}
                        </span>
                      )}
                    </div>
                    {isSelected && (
                      <Check className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                    )}
                  </div>
                );
              })
            ) : (
              <div className="p-4 text-sm text-muted-foreground text-center flex flex-col items-center gap-1">
                <Search className="w-4 h-4 opacity-60 mb-1" aria-hidden="true" />
                <span>{emptyText}</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-destructive mt-1">
          {error}
        </p>
      )}
    </div>
  );
}
