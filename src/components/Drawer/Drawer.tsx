/* Developed by FireSeed - Fueling Innovation */
import React, { useEffect, useRef, useId } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';
import { lockBodyScroll } from '../../utils/scrollLock';
import { useFireSeedTheme } from '../Provider';
import { Button } from '../Button';

export type DrawerPosition = 'left' | 'right';

export type DrawerSize = 'sm' | 'md' | 'lg' | 'xl';

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  position?: DrawerPosition;
  size?: DrawerSize;
  children: React.ReactNode;
  footer?: React.ReactNode;
  showCloseButton?: boolean;
  closeLabel?: string;
  ariaLabel?: string;
  className?: string;
  enableHaptics?: boolean;
}

const DRAWER_SIZE_CLASSES: Record<DrawerSize, string> = {
  sm: 'max-w-xs',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-2xl',
};

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]):not([disabled])';

export function Drawer({
  isOpen,
  onClose,
  title,
  description,
  position = 'right',
  size = 'md',
  children,
  footer,
  showCloseButton = true,
  closeLabel = 'Cerrar panel',
  ariaLabel,
  className,
  enableHaptics = true,
}: DrawerProps) {
  const titleId = useId();
  const descId = useId();
  const prefersReducedMotion = useReducedMotion();
  const { cssVariables } = useFireSeedTheme();
  const drawerRef = useRef<HTMLDivElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);
  const enableHapticsRef = useRef(enableHaptics);

  useEffect(() => {
    enableHapticsRef.current = enableHaptics;
  }, [enableHaptics]);

  // Bloqueo de scroll ref-counted (nunca altera el body cuando monta cerrado)
  useEffect(() => {
    if (!isOpen) return;
    return lockBodyScroll();
  }, [isOpen]);

  // Gestión de foco, háptica y restauración limpia al cerrar o desmontar
  useEffect(() => {
    if (typeof document === 'undefined' || !isOpen) return;

    previousActiveElementRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    if (enableHapticsRef.current) {
      haptics.light();
    }

    const focusTimer = window.setTimeout(() => {
      if (!drawerRef.current) return;
      const focusables = drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        drawerRef.current.focus();
      }
    }, 50);

    return () => {
      window.clearTimeout(focusTimer);
      if (
        previousActiveElementRef.current &&
        previousActiveElementRef.current.isConnected
      ) {
        previousActiveElementRef.current.focus();
      }
      previousActiveElementRef.current = null;
    };
  }, [isOpen]);

  // Accesibilidad WAI-ARIA: Escape y Focus Trap completo
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
        if (focusables.length === 0) {
          e.preventDefault();
          drawerRef.current.focus();
          return;
        }

        const firstElement = focusables[0];
        const lastElement = focusables[focusables.length - 1];
        const activeElement = document.activeElement;

        if (e.shiftKey) {
          if (
            activeElement === firstElement ||
            activeElement === drawerRef.current ||
            !drawerRef.current.contains(activeElement)
          ) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (
            activeElement === lastElement ||
            !drawerRef.current.contains(activeElement)
          ) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const isRight = position === 'right';
  const hiddenX = isRight ? '100%' : '-100%';

  const drawerContent = (
    <AnimatePresence>
      {isOpen && (
        <div
          style={cssVariables as React.CSSProperties}
          className="fixed inset-0 z-50 flex pointer-events-none"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 bg-background/75 backdrop-blur-sm pointer-events-auto"
          />

          {/* Panel Lateral con Roles WAI-ARIA */}
          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
            aria-label={!title ? ariaLabel : undefined}
            aria-describedby={description ? descId : undefined}
            tabIndex={-1}
            initial={prefersReducedMotion ? { opacity: 0 } : { x: hiddenX }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: hiddenX }}
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : { type: 'spring', damping: 30, stiffness: 350 }
            }
            className={cn(
              'relative z-50 w-full h-full bg-primary border-border text-foreground shadow-glass flex flex-col pointer-events-auto overflow-hidden custom-scrollbar outline-none',
              isRight ? 'ml-auto border-l' : 'mr-auto border-r',
              DRAWER_SIZE_CLASSES[size],
              className
            )}
          >
            {/* Cabecera */}
            {(title || description || showCloseButton) && (
              <div className="flex items-center justify-between border-b border-border px-6 py-4 shrink-0 bg-card">
                <div className="pr-3 min-w-0">
                  {title && (
                    <h2
                      id={titleId}
                      className="text-lg font-bold font-display tracking-tight text-card-foreground truncate"
                    >
                      {title}
                    </h2>
                  )}
                  {description && (
                    <p id={descId} className="text-xs text-muted-foreground mt-0.5">
                      {description}
                    </p>
                  )}
                </div>
                {showCloseButton && (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={onClose}
                    enableHaptics={enableHaptics}
                    aria-label={closeLabel}
                    className="rounded-full text-muted-foreground hover:text-foreground hover:bg-card/70"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </Button>
                )}
              </div>
            )}

            {/* Contenido scrolleable */}
            <div className="p-6 overflow-y-auto flex-1 min-h-0 custom-scrollbar">
              {children}
            </div>

            {/* Pie opcional */}
            {footer && (
              <div className="border-t border-border px-6 py-4 shrink-0 bg-card">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return typeof document !== 'undefined' ? createPortal(drawerContent, document.body) : null;
}
