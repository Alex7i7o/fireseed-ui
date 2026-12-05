/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { Check, CheckCheck, User, Sparkles } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Badge } from '../Badge';
import { Button } from '../Button';

export type ChatSenderRole = 'user' | 'bot' | 'human';

export type ChatMessageStatus = 'sending' | 'sent' | 'delivered' | 'read';

export type ChatActionPillVariant =
  | 'solid'
  | 'outline'
  | 'accent'
  /** @deprecated Usá 'accent' en su lugar */
  | 'gold';

export interface ChatActionPill {
  label: string;
  onClick: () => void;
  icon?: React.ReactNode;
  variant?: ChatActionPillVariant;
}

export type ChatBubbleVariant =
  | 'default'
  | 'whatsapp'
  | 'glow'
  | 'glass'
  | 'minimal'
  | 'accent'
  /** @deprecated Usá 'accent' o 'default' en su lugar */
  | 'gold';

export interface ChatBubbleProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  /** Contenido del mensaje (texto o nodo React) */
  text: React.ReactNode;
  /** Rol de quien emite el mensaje */
  sender?: ChatSenderRole;
  /** Nombre a mostrar en el encabezado de la burbuja */
  senderName?: string;
  /** Etiquetas por defecto configurables por rol (i18n) */
  senderLabels?: Partial<Record<ChatSenderRole, string>>;
  /** Marca de tiempo (ej: "18:45" o "Hoy 11:20") */
  timestamp?: string;
  /** Estado de entrega del mensaje (renderizado para sender="user") */
  status?: ChatMessageStatus;
  /** Textos accesibles configurables para los estados de entrega */
  statusLabels?: Partial<Record<ChatMessageStatus, string>>;
  /** Herramientas / Tools de IA ejecutadas asociadas al mensaje (ej: ['consultar_turnos']) */
  toolsExecuted?: string[];
  /** Prefijo del tooltip para cada herramienta ejecutada */
  toolExecutedTitlePrefix?: string;
  /** Avatar opcional del remitente */
  avatar?: React.ReactNode;
  /** Acciones o sugerencias rápidas interactuables debajo del mensaje */
  actions?: ChatActionPill[];
  /** Variante estética */
  variant?: ChatBubbleVariant;
}

const DEFAULT_SENDER_LABELS: Record<ChatSenderRole, string> = {
  user: 'Vos',
  bot: 'Asistente IA',
  human: 'Administrador',
};

const DEFAULT_STATUS_LABELS: Record<ChatMessageStatus, string> = {
  sending: 'Enviando',
  sent: 'Enviado',
  delivered: 'Entregado',
  read: 'Leído',
};

function getBubbleClasses(variant: ChatBubbleVariant, sender: ChatSenderRole): string {
  const isUser = sender === 'user';
  const isHuman = sender === 'human';

  if (variant === 'whatsapp') {
    if (isUser) {
      return 'bg-success/15 text-foreground font-medium rounded-tr-xs border border-success/35 shadow-xs';
    }
    return 'bg-card text-card-foreground rounded-tl-xs border border-border shadow-xs';
  }

  if (variant === 'glass') {
    if (isUser) {
      return 'glass-card text-card-foreground font-medium rounded-tr-xs border-accent/40';
    }
    return 'glass-card text-card-foreground rounded-tl-xs';
  }

  if (variant === 'minimal') {
    if (isUser) {
      return 'bg-accent/15 text-foreground font-medium rounded-tr-xs border border-accent/30';
    }
    if (isHuman) {
      return 'bg-secondary/60 text-secondary-foreground rounded-tl-xs border border-border';
    }
    return 'bg-card/60 text-card-foreground rounded-tl-xs border border-border';
  }

  if (variant === 'glow') {
    if (isUser) {
      return 'bg-accent text-accent-foreground font-medium rounded-tr-xs shadow-glow';
    }
    if (isHuman) {
      return 'bg-secondary text-secondary-foreground rounded-tl-xs border border-accent/35 shadow-glow';
    }
    return 'bg-card text-card-foreground rounded-tl-xs border border-border shadow-glow backdrop-blur-md';
  }

  // 'default' | 'accent' | 'gold'
  if (isUser) {
    return 'bg-accent text-accent-foreground font-medium rounded-tr-xs shadow-xs';
  }
  if (isHuman) {
    return 'bg-secondary text-secondary-foreground rounded-tl-xs border border-accent/30 shadow-xs';
  }
  return 'bg-card text-card-foreground rounded-tl-xs border border-border shadow-xs backdrop-blur-sm';
}

export const ChatBubble = React.forwardRef<HTMLDivElement, ChatBubbleProps>(
  (
    {
      text,
      sender = 'user',
      senderName,
      senderLabels,
      timestamp,
      status,
      statusLabels,
      toolsExecuted,
      toolExecutedTitlePrefix = 'Herramienta ejecutada por el agente de IA:',
      avatar,
      actions,
      variant = 'default',
      className,
      initial,
      animate,
      transition,
      ...props
    },
    ref
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const isUser = sender === 'user';
    const isHuman = sender === 'human';

    const resolvedSenderLabel =
      senderName ?? senderLabels?.[sender] ?? DEFAULT_SENDER_LABELS[sender];

    const isSolidAccentUserBubble =
      isUser &&
      (variant === 'default' || variant === 'accent' || variant === 'gold' || variant === 'glow');

    const renderStatus = () => {
      if (!status) return null;
      const ariaLabel = statusLabels?.[status] ?? DEFAULT_STATUS_LABELS[status];

      if (status === 'sending') {
        return (
          <span
            role="img"
            aria-label={ariaLabel}
            title={ariaLabel}
            className="inline-flex items-center ml-1"
          >
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 rounded-full border border-current border-t-transparent animate-spin motion-reduce:animate-none inline-block opacity-75"
            />
          </span>
        );
      }
      if (status === 'sent') {
        return (
          <span
            role="img"
            aria-label={ariaLabel}
            title={ariaLabel}
            className="inline-flex items-center ml-1 opacity-75"
          >
            <Check aria-hidden="true" className="w-3.5 h-3.5" />
          </span>
        );
      }
      if (status === 'delivered') {
        return (
          <span
            role="img"
            aria-label={ariaLabel}
            title={ariaLabel}
            className="inline-flex items-center ml-1 opacity-75"
          >
            <CheckCheck aria-hidden="true" className="w-3.5 h-3.5" />
          </span>
        );
      }

      // status === 'read'
      return (
        <span
          role="img"
          aria-label={ariaLabel}
          title={ariaLabel}
          className={cn(
            'inline-flex items-center ml-1 font-bold opacity-100',
            isSolidAccentUserBubble ? 'text-accent-foreground' : 'text-accent'
          )}
        >
          <CheckCheck aria-hidden="true" className="w-3.5 h-3.5 stroke-[2.5]" />
        </span>
      );
    };

    const getActionProps = (actionVariant: ChatActionPillVariant = 'outline') => {
      if (actionVariant === 'accent' || actionVariant === 'gold') {
        return {
          buttonVariant: 'solid' as const,
          extraClass: 'rounded-full min-h-[32px] h-8 px-3 py-1 text-xs font-semibold shadow-2xs',
        };
      }
      if (actionVariant === 'solid') {
        return {
          buttonVariant: 'outline' as const,
          extraClass:
            'rounded-full min-h-[32px] h-8 px-3 py-1 text-xs font-semibold bg-card text-card-foreground border-border hover:bg-secondary-hover',
        };
      }
      return {
        buttonVariant: 'outline' as const,
        extraClass:
          'rounded-full min-h-[32px] h-8 px-3 py-1 text-xs font-semibold bg-surface-sunken/70 text-muted-foreground hover:text-foreground border-border hover:border-border-hover backdrop-blur-xs',
      };
    };

    return (
      <motion.div
        ref={ref}
        initial={prefersReducedMotion ? false : (initial ?? { opacity: 0, y: 8, scale: 0.98 })}
        animate={animate ?? { opacity: 1, y: 0, scale: 1 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : (transition ?? { duration: 0.22, ease: [0.16, 1, 0.3, 1] })
        }
        className={cn('flex flex-col', isUser ? 'items-end' : 'items-start', className)}
        {...props}
      >
        <div
          className={cn(
            'flex items-end gap-2 max-w-[90%] sm:max-w-[78%]',
            isUser ? 'flex-row-reverse' : 'flex-row'
          )}
        >
          {/* Avatar opcional */}
          {avatar && <div className="shrink-0 mb-1">{avatar}</div>}

          {/* Burbuja Principal */}
          <div
            className={cn(
              'relative px-4 py-3 rounded-2xl text-xs sm:text-sm leading-relaxed transition-colors motion-reduce:transition-none',
              getBubbleClasses(variant, sender)
            )}
          >
            {/* Header de la burbuja (remitente y timestamp) */}
            <div className="flex items-center justify-between gap-3 mb-1 text-[11px] font-semibold opacity-85">
              <span className="flex items-center gap-1.5 truncate">
                {!isUser &&
                  (isHuman ? (
                    <User aria-hidden="true" className="w-3 h-3 text-muted shrink-0" />
                  ) : (
                    <Sparkles aria-hidden="true" className="w-3 h-3 text-accent shrink-0" />
                  ))}
                <span className="truncate">{resolvedSenderLabel}</span>
              </span>
              {timestamp && (
                <span className="text-[10px] opacity-75 shrink-0 font-mono">{timestamp}</span>
              )}
            </div>

            {/* Cuerpo del Mensaje */}
            <div className="whitespace-pre-wrap break-words">{text}</div>

            {/* Tools de IA Ejecutadas (Audit trail en tiempo real) */}
            {toolsExecuted && toolsExecuted.length > 0 && (
              <div className="mt-2.5 pt-2 border-t border-current/15 flex flex-wrap gap-1.5">
                {toolsExecuted.map((tool, idx) => (
                  <Badge
                    key={`${tool}-${idx}`}
                    variant="secondary"
                    size="sm"
                    className="rounded-md font-mono font-semibold text-[10px] bg-surface-sunken/80 text-foreground border-border shadow-2xs"
                    title={`${toolExecutedTitlePrefix} ${tool}`}
                  >
                    <span aria-hidden="true" className="text-accent">
                      ⚡
                    </span>
                    <span>{tool}</span>
                  </Badge>
                ))}
              </div>
            )}

            {/* Check de estado abajo a la derecha si es mensaje de usuario */}
            {isUser && status && (
              <div className="text-right mt-1 -mb-1 text-[10px] flex items-center justify-end">
                {renderStatus()}
              </div>
            )}
          </div>
        </div>

        {/* Acciones o sugerencias rápidas interactuables */}
        {actions && actions.length > 0 && (
          <div
            className={cn(
              'mt-2 flex flex-wrap gap-1.5 pl-2 sm:pl-3',
              isUser ? 'justify-end' : 'justify-start'
            )}
          >
            {actions.map((act, i) => {
              const { buttonVariant, extraClass } = getActionProps(act.variant);
              return (
                <Button
                  key={`${act.label}-${i}`}
                  type="button"
                  variant={buttonVariant}
                  size="sm"
                  onClick={act.onClick}
                  leftIcon={act.icon}
                  className={extraClass}
                >
                  {act.label}
                </Button>
              );
            })}
          </div>
        )}
      </motion.div>
    );
  }
);

ChatBubble.displayName = 'ChatBubble';
