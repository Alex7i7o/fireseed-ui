/* Developed by FireSeed - Fueling Innovation */
import React, { useEffect, useRef, useId } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { lockBodyScroll } from '../../utils/scrollLock';
import { useMediaQuery } from '../../utils/useMediaQuery';
import { useFireSeedTheme } from '../Provider';
import { Button } from '../Button';

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: ModalSize;
  closeOnBackdropClick?: boolean;
  closeLabel?: string;
  role?: 'dialog' | 'alertdialog';
  ariaLabel?: string;
  className?: string;
  showCloseButton?: boolean;
}

const MODAL_SIZES: Record<ModalSize, string> = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl'
};

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]):not([disabled])';

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'md',
  closeOnBackdropClick = true,
  closeLabel = 'Cerrar modal',
  role = 'dialog',
  ariaLabel,
  className,
  showCloseButton = true
}: ModalProps) {
  const isMobile = useMediaQuery('(max-width: 640px)');
  const prefersReducedMotion = useReducedMotion();
  const { cssVariables } = useFireSeedTheme();
  const titleId = useId();
  const descId = useId();
  const modalRef = useRef<HTMLDivElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  // Bloqueo de scroll ref-counted (soporta modales anidados y nunca pisa overflow con isOpen=false)
  useEffect(() => {
    if (!isOpen) return;
    return lockBodyScroll();
  }, [isOpen]);

  // Gestión de foco al abrir/cerrar con limpieza de timer en cleanup
  useEffect(() => {
    if (typeof document === 'undefined' || !isOpen) return;

    previousActiveElementRef.current = document.activeElement as HTMLElement | null;

    const focusTimer = window.setTimeout(() => {
      if (!modalRef.current) return;
      const focusables = modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
      if (focusables.length > 0) {
        focusables[0].focus();
      } else {
        modalRef.current.focus();
      }
    }, 50);

    return () => {
      window.clearTimeout(focusTimer);
      if (
        previousActiveElementRef.current &&
        typeof previousActiveElementRef.current.focus === 'function'
      ) {
        previousActiveElementRef.current.focus();
      }
    };
  }, [isOpen]);

  // Accesibilidad WAI-ARIA: Escape y Focus Trap robusto
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) {
          e.preventDefault();
          modalRef.current.focus();
          return;
        }

        const firstElement = focusables[0];
        const lastElement = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (e.shiftKey) {
          if (
            active === firstElement ||
            active === modalRef.current ||
            !modalRef.current.contains(active)
          ) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (active === lastElement || !modalRef.current.contains(active)) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const panelTransition = prefersReducedMotion
    ? { duration: 0 }
    : { type: 'spring' as const, bounce: 0, duration: 0.35 };

  const backdropTransition = prefersReducedMotion ? { duration: 0 } : { duration: 0.25 };

  const panelMotion = prefersReducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 }
      }
    : isMobile
      ? {
          initial: { y: '100%', opacity: 1 },
          animate: { y: 0, opacity: 1 },
          exit: { y: '100%', opacity: 1 }
        }
      : {
          initial: { scale: 0.95, opacity: 0 },
          animate: { scale: 1, opacity: 1 },
          exit: { scale: 0.95, opacity: 0 }
        };

  const content = (
    <AnimatePresence>
      {isOpen && (
        <div
          style={cssVariables as React.CSSProperties}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-hidden"
        >
          {/* Backdrop Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: backdropTransition }}
            exit={{ opacity: 0, transition: backdropTransition }}
            className={cn(
              'fixed inset-0 bg-background/70 backdrop-blur-md',
              closeOnBackdropClick ? 'cursor-pointer' : 'cursor-default'
            )}
            onClick={closeOnBackdropClick ? onClose : undefined}
            aria-hidden="true"
          />

          {/* Modal / Bottom Sheet Box con Roles WAI-ARIA */}
          <motion.div
            ref={modalRef}
            role={role}
            aria-modal="true"
            aria-labelledby={title ? titleId : undefined}
            aria-label={!title ? ariaLabel : undefined}
            aria-describedby={description ? descId : undefined}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            initial={panelMotion.initial}
            animate={panelMotion.animate}
            exit={panelMotion.exit}
            transition={panelTransition}
            className={cn(
              'relative z-10 w-full bg-card text-card-foreground shadow-glass flex flex-col overflow-hidden outline-none',
              isMobile
                ? 'mt-auto rounded-t-[32px] rounded-b-none border-t border-border border-x-0 border-b-0 pb-[calc(1rem+env(safe-area-inset-bottom))] max-h-[90dvh]'
                : cn('rounded-2xl sm:w-[90%] m-auto max-h-[88vh] border border-border', MODAL_SIZES[size]),
              className
            )}
          >
            {/* Grabber handle for touch on mobile */}
            {isMobile && (
              <div
                className={cn(
                  'flex w-full items-center justify-center pt-3 pb-1 shrink-0',
                  closeOnBackdropClick ? 'cursor-pointer' : 'cursor-default'
                )}
                onClick={closeOnBackdropClick ? onClose : undefined}
                aria-hidden="true"
              >
                <div className="h-1.5 w-12 rounded-full bg-muted/30" />
              </div>
            )}

            {(title || description || showCloseButton) && (
              <div
                className={cn(
                  'flex items-center justify-between border-b border-border px-6 py-4 shrink-0',
                  isMobile && 'pt-2'
                )}
              >
                <div className="pr-3">
                  {title && (
                    <h2
                      id={titleId}
                      className="text-lg sm:text-xl font-bold tracking-tight text-card-foreground"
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
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={onClose}
                    className="rounded-full text-muted hover:text-foreground focus-visible:ring-ring shrink-0 ml-auto"
                    aria-label={closeLabel}
                  >
                    <X size={20} aria-hidden="true" />
                  </Button>
                )}
              </div>
            )}

            <div className="p-6 overflow-y-auto flex-1 min-h-0 custom-scrollbar overscroll-contain">
              {children}
            </div>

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

  return typeof document !== 'undefined' ? createPortal(content, document.body) : null;
}
