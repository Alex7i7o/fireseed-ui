/* Developed by FireSeed - Fueling Innovation */
import React, { useState, useEffect, useCallback, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { MessageSquare, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Badge } from '../Badge';
import { useFireSeedTheme } from '../Provider';
import { ChatView } from './ChatView';
import type { ChatWidgetProps } from './Chat.types';

export const ChatWidget = React.forwardRef<HTMLDivElement, ChatWidgetProps>(
  (
    {
      position = 'bottom-right',
      defaultOpen = false,
      isOpen: controlledOpen,
      onOpenChange,
      badgeCount = 0,
      triggerIcon,
      triggerLabel,
      closeTriggerLabel,
      portal = true,
      ...chatProps
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const { cssVariables } = useFireSeedTheme();
    const dialogId = useId();
    const triggerBtnRef = useRef<HTMLButtonElement>(null);

    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;

    const handleToggle = useCallback(
      (nextState: boolean) => {
        if (controlledOpen === undefined) {
          setInternalOpen(nextState);
        }
        onOpenChange?.(nextState);
      },
      [controlledOpen, onOpenChange]
    );

    const handleClose = useCallback(() => {
      handleToggle(false);
      triggerBtnRef.current?.focus();
    }, [handleToggle]);

    // Cierre accesible mediante tecla Escape
    useEffect(() => {
      if (!isOpen) return;

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          e.preventDefault();
          handleClose();
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, handleClose]);

    const openAriaLabel =
      triggerLabel ?? chatProps.labels?.openWidgetAria ?? 'Abrir chat';
    const closeAriaLabel =
      closeTriggerLabel ?? chatProps.labels?.closeWidgetAria ?? 'Cerrar chat';
    const activeTriggerLabel = isOpen ? closeAriaLabel : openAriaLabel;

    const posClasses =
      position === 'bottom-right' ? 'right-4 sm:right-6' : 'left-4 sm:left-6';

    const widgetContent = (
      <div
        ref={ref}
        style={portal ? (cssVariables as React.CSSProperties) : undefined}
        className="relative font-sans"
      >
        {/* ======================================================== */}
        {/* 1. VENTANA FLOTANTE (ADAPTABLE A FULLSCREEN EN MOBILE)   */}
        {/* ======================================================== */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              id={dialogId}
              role="dialog"
              aria-label={chatProps.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 16, scale: 0.94 }
              }
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: 'spring', damping: 25, stiffness: 320 }
              }
              className={cn(
                'fixed z-50 inset-0 sm:inset-auto sm:bottom-22 sm:w-[400px] sm:h-[580px] sm:max-h-[85vh] sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden bg-surface-sunken sm:border sm:border-border',
                posClasses
              )}
            >
              <ChatView
                {...chatProps}
                onClose={handleClose}
                className={cn(
                  'h-full border-0 rounded-none sm:rounded-2xl',
                  chatProps.className
                )}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* ======================================================== */}
        {/* 2. BOTÓN DISPARADOR FLOTANTE (OCULTO EN MOBILE AL ABRIR) */}
        {/* ======================================================== */}
        <div
          className={cn(
            'fixed bottom-4 sm:bottom-6 z-50',
            posClasses,
            isOpen ? 'hidden sm:flex' : 'flex'
          )}
        >
          <motion.button
            ref={triggerBtnRef}
            type="button"
            whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
            transition={prefersReducedMotion ? { duration: 0 } : undefined}
            onClick={() => handleToggle(!isOpen)}
            aria-expanded={isOpen}
            aria-haspopup="dialog"
            aria-controls={isOpen ? dialogId : undefined}
            aria-label={activeTriggerLabel}
            title={activeTriggerLabel}
            className="relative w-14 h-14 rounded-full bg-accent text-accent-foreground hover:bg-accent-hover shadow-glow flex items-center justify-center cursor-pointer transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.span
                  key="close"
                  initial={prefersReducedMotion ? false : { rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { rotate: 90, opacity: 0 }}
                  transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.15 }}
                >
                  <X aria-hidden="true" className="w-6 h-6 stroke-[2.5]" />
                </motion.span>
              ) : (
                <motion.span
                  key="chat"
                  initial={prefersReducedMotion ? false : { rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { rotate: -90, opacity: 0 }}
                  transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.15 }}
                >
                  {triggerIcon || (
                    <MessageSquare aria-hidden="true" className="w-6 h-6 stroke-[2.5]" />
                  )}
                </motion.span>
              )}
            </AnimatePresence>

            {/* Badge de mensajes no leídos */}
            {!isOpen && badgeCount > 0 && (
              <motion.span
                initial={prefersReducedMotion ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={prefersReducedMotion ? { duration: 0 } : undefined}
                className="absolute -top-1 -right-1"
              >
                <Badge
                  size="sm"
                  className="px-1.5 py-0.5 min-w-[20px] h-5 justify-center bg-destructive text-primary-foreground border-2 border-surface-sunken text-[10px] font-extrabold shadow-md"
                >
                  {badgeCount > 99 ? '99+' : badgeCount}
                </Badge>
              </motion.span>
            )}
          </motion.button>
        </div>
      </div>
    );

    if (portal && typeof document !== 'undefined') {
      return createPortal(widgetContent, document.body);
    }

    return widgetContent;
  }
);

ChatWidget.displayName = 'ChatWidget';
