/* Developed by FireSeed - Fueling Innovation */
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bot,
  Sparkles,
  ChevronDown,
  PauseCircle,
  PlayCircle,
  Copy,
  X,
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { useFireSeedMotion } from '../Provider';
import { ChatBubble } from '../ChatBubble';
import { ChatInput } from '../ChatInput';
import { TypingIndicator } from '../TypingIndicator';
import { EmptyState } from '../EmptyState';
import type { ChatLabels, ChatViewProps } from './Chat.types';

const DEFAULT_CHAT_LABELS: Required<
  Omit<ChatLabels, 'senderLabels' | 'statusLabels'>
> = {
  statusPausedHuman: 'Atención Humana',
  statusTyping: 'Escribiendo...',
  statusOnline: 'En línea',
  statusOffline: 'Desconectado',
  pauseAI: 'Pausar IA',
  resumeAI: 'Reanudar IA',
  pauseAITitle: 'Pausar IA para hablarle vos directamente',
  resumeAITitle: 'Reanudar Asistente de IA',
  copyChat: 'Copiar conversación',
  closeChat: 'Cerrar chat',
  scrollToBottom: 'Ir al final',
  scrollToBottomAria: 'Ir a mensajes recientes',
  emptyTitle: 'Iniciá una nueva conversación',
  emptyDescription: 'El motor de IA y el historial en tiempo real aparecerán aquí.',
  messagesRegionAria: 'Historial de mensajes',
  openWidgetAria: 'Abrir chat',
  closeWidgetAria: 'Cerrar chat',
  inputAriaLabel: 'Mensaje',
  sendAriaLabel: 'Enviar mensaje',
  attachAriaLabel: 'Adjuntar archivo',
};

export const ChatView = React.forwardRef<HTMLDivElement, ChatViewProps>(
  (
    {
      messages,
      title,
      subtitle,
      status = 'online',
      avatar,
      isTyping = false,
      typingLabel = 'Asistente IA pensando...',
      quickPrompts,
      onSendMessage,
      onAttach,
      multiline = true,
      onTogglePauseAI,
      isAIPaused = false,
      onClose,
      onCopyChat,
      inputPlaceholder = 'Escribe un mensaje...',
      emptyState,
      labels,
      className,
      bubbleVariant = 'default',
      ...props
    },
    ref
  ) => {
    const m = useFireSeedMotion();
    const [inputText, setInputText] = useState('');
    const [showScrollBottom, setShowScrollBottom] = useState(false);

    const containerRef = useRef<HTMLDivElement>(null);
    const isNearBottomRef = useRef(true);
    const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const mergedLabels = {
      ...DEFAULT_CHAT_LABELS,
      ...labels,
    };

    const isHumanPaused = isAIPaused || status === 'paused_human';

    const scrollContainerToBottom = useCallback(
      (smooth = true) => {
        if (!containerRef.current) return;
        containerRef.current.scrollTo({
          top: containerRef.current.scrollHeight,
          behavior: smooth && !m.reduced ? 'smooth' : 'auto',
        });
      },
      [m.reduced]
    );

    const scheduleScrollToBottom = useCallback(() => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      scrollTimeoutRef.current = setTimeout(() => {
        scrollContainerToBottom(true);
        isNearBottomRef.current = true;
        setShowScrollBottom(false);
      }, 60);
    }, [scrollContainerToBottom]);

    // Limpieza de timers al desmontar
    useEffect(() => {
      return () => {
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current);
        }
      };
    }, []);

    // Detección de scroll del usuario
    const handleScroll = () => {
      if (!containerRef.current) return;
      const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
      const isAtBottom = scrollHeight - scrollTop - clientHeight < 100;
      isNearBottomRef.current = isAtBottom;
      setShowScrollBottom(!isAtBottom);
    };

    const handleJumpToBottom = () => {
      scrollContainerToBottom(true);
      isNearBottomRef.current = true;
      setShowScrollBottom(false);
    };

    // Scroll inteligente al recibir nuevos mensajes
    useEffect(() => {
      if (isNearBottomRef.current) {
        scrollContainerToBottom(true);
      }
    }, [messages, isTyping, scrollContainerToBottom]);

    const handleSend = () => {
      const trimmed = inputText.trim();
      if (trimmed) {
        onSendMessage?.(trimmed);
        setInputText('');
        scheduleScrollToBottom();
      }
    };

    const handleSelectQuickPrompt = (prompt: string) => {
      onSendMessage?.(prompt);
      scheduleScrollToBottom();
    };

    const renderStatusBadge = () => {
      if (isHumanPaused) {
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-destructive">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse motion-reduce:animate-none"
            />
            <span>{mergedLabels.statusPausedHuman}</span>
          </span>
        );
      }
      if (status === 'typing' || isTyping) {
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse motion-reduce:animate-none"
            />
            <span>{mergedLabels.statusTyping}</span>
          </span>
        );
      }
      if (status === 'online') {
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-success">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-success" />
            <span>{mergedLabels.statusOnline}</span>
          </span>
        );
      }
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
          <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-muted/50" />
          <span>{mergedLabels.statusOffline}</span>
        </span>
      );
    };

    return (
      <div
        ref={ref}
        className={cn(
          'flex flex-col h-full w-full bg-surface-sunken text-foreground overflow-hidden border border-border rounded-2xl shadow-xl relative',
          className
        )}
        {...props}
      >
        {/* ======================================================== */}
        {/* 1. HEADER DEL CHAT                                       */}
        {/* ======================================================== */}
        <header className="px-3.5 sm:px-4 py-3 bg-card/85 border-b border-border flex items-center justify-between gap-3 shrink-0 backdrop-blur-md z-10">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            {/* Avatar */}
            <div className="relative shrink-0">
              {avatar ? (
                avatar
              ) : (
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-surface-sunken border border-accent/40 flex items-center justify-center text-accent shadow-xs font-bold text-sm">
                  <Sparkles aria-hidden="true" className="w-4 h-4 text-accent" />
                </div>
              )}
              <span
                aria-hidden="true"
                className={cn(
                  'absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-surface-sunken',
                  isHumanPaused
                    ? 'bg-destructive'
                    : status === 'offline'
                      ? 'bg-muted/60'
                      : status === 'typing' || isTyping
                        ? 'bg-accent'
                        : 'bg-success'
                )}
              />
            </div>

            {/* Información */}
            <div className="min-w-0">
              <h3 className="font-bold text-xs sm:text-sm text-foreground truncate flex items-center gap-1.5">
                <span>{title}</span>
              </h3>
              <div className="flex items-center gap-2 truncate">
                {renderStatusBadge()}
                {subtitle && (
                  <span className="text-[10px] text-muted-foreground truncate font-mono">
                    ({subtitle})
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Acciones del Header */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {onTogglePauseAI && (
              <button
                type="button"
                onClick={onTogglePauseAI}
                aria-pressed={isHumanPaused}
                aria-label={isHumanPaused ? mergedLabels.resumeAI : mergedLabels.pauseAI}
                title={isHumanPaused ? mergedLabels.resumeAITitle : mergedLabels.pauseAITitle}
                className={cn(
                  'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isHumanPaused
                    ? 'bg-success/15 text-success border-success/30 hover:bg-success/25'
                    : 'bg-warning/15 text-warning border-warning/30 hover:bg-warning/25'
                )}
              >
                {isHumanPaused ? (
                  <>
                    <PlayCircle aria-hidden="true" className="w-3.5 h-3.5 text-success shrink-0" />
                    <span className="hidden sm:inline">{mergedLabels.resumeAI}</span>
                  </>
                ) : (
                  <>
                    <PauseCircle aria-hidden="true" className="w-3.5 h-3.5 text-warning shrink-0" />
                    <span className="hidden sm:inline">{mergedLabels.pauseAI}</span>
                  </>
                )}
              </button>
            )}

            {onCopyChat && (
              <button
                type="button"
                onClick={onCopyChat}
                className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary-hover transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                title={mergedLabels.copyChat}
                aria-label={mergedLabels.copyChat}
              >
                <Copy aria-hidden="true" className="w-4 h-4" />
              </button>
            )}

            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary-hover transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                title={mergedLabels.closeChat}
                aria-label={mergedLabels.closeChat}
              >
                <X aria-hidden="true" className="w-4 h-4" />
              </button>
            )}
          </div>
        </header>

        {/* ======================================================== */}
        {/* 2. ÁREA DE MENSAJES (SCROLL INTELIGENTE + BOTÓN FLOTANTE)*/}
        {/* ======================================================== */}
        <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden bg-background">
          <div
            ref={containerRef}
            onScroll={handleScroll}
            role="log"
            aria-live="polite"
            aria-relevant="additions text"
            aria-label={mergedLabels.messagesRegionAria}
            className="flex-1 p-3 sm:p-4 overflow-y-auto space-y-3.5 custom-scrollbar"
          >
            {messages.length === 0 ? (
              emptyState ?? (
                <div className="h-full flex items-center justify-center p-4">
                  <EmptyState
                    icon={<Bot aria-hidden="true" className="w-6 h-6" />}
                    title={mergedLabels.emptyTitle}
                    description={mergedLabels.emptyDescription}
                    className="border-border bg-card/50 p-6 sm:p-8"
                  />
                </div>
              )
            ) : (
              messages.map((msg) => (
                <ChatBubble
                  key={msg.id}
                  text={msg.text}
                  sender={msg.sender}
                  senderName={msg.senderName}
                  senderLabels={labels?.senderLabels}
                  timestamp={msg.timestamp}
                  status={msg.status}
                  statusLabels={labels?.statusLabels}
                  toolsExecuted={msg.toolsExecuted}
                  actions={msg.actions}
                  avatar={msg.avatar}
                  variant={bubbleVariant}
                />
              ))
            )}

            {/* Indicador de escritura animado */}
            {isTyping && (
              <div className="pt-1">
                <TypingIndicator label={typingLabel} variant="accent" />
              </div>
            )}
          </div>

          {/* Botón flotante para volver al fondo (anclado dentro del área de mensajes para nunca pisar quickPrompts/input) */}
          <AnimatePresence>
            {showScrollBottom && (
              <motion.button
                initial={m.reduced ? false : { opacity: 0, y: 10, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={m.reduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.92 }}
                whileHover={m.reduced ? undefined : { scale: 1.03, y: -1 }}
                whileTap={m.reduced ? undefined : { scale: 0.95, transition: m.tactile }}
                transition={m.snappy}
                type="button"
                onClick={handleJumpToBottom}
                className="absolute bottom-3 right-4 bg-card/95 text-foreground hover:text-accent border border-border hover:border-border-hover px-3 py-1.5 rounded-full text-xs font-bold shadow-xl backdrop-blur-md flex items-center gap-1.5 z-20 cursor-pointer transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label={mergedLabels.scrollToBottomAria}
              >
                <ChevronDown aria-hidden="true" className="w-3.5 h-3.5" />
                <span>{mergedLabels.scrollToBottom}</span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* ======================================================== */}
        {/* 3. BARRA INFERIOR DE ENTRADA                             */}
        {/* ======================================================== */}
        <ChatInput
          value={inputText}
          onChange={setInputText}
          onSend={handleSend}
          placeholder={inputPlaceholder}
          disabled={isTyping}
          isLoading={isTyping}
          onAttach={onAttach}
          multiline={multiline}
          quickPrompts={quickPrompts}
          onSelectPrompt={handleSelectQuickPrompt}
          inputAriaLabel={mergedLabels.inputAriaLabel}
          sendAriaLabel={mergedLabels.sendAriaLabel}
          attachAriaLabel={mergedLabels.attachAriaLabel}
        />
      </div>
    );
  }
);

ChatView.displayName = 'ChatView';
