/* Developed by FireSeed - Fueling Innovation */
import React, { useState, useRef, useEffect, useId, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectFieldProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  label?: string;
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  emptyText?: string;
  error?: string;
  helperText?: string;
  containerClassName?: string;
  className?: string;
  disabled?: boolean;
  name?: string;
  id?: string;
  enableHaptics?: boolean;
  onChange?: (value: string) => void;
}

function findFirstEnabledIndex(options: SelectOption[]): number {
  return options.findIndex((opt) => !opt.disabled);
}

function findLastEnabledIndex(options: SelectOption[]): number {
  for (let i = options.length - 1; i >= 0; i -= 1) {
    if (!options[i].disabled) return i;
  }
  return -1;
}

function findNextEnabledIndex(options: SelectOption[], currentIndex: number, step: 1 | -1): number {
  const len = options.length;
  if (len === 0) return -1;

  for (let offset = 1; offset <= len; offset += 1) {
    const candidate = (currentIndex + step * offset + len) % len;
    if (!options[candidate].disabled) return candidate;
  }
  return -1;
}

export const SelectField = React.forwardRef<HTMLDivElement, SelectFieldProps>(
  (
    {
      label,
      options = [],
      value: controlledValue,
      defaultValue = '',
      placeholder = 'Seleccionar...',
      emptyText = 'Sin opciones',
      error,
      helperText,
      containerClassName,
      className,
      disabled = false,
      name,
      id,
      enableHaptics = true,
      onChange,
      'aria-describedby': ariaDescribedBy,
      'aria-label': ariaLabel,
      'aria-labelledby': ariaLabelledBy,
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(defaultValue);
    const [isOpen, setIsOpen] = useState(false);
    const [highlightedIndex, setHighlightedIndex] = useState(-1);

    const containerRef = useRef<HTMLDivElement | null>(null);
    const triggerRef = useRef<HTMLButtonElement | null>(null);
    const optionRefs = useRef<Array<HTMLDivElement | null>>([]);

    const prefersReducedMotion = useReducedMotion();
    const generatedId = useId();
    const selectId = id ?? generatedId;
    const listboxId = `${selectId}-listbox`;
    const labelId = `${selectId}-label`;
    const errorId = `${selectId}-error`;
    const helperId = `${selectId}-helper`;

    const selectedValue = controlledValue !== undefined ? controlledValue : internalValue;
    const selectedIndex = options.findIndex((opt) => opt.value === selectedValue);
    const selectedOption = selectedIndex >= 0 ? options[selectedIndex] : undefined;

    const describedBy =
      [ariaDescribedBy, error ? errorId : helperText ? helperId : undefined]
        .filter(Boolean)
        .join(' ') || undefined;

    const setContainerRef = useCallback(
      (node: HTMLDivElement | null) => {
        containerRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref]
    );

    const closeDropdown = useCallback((restoreFocus = false) => {
      setIsOpen(false);
      setHighlightedIndex(-1);
      if (restoreFocus) {
        triggerRef.current?.focus();
      }
    }, []);

    const openDropdown = useCallback(
      (initialIndex?: number) => {
        if (disabled) return;
        if (enableHaptics) {
          haptics.light();
        }
        setIsOpen(true);

        if (initialIndex !== undefined && initialIndex >= 0 && !options[initialIndex]?.disabled) {
          setHighlightedIndex(initialIndex);
        } else if (selectedIndex >= 0 && !options[selectedIndex]?.disabled) {
          setHighlightedIndex(selectedIndex);
        } else {
          setHighlightedIndex(findFirstEnabledIndex(options));
        }
      },
      [disabled, enableHaptics, options, selectedIndex]
    );

    const handleSelect = useCallback(
      (val: string, isDisabled?: boolean) => {
        if (isDisabled || disabled) return;
        if (enableHaptics) {
          haptics.light();
        }
        if (controlledValue === undefined) {
          setInternalValue(val);
        }
        onChange?.(val);
        closeDropdown(true);
      },
      [closeDropdown, controlledValue, disabled, enableHaptics, onChange]
    );

    const toggleDropdown = () => {
      if (disabled) return;
      if (isOpen) {
        closeDropdown(false);
      } else {
        openDropdown();
      }
    };

    // Suscribir listeners únicamente cuando el menú está abierto
    useEffect(() => {
      if (!isOpen) return;

      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          closeDropdown(false);
        }
      };

      const handleDocumentKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          closeDropdown(true);
        }
      };

      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleDocumentKeyDown);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleDocumentKeyDown);
      };
    }, [isOpen, closeDropdown]);

    // Mantener visible la opción resaltada al navegar con teclado
    useEffect(() => {
      if (!isOpen || highlightedIndex < 0) return;
      optionRefs.current[highlightedIndex]?.scrollIntoView({ block: 'nearest' });
    }, [isOpen, highlightedIndex]);

    const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
      if (disabled) return;

      switch (e.key) {
        case 'ArrowDown': {
          e.preventDefault();
          if (!isOpen) {
            openDropdown();
          } else {
            const next =
              highlightedIndex < 0
                ? findFirstEnabledIndex(options)
                : findNextEnabledIndex(options, highlightedIndex, 1);
            setHighlightedIndex(next);
          }
          break;
        }
        case 'ArrowUp': {
          e.preventDefault();
          if (!isOpen) {
            openDropdown(
              selectedIndex >= 0 && !options[selectedIndex]?.disabled
                ? selectedIndex
                : findLastEnabledIndex(options)
            );
          } else {
            const prev =
              highlightedIndex < 0
                ? findLastEnabledIndex(options)
                : findNextEnabledIndex(options, highlightedIndex, -1);
            setHighlightedIndex(prev);
          }
          break;
        }
        case 'Home': {
          e.preventDefault();
          const first = findFirstEnabledIndex(options);
          if (!isOpen) {
            openDropdown(first);
          } else {
            setHighlightedIndex(first);
          }
          break;
        }
        case 'End': {
          e.preventDefault();
          const last = findLastEnabledIndex(options);
          if (!isOpen) {
            openDropdown(last);
          } else {
            setHighlightedIndex(last);
          }
          break;
        }
        case 'Enter':
        case ' ': {
          e.preventDefault();
          if (!isOpen) {
            openDropdown();
          } else if (highlightedIndex >= 0 && options[highlightedIndex]) {
            const opt = options[highlightedIndex];
            handleSelect(opt.value, opt.disabled);
          } else {
            closeDropdown(true);
          }
          break;
        }
        case 'Escape': {
          if (isOpen) {
            e.preventDefault();
            closeDropdown(true);
          }
          break;
        }
        case 'Tab': {
          if (isOpen) {
            closeDropdown(false);
          }
          break;
        }
        default:
          break;
      }
    };

    const activeOptionId =
      isOpen && highlightedIndex >= 0 && options[highlightedIndex]
        ? `${selectId}-option-${highlightedIndex}`
        : undefined;

    return (
      <div
        ref={setContainerRef}
        className={cn('relative w-full space-y-1.5', containerClassName)}
        {...props}
      >
        {label && (
          <label
            id={labelId}
            htmlFor={selectId}
            className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground select-none"
          >
            {label}
          </label>
        )}

        <button
          ref={triggerRef}
          id={selectId}
          type="button"
          role="combobox"
          disabled={disabled}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls={listboxId}
          aria-activedescendant={activeOptionId}
          aria-labelledby={ariaLabelledBy ?? (label ? labelId : undefined)}
          aria-label={!label ? ariaLabel : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          onClick={toggleDropdown}
          onKeyDown={handleTriggerKeyDown}
          className={cn(
            'w-full min-h-[44px] h-11 rounded-2xl border px-4 py-2.5 flex items-center justify-between text-left text-sm transition-colors motion-reduce:transition-none select-none outline-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            'bg-surface-sunken text-foreground',
            isOpen
              ? 'border-ring ring-2 ring-ring/30 shadow-glow'
              : 'border-border hover:border-border-hover',
            error && 'border-destructive focus-visible:ring-destructive/30 ring-destructive/30',
            disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
            className
          )}
        >
          <span
            className={cn(
              'truncate',
              !selectedOption ? 'text-muted-foreground/60' : 'text-foreground font-medium'
            )}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>

          <motion.span
            aria-hidden="true"
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.2, ease: 'easeInOut' }}
            className="text-muted-foreground shrink-0 ml-2 inline-flex"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
        </button>

        {name && <input type="hidden" name={name} value={selectedValue} />}

        <AnimatePresence>
          {isOpen && (
            <motion.div
              id={listboxId}
              role="listbox"
              aria-labelledby={label ? labelId : undefined}
              aria-label={!label ? (ariaLabel ?? placeholder) : undefined}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: 'spring', duration: 0.22, bounce: 0 }
              }
              className="absolute z-50 w-full mt-2 p-1.5 rounded-2xl border border-border bg-card/95 backdrop-blur-2xl shadow-glass max-h-60 overflow-y-auto custom-scrollbar space-y-0.5"
            >
              {options.length === 0 ? (
                <div className="px-3.5 py-3 text-center text-xs text-muted-foreground select-none">
                  {emptyText}
                </div>
              ) : (
                options.map((opt, index) => {
                  const isSelected = opt.value === selectedValue;
                  const isHighlighted = index === highlightedIndex;
                  return (
                    <div
                      key={opt.value}
                      ref={(el) => {
                        optionRefs.current[index] = el;
                      }}
                      id={`${selectId}-option-${index}`}
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={opt.disabled || undefined}
                      onMouseEnter={() => {
                        if (!opt.disabled) {
                          setHighlightedIndex(index);
                        }
                      }}
                      onClick={() => handleSelect(opt.value, opt.disabled)}
                      className={cn(
                        'flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-colors motion-reduce:transition-none select-none',
                        opt.disabled
                          ? 'opacity-40 cursor-not-allowed text-muted-foreground'
                          : isSelected
                            ? cn(
                                'bg-accent/15 text-accent font-semibold cursor-pointer',
                                isHighlighted && 'ring-1 ring-ring/50'
                              )
                            : cn(
                                'text-card-foreground cursor-pointer',
                                isHighlighted
                                  ? 'bg-foreground/10 text-foreground'
                                  : 'hover:bg-foreground/10 hover:text-foreground'
                              )
                      )}
                    >
                      <span className="truncate">{opt.label}</span>
                      {isSelected && (
                        <Check
                          aria-hidden="true"
                          className="w-4 h-4 text-accent shrink-0 stroke-[2.5]"
                        />
                      )}
                    </div>
                  );
                })
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {error && (
          <p id={errorId} role="alert" className="text-xs font-medium text-destructive mt-1">
            {error}
          </p>
        )}
        {!error && helperText && (
          <p id={helperId} className="text-xs text-muted-foreground mt-1">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

SelectField.displayName = 'SelectField';
