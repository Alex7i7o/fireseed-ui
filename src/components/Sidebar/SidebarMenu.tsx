/* Developed by FireSeed - Fueling Innovation */
import React, { useState, useEffect, useRef, useId, useMemo } from 'react';
import { Search, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SidebarLink } from './SidebarLink';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';

export interface SidebarItem {
  label: string;
  href: string;
}

export interface SidebarSection {
  title: string;
  items: SidebarItem[];
}

/** Alias retrocompatible para consumidores existentes */
export type MenuItem = SidebarItem;

/** Alias retrocompatible para consumidores existentes */
export type MenuSection = SidebarSection;

export interface SidebarMenuProps {
  sections: SidebarSection[];
  currentPath: string;
  linkComponent?: React.ElementType;
  linkPropName?: 'to' | 'href';
  onClick?: () => void;
  defaultCollapsed?: boolean;
  autoScrollActive?: boolean;
  searchable?: boolean;
  searchPlaceholder?: string;
  emptySearchText?: string;
  className?: string;
}

export function SidebarMenu({
  sections,
  currentPath,
  linkComponent,
  linkPropName,
  onClick,
  defaultCollapsed = true,
  autoScrollActive = false,
  searchable = true,
  searchPlaceholder = 'Filtrar...',
  emptySearchText = 'Sin resultados',
  className,
}: SidebarMenuProps) {
  const menuId = useId();
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState('');
  const activeItemRef = useRef<HTMLLIElement>(null);

  const sectionTitlesKey = useMemo(
    () => sections.map((sec) => sec.title).join('\u0000'),
    [sections]
  );

  const syncKey = `${currentPath}\u0001${defaultCollapsed ? '1' : '0'}\u0001${sectionTitlesKey}`;

  const baseOpenSections = useMemo(() => {
    const map: Record<string, boolean> = {};
    sections.forEach((sec) => {
      const hasActive = sec.items.some((item) => item.href === currentPath);
      map[sec.title] = defaultCollapsed ? hasActive : true;
    });
    return map;
  }, [sections, currentPath, defaultCollapsed]);

  const [toggleState, setToggleState] = useState<{
    syncKey: string;
    overrides: Record<string, boolean>;
  }>(() => ({
    syncKey,
    overrides: {},
  }));

  const activeOverrides = toggleState.syncKey === syncKey ? toggleState.overrides : {};

  // Scroll enfocado hacia el elemento activo (especialmente en dispositivos móviles)
  useEffect(() => {
    if (!autoScrollActive) return;
    const timer = window.setTimeout(() => {
      if (activeItemRef.current) {
        activeItemRef.current.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'center',
        });
      }
    }, 250);
    return () => window.clearTimeout(timer);
  }, [currentPath, autoScrollActive, prefersReducedMotion]);

  const toggleSection = (title: string) => {
    haptics.light();
    setToggleState((prev) => {
      const currentOverrides = prev.syncKey === syncKey ? prev.overrides : {};
      const currentValue = currentOverrides[title] ?? baseOpenSections[title] ?? false;
      return {
        syncKey,
        overrides: {
          ...currentOverrides,
          [title]: !currentValue,
        },
      };
    });
  };

  const normalizedFilter = filter.trim().toLowerCase();

  const filteredSections = useMemo(() => {
    if (!normalizedFilter) return sections;
    return sections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) =>
          item.label.toLowerCase().includes(normalizedFilter)
        ),
      }))
      .filter((section) => section.items.length > 0);
  }, [sections, normalizedFilter]);

  return (
    <div className={cn('space-y-5', className)}>
      {/* Buscador Rápido del Sidebar */}
      {searchable && (
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground/70"
          />
          <input
            type="text"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label={searchPlaceholder}
            className="w-full pl-8 pr-8 py-2 text-xs bg-surface-sunken/70 hover:bg-surface-sunken border border-border rounded-xl text-foreground placeholder:text-muted-foreground/60 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30"
          />
          {filter && (
            <button
              type="button"
              onClick={() => setFilter('')}
              aria-label="Limpiar filtro"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-muted-foreground hover:text-foreground transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <X className="w-3 h-3" aria-hidden="true" />
            </button>
          )}
        </div>
      )}

      <nav className="space-y-4">
        {filteredSections.length === 0 ? (
          <p className="px-3 py-6 text-center text-xs text-muted-foreground">
            {emptySearchText}
          </p>
        ) : (
          filteredSections.map((section, index) => {
            const isOpen = normalizedFilter
              ? true
              : (activeOverrides[section.title] ?? baseOpenSections[section.title] ?? false);
            const sectionPanelId = `${menuId}-section-${index}`;

            return (
              <div key={section.title} className="space-y-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={sectionPanelId}
                  onClick={() => toggleSection(section.title)}
                  className="w-full flex items-center justify-between px-2.5 py-2 text-[11px] font-display font-bold uppercase tracking-wider text-muted hover:text-foreground rounded-xl hover:bg-card/40 transition-colors motion-reduce:transition-none cursor-pointer select-none group min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <div className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: isOpen ? 0 : -90 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.2, ease: 'easeInOut' }
                      }
                      aria-hidden="true"
                      className="text-muted-foreground group-hover:text-accent transition-colors"
                    >
                      <ChevronDown className="w-3.5 h-3.5" />
                    </motion.div>
                    <span className="group-hover:text-foreground transition-colors">
                      {section.title}
                    </span>
                  </div>

                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-card/80 text-muted-foreground border border-border group-hover:text-accent group-hover:border-accent/40 transition-colors">
                    {section.items.length}
                  </span>
                </button>

                {/* Lista de Enlaces Colapsable */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={sectionPanelId}
                      initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={prefersReducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.2, ease: 'easeInOut' }
                      }
                      className="overflow-hidden"
                    >
                      <ul className="space-y-0.5 pt-0.5 pl-3 border-l border-border ml-3">
                        {section.items.map((item) => {
                          const isActive = currentPath === item.href;
                          return (
                            <SidebarLink
                              key={item.href}
                              href={item.href}
                              label={item.label}
                              isActive={isActive}
                              as={linkComponent}
                              linkPropName={linkPropName}
                              layoutIdPrefix={menuId}
                              onClick={onClick}
                              innerRef={isActive ? activeItemRef : undefined}
                            />
                          );
                        })}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </nav>
    </div>
  );
}
