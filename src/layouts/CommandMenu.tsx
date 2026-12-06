/* Developed by FireSeed - Fueling Innovation */
import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Search, X, ArrowRight, Layers, Sparkles, Box } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { docsMenu } from '../doc-router/docsMenu';
import { haptics } from '../utils/haptics';
import { lockBodyScroll } from '../utils/scrollLock';
import { cn } from '../utils/cn';

export interface CommandMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onToggle?: () => void;
  className?: string;
}

export function CommandMenu({ isOpen, onClose, onToggle, className }: CommandMenuProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const allItems = useMemo(
    () =>
      docsMenu.flatMap((section) =>
        section.items.map((item) => ({ ...item, category: section.title }))
      ),
    []
  );

  const filtered = useMemo(() => {
    const normalize = (value: string) =>
      value
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

    const q = normalize(query.trim());
    if (!q) return allItems;
    return allItems.filter(
      (item) =>
        normalize(item.label).includes(q) ||
        normalize(item.category).includes(q) ||
        normalize(item.href).includes(q)
    );
  }, [allItems, query]);

  const safeActiveIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  const handleClose = useCallback(() => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  }, [onClose]);

  const handleSelect = useCallback(
    (href: string) => {
      haptics.light();
      navigate(href);
      handleClose();
    },
    [navigate, handleClose]
  );

  // Bloquear scroll del body mientras está abierto
  useEffect(() => {
    if (!isOpen) return;
    return lockBodyScroll();
  }, [isOpen]);

  // Mantener visible el ítem activo al navegar con flechas
  useEffect(() => {
    if (!isOpen) return;
    const activeEl = itemRefs.current[safeActiveIndex];
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [isOpen, safeActiveIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (onToggle) {
          onToggle();
        } else if (isOpen) {
          handleClose();
        }
        return;
      }
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[safeActiveIndex]) {
        e.preventDefault();
        handleSelect(filtered[safeActiveIndex].href);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose, onToggle, filtered, safeActiveIndex, handleSelect]);

  const getCategoryIcon = (category: string) => {
    if (category.includes('Átomos')) return <Box className="w-3.5 h-3.5 text-accent" aria-hidden="true" />;
    if (category.includes('Moléculas')) return <Sparkles className="w-3.5 h-3.5 text-muted" aria-hidden="true" />;
    return <Layers className="w-3.5 h-3.5 text-success" aria-hidden="true" />;
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Buscador de componentes"
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 pointer-events-none"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-md pointer-events-auto"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -8 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -8 }}
            transition={prefersReducedMotion ? { duration: 0.1 } : { type: 'spring', duration: 0.3, bounce: 0 }}
            className={cn(
              'relative z-50 w-full max-w-xl rounded-2xl border border-border bg-surface-sunken shadow-2xl overflow-hidden pointer-events-auto flex flex-col max-h-[75vh]',
              className
            )}
          >
            {/* Input Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border bg-card/30">
              <Search className="w-5 h-5 text-accent shrink-0" aria-hidden="true" />
              <input
                autoFocus
                type="text"
                role="combobox"
                aria-expanded={true}
                aria-autocomplete="list"
                aria-label="Buscar componente, átomo o molécula"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Buscar componente, átomo, molécula..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Limpiar búsqueda"
                  onClick={() => {
                    setQuery('');
                    setActiveIndex(0);
                  }}
                  className="p-1 rounded-md text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono text-muted-foreground bg-card border border-border rounded">
                  ESC
                </kbd>
              )}
            </div>

            {/* List Results */}
            <div role="listbox" aria-label="Resultados de búsqueda" className="overflow-y-auto p-2 space-y-1 custom-scrollbar">
              {filtered.length > 0 ? (
                filtered.map((item, idx) => {
                  const isActive = idx === safeActiveIndex;
                  return (
                    <button
                      key={item.href}
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onClick={() => handleSelect(item.href)}
                      onMouseEnter={() => setActiveIndex(idx)}
                      className={cn(
                        'w-full text-left flex items-center justify-between p-3 rounded-xl cursor-pointer text-foreground transition-colors group select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        isActive
                          ? 'bg-card border border-accent/40'
                          : 'hover:bg-card/60 border border-transparent'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-1.5 rounded-lg bg-card border border-border">
                          {getCategoryIcon(item.category)}
                        </div>
                        <div>
                          <span
                            className={cn(
                              'text-sm font-semibold transition-colors',
                              isActive ? 'text-accent' : 'text-foreground group-hover:text-accent'
                            )}
                          >
                            {item.label}
                          </span>
                          <span className="text-xs text-muted-foreground block">{item.category}</span>
                        </div>
                      </div>

                      <ArrowRight
                        aria-hidden="true"
                        className={cn(
                          'w-4 h-4 transition-all',
                          isActive
                            ? 'text-accent translate-x-1'
                            : 'text-muted-foreground/50 group-hover:text-accent group-hover:translate-x-1'
                        )}
                      />
                    </button>
                  );
                })
              ) : (
                <div className="p-8 text-center text-sm text-muted-foreground">
                  No se encontraron componentes para &ldquo;{query}&rdquo;
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-2 border-t border-border bg-card/40 flex items-center justify-between text-[11px] text-muted-foreground">
              <span>Navegá con ↑ ↓ y Enter</span>
              <span className="text-accent font-mono">FireSeed UI</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
