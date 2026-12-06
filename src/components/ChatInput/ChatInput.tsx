/* Developed by FireSeed - Fueling Innovation */
import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Paperclip, Loader2, Sparkles } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useFireSeedMotion } from '../Provider';
import { Button } from '../Button';

export interface ChatInputProps
  extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onChange' | 'onSubmit'> {
  /** Valor actual del texto */
  value: string;
  /** Callback al cambiar el texto */
  onChange: (value: string) => void;
  /** Callback al enviar mensaje */
  onSend: () => void;
  /** Texto del placeholder */
  placeholder?: string;
  /** Si el input está deshabilitado */
  disabled?: boolean;
  /** Indicador de carga (ej: IA procesando) */
  isLoading?: boolean;
  /** Callback opcional para adjuntar archivos */
  onAttach?: () => void;
  /** Sugerencias rápidas que aparecen en un carrusel sobre la barra */
  quickPrompts?: string[];
  /** Callback al hacer clic en una sugerencia rápida */
  onSelectPrompt?: (prompt: string) => void;
  /** Permitir múltiples líneas (auto-resize) */
  multiline?: boolean;
  /** Etiqueta accesible para el campo de texto */
  inputAriaLabel?: string;
  /** Etiqueta accesible para el botón de enviar */
  sendAriaLabel?: string;
  /** Etiqueta accesible para el botón de adjuntar */
  attachAriaLabel?: string;
}

export const ChatInput = React.forwardRef<HTMLFormElement, ChatInputProps>(
  (
    {
      value,
      onChange,
      onSend,
      placeholder = 'Escribe un mensaje...',
      disabled = false,
      isLoading = false,
      onAttach,
      quickPrompts,
      onSelectPrompt,
      multiline = true,
      inputAriaLabel = 'Mensaje',
      sendAriaLabel = 'Enviar mensaje',
      attachAriaLabel = 'Adjuntar archivo',
      className,
      ...props
    },
    ref
  ) => {
    const m = useFireSeedMotion();
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const isBlocked = disabled || isLoading;
    const canSend = Boolean(value.trim()) && !isBlocked;

    // Auto-resize de la altura del textarea para no romper en mobile
    useEffect(() => {
      if (multiline && textareaRef.current) {
        textareaRef.current.style.height = 'auto';
        const scrollH = textareaRef.current.scrollHeight;
        textareaRef.current.style.height = `${Math.min(scrollH, 120)}px`;
      }
    }, [value, multiline]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement | HTMLInputElement>) => {
      if (e.nativeEvent.isComposing) return;
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (canSend) {
          onSend();
        }
      }
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (canSend) {
        onSend();
      }
    };

    return (
      <form
        ref={ref}
        onSubmit={handleSubmit}
        aria-busy={isLoading || undefined}
        className={cn(
          'w-full bg-surface-sunken/95 border-t border-border p-2.5 sm:p-3 backdrop-blur-md',
          className
        )}
        {...props}
      >
        {/* Sugerencias Rápidas / Quick Prompts superiores */}
        {quickPrompts && quickPrompts.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-1 hide-scrollbar">
            <AnimatePresence mode="popLayout" initial={false}>
              {quickPrompts.map((prompt, i) => (
                <motion.button
                  key={`${prompt}-${i}`}
                  layout={!m.reduced}
                  type="button"
                  disabled={isBlocked}
                  initial={m.reduced ? false : { opacity: 0, scale: 0.92, y: 4 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={m.reduced ? { opacity: 0 } : { opacity: 0, scale: 0.92 }}
                  whileHover={m.reduced || isBlocked ? undefined : { scale: 1.03, y: -1 }}
                  whileTap={m.reduced || isBlocked ? undefined : { scale: 0.96 }}
                  transition={m.tactile}
                  onClick={() => (onSelectPrompt ? onSelectPrompt(prompt) : onChange(prompt))}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-medium bg-card hover:bg-card/80 text-foreground border border-border hover:border-border-hover whitespace-nowrap transition-colors motion-reduce:transition-none shrink-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Sparkles aria-hidden="true" className="w-2.5 h-2.5 text-accent shrink-0" />
                  <span>{prompt}</span>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Fila de entrada y botones */}
        <div className="flex items-end gap-2">
          {onAttach && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onAttach}
              disabled={isBlocked}
              aria-label={attachAriaLabel}
              title={attachAriaLabel}
              className="min-h-[40px] min-w-[40px] h-10 w-10 sm:h-11 sm:w-11 rounded-xl text-muted-foreground hover:text-foreground hover:bg-card shrink-0"
            >
              <Paperclip aria-hidden="true" className="w-4 h-4" />
            </Button>
          )}

          <div className="flex-1 min-w-0 relative rounded-xl bg-card/60 border border-border focus-within:border-ring focus-within:ring-1 focus-within:ring-ring/40 transition-colors motion-reduce:transition-none">
            {multiline ? (
              <textarea
                ref={textareaRef}
                rows={1}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isBlocked}
                placeholder={placeholder}
                aria-label={inputAriaLabel}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/60 bg-transparent resize-none focus:outline-none max-h-32 leading-relaxed custom-scrollbar"
              />
            ) : (
              <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isBlocked}
                placeholder={placeholder}
                aria-label={inputAriaLabel}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/60 bg-transparent focus:outline-none leading-relaxed"
              />
            )}
          </div>

          {/* Botón Enviar */}
          <motion.button
            type="submit"
            disabled={!canSend}
            aria-label={sendAriaLabel}
            aria-busy={isLoading || undefined}
            title={`${sendAriaLabel} (Enter)`}
            whileHover={m.reduced || !canSend ? undefined : { scale: 1.05 }}
            whileTap={m.reduced || !canSend ? undefined : { scale: 0.94 }}
            transition={m.tactile}
            className="p-2.5 sm:p-3 rounded-xl bg-accent text-accent-foreground hover:bg-accent-hover font-bold shadow-xs disabled:opacity-40 transition-colors motion-reduce:transition-none shrink-0 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {isLoading ? (
              <Loader2
                aria-hidden="true"
                className="w-4 h-4 animate-spin motion-reduce:animate-none"
              />
            ) : (
              <Send aria-hidden="true" className="w-4 h-4" />
            )}
          </motion.button>
        </div>
      </form>
    );
  }
);

ChatInput.displayName = 'ChatInput';
