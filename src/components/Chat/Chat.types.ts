/* Developed by FireSeed - Fueling Innovation */
import React from 'react';
import type {
  ChatActionPill,
  ChatBubbleVariant,
  ChatMessageStatus,
  ChatSenderRole,
} from '../ChatBubble';

export interface ChatMessage {
  id: string;
  text: React.ReactNode;
  sender: ChatSenderRole;
  senderName?: string;
  timestamp?: string;
  status?: ChatMessageStatus;
  toolsExecuted?: string[];
  actions?: ChatActionPill[];
  /** Avatar opcional del remitente propagado a ChatBubble */
  avatar?: React.ReactNode;
}

export type ChatStatus = 'online' | 'typing' | 'paused_human' | 'offline';

export interface ChatLabels {
  /** Etiqueta de estado cuando la IA está pausada para atención humana */
  statusPausedHuman?: string;
  /** Etiqueta de estado cuando la IA o interlocutor está escribiendo */
  statusTyping?: string;
  /** Etiqueta de estado en línea */
  statusOnline?: string;
  /** Etiqueta de estado desconectado */
  statusOffline?: string;
  /** Etiqueta del botón para pausar la IA */
  pauseAI?: string;
  /** Etiqueta del botón para reanudar la IA */
  resumeAI?: string;
  /** Tooltip del botón para pausar la IA */
  pauseAITitle?: string;
  /** Tooltip del botón para reanudar la IA */
  resumeAITitle?: string;
  /** Etiqueta accesible / tooltip del botón copiar conversación */
  copyChat?: string;
  /** Etiqueta accesible / tooltip del botón cerrar chat */
  closeChat?: string;
  /** Texto visible del botón flotante para bajar al último mensaje */
  scrollToBottom?: string;
  /** Etiqueta accesible del botón flotante para bajar al último mensaje */
  scrollToBottomAria?: string;
  /** Título del estado vacío por defecto */
  emptyTitle?: string;
  /** Descripción del estado vacío por defecto */
  emptyDescription?: string;
  /** Etiqueta accesible de la región de mensajes (role="log") */
  messagesRegionAria?: string;
  /** Etiqueta accesible del disparador de ChatWidget cuando está cerrado */
  openWidgetAria?: string;
  /** Etiqueta accesible del disparador de ChatWidget cuando está abierto */
  closeWidgetAria?: string;
  /** Etiqueta accesible para el campo de entrada de ChatInput */
  inputAriaLabel?: string;
  /** Etiqueta accesible para el botón enviar de ChatInput */
  sendAriaLabel?: string;
  /** Etiqueta accesible para el botón adjuntar de ChatInput */
  attachAriaLabel?: string;
  /** Etiquetas por rol propagadas a cada ChatBubble */
  senderLabels?: Partial<Record<ChatSenderRole, string>>;
  /** Etiquetas de estado de entrega propagadas a cada ChatBubble */
  statusLabels?: Partial<Record<ChatMessageStatus, string>>;
}

export interface ChatViewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Lista de mensajes a renderizar */
  messages: ChatMessage[];
  /** Título del chat (ej: "Asistente Virtual" o nombre del cliente) */
  title: string;
  /** Subtítulo o número de teléfono / rol */
  subtitle?: string;
  /** Estado de conectividad / IA */
  status?: ChatStatus;
  /** Avatar del interlocutor */
  avatar?: React.ReactNode;
  /** Indicador si la IA está escribiendo */
  isTyping?: boolean;
  /** Texto personalizado para el indicador de escritura */
  typingLabel?: string;
  /** Sugerencias rápidas mostradas sobre el input */
  quickPrompts?: string[];
  /** Callback al enviar un mensaje */
  onSendMessage?: (text: string) => void;
  /** Callback opcional para adjuntar archivos desde ChatInput */
  onAttach?: () => void;
  /** Permitir múltiples líneas en ChatInput (auto-resize) */
  multiline?: boolean;
  /** Callback opcional al pausar/reanudar la IA (para intervención humana) */
  onTogglePauseAI?: () => void;
  /** Si la IA está actualmente pausada para atención humana */
  isAIPaused?: boolean;
  /** Callback opcional para cerrar el chat (en vistas modal o drawer) */
  onClose?: () => void;
  /** Callback opcional para exportar o copiar la conversación */
  onCopyChat?: () => void;
  /** Placeholder para el campo de texto */
  inputPlaceholder?: string;
  /** Estado vacío personalizado cuando `messages` está vacío */
  emptyState?: React.ReactNode;
  /** Textos personalizables para internacionalización y accesibilidad */
  labels?: ChatLabels;
  /** Variante visual de las burbujas */
  bubbleVariant?: ChatBubbleVariant;
}

export interface ChatWidgetProps extends Omit<ChatViewProps, 'onClose'> {
  /** Posición de la burbuja flotante */
  position?: 'bottom-right' | 'bottom-left';
  /** Si el widget inicia abierto */
  defaultOpen?: boolean;
  /** Estado controlado de apertura */
  isOpen?: boolean;
  /** Callback al cambiar estado de apertura */
  onOpenChange?: (open: boolean) => void;
  /** Número de mensajes no leídos para mostrar en el badge del botón flotante */
  badgeCount?: number;
  /** Icono personalizado para el botón lanzador */
  triggerIcon?: React.ReactNode;
  /** Texto accesible y tooltip del botón lanzador cuando el chat está cerrado */
  triggerLabel?: string;
  /** Texto accesible y tooltip del botón lanzador cuando el chat está abierto */
  closeTriggerLabel?: string;
  /** Renderiza el widget en un Portal sobre document.body preservando tokens de FireSeedProvider */
  portal?: boolean;
}
