/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import {
  ChatView,
  ChatWidget,
  ChatBubble,
  ChatInput,
  TypingIndicator,
  Button,
  Badge
} from '../components';
import type { ChatMessage } from '../components';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  XCircle,
  Keyboard,
  Layers,
  MessageSquare,
  Palette,
  Rocket,
  ShieldAlert,
  Sparkles,
  Wand2,
  Cpu
} from 'lucide-react';

// ==============================================================================
// CONSTANTES DE NAVEGACIÓN Y SNIPPETS COPIABLES (100% COMPILABLES)
// ==============================================================================

const QUICK_NAV_ITEMS = [
  { id: 'chat-quickstart', label: 'Quick Start' },
  { id: 'chat-anatomia', label: 'Anatomía' },
  { id: 'chat-variantes', label: 'Modos y Variantes' },
  { id: 'chat-tailwind', label: 'Tailwind CSS' },
  { id: 'chat-integracion', label: 'Integración IA' },
  { id: 'chat-uso', label: 'Cuándo Usar' },
  { id: 'chat-a11y', label: 'Accesibilidad' },
  { id: 'chat-api', label: 'API y Tipos' }
] as const;

const codigoInstalacion = `# Incluye peerDependencies requeridas por animaciones y controles:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Renderizá una vista de chat interactiva conectada a estado React:
import { useState } from 'react';
import { ChatView } from 'fireseed-ui';
import type { ChatMessage } from 'fireseed-ui';

export function RecepcionistaChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: '¡Hola! Quisiera consultar turnos disponibles para esta semana.',
      sender: 'user',
      timestamp: '18:30',
      status: 'read'
    },
    {
      id: '2',
      text: '¡Hola! Tenemos turnos disponibles el Jueves 18:30 hs.',
      sender: 'bot',
      senderName: 'Asistente IA FireSeed',
      timestamp: '18:31',
      toolsExecuted: ['consultar_disponibilidad']
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = (text: string) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), text, sender: 'user', timestamp: 'Ahora', status: 'sent' }
    ]);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          text: 'Recibí tu consulta y verifiqué la agenda en tiempo real.',
          sender: 'bot',
          senderName: 'Asistente IA FireSeed',
          timestamp: 'Ahora',
          toolsExecuted: ['motor_ia_fireseed']
        }
      ]);
    }, 900);
  };

  return (
    <div className="h-[520px] w-full max-w-lg mx-auto">
      <ChatView
        title="Recepcionista IA"
        subtitle="+54 9 11 4567-8901"
        status={isTyping ? 'typing' : 'online'}
        messages={messages}
        isTyping={isTyping}
        onSendMessage={handleSend}
        quickPrompts={['Consultar turnos', 'Precios de planes', 'Hablar con humano']}
      />
    </div>
  );
}`;

const codigoAnatomia = `import {
  ChatWidget,      // (Opcional) Botón lanzador flotante + ventana emergente / fullscreen mobile
  ChatView,        // Organismo completo: Header + Historial auto-scroll + ChatInput
  ChatBubble,      // Átomo: Burbuja individual con toolsExecuted, status y actions
  TypingIndicator, // Átomo: Tres puntos animados con role="status" y aria-live="polite"
  ChatInput        // Átomo: Textarea auto-expandible + carrusel de quickPrompts
} from 'fireseed-ui';

// 1. Modo embebido CRM (usa internamente ChatBubble + TypingIndicator + ChatInput):
<div className="h-[560px]">
  <ChatView
    title="Camila Rossi"
    subtitle="+54 9 11 4567-8901"
    messages={messages}
    onSendMessage={handleSend}
    onTogglePauseAI={handlePause}
  />
</div>

// 2. Modo flotante (envuelve ChatView dentro de un disparador fijo en esquina):
<ChatWidget
  title="Asistente FireSeed"
  position="bottom-right"
  badgeCount={1}
  messages={messages}
  onSendMessage={handleSend}
/>`;

const codigoChatWidget = `import { useState } from 'react';
import { ChatWidget, Button } from 'fireseed-ui';
import type { ChatMessage } from 'fireseed-ui';

export function DemoWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: '¡Hola! ¿En qué podemos ayudarte hoy?',
      sender: 'bot',
      senderName: 'Asistente FireSeed',
      timestamp: 'Ahora'
    }
  ]);

  const handleSend = (text: string) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), text, sender: 'user', timestamp: 'Ahora', status: 'read' }
    ]);
  };

  return (
    <>
      <Button variant="solid" onClick={() => setIsOpen((prev) => !prev)}>
        {isOpen ? 'Cerrar Chatbot Flotante' : 'Abrir Chatbot Flotante'}
      </Button>

      <ChatWidget
        title="Asistente FireSeed"
        subtitle="En línea 24/7"
        status="online"
        position="bottom-right"
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        badgeCount={1}
        messages={messages}
        onSendMessage={handleSend}
        quickPrompts={['¿Cómo funciona?', 'Precios y Planes', 'Pedir llamada']}
      />
    </>
  );
}`;

const codigoBubbleVariants = `import { ChatBubble } from 'fireseed-ui';

// 1. Variante 'default' (identidad FireSeed violeta + dorado):
<ChatBubble text="Consulta de prueba" sender="user" timestamp="14:02" status="read" variant="default" />

// 2. Variante 'whatsapp' (verde esmeralda para mensajes salientes estilo CRM):
<ChatBubble text="Turno confirmado para el Jueves" sender="user" timestamp="14:03" status="delivered" variant="whatsapp" />

// 3. Variante 'glow' (resplandor sutil para respuestas destacadas de IA):
<ChatBubble
  text="Reserva creada automáticamente."
  sender="bot"
  timestamp="14:03"
  toolsExecuted={['reservar_turno']}
  variant="glow"
/>`;

const codigoTailwind = `import { ChatView } from 'fireseed-ui';
import type { ChatMessage } from 'fireseed-ui';

const mensajes: ChatMessage[] = [
  { id: '1', text: 'Hola equipo', sender: 'user', timestamp: '09:00', status: 'read' }
];

export function ChatEstilizado() {
  return (
    <div className="h-[520px] max-w-2xl mx-auto">
      {/* Personalizá bordes, sombras, altura o radio directamente con className */}
      <ChatView
        title="Soporte VIP"
        subtitle="Prioridad Alta"
        messages={mensajes}
        bubbleVariant="whatsapp"
        className="rounded-3xl border-[#FBBF24]/40 shadow-[0_0_40px_rgba(251,191,36,0.12)]"
      />
    </div>
  );
}`;

const codigoIntegracionReact = `import { useState } from 'react';
import { ChatView } from 'fireseed-ui';
import type { ChatMessage } from 'fireseed-ui';

export function MiChatConIA() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isAIPaused, setIsAIPaused] = useState(false);

  const enviarMensajeAIA = async (texto: string) => {
    const msgId = Date.now().toString();
    const clienteMsg: ChatMessage = {
      id: msgId,
      text: texto,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sending'
    };
    setMessages((prev) => [...prev, clienteMsg]);

    if (isAIPaused) return;

    setIsTyping(true);
    try {
      const resp = await fetch('/api/chat/mensaje/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mensaje: texto, canal: 'web' })
      });
      const data = await resp.json();

      setMessages((prev) =>
        prev.map((m) => (m.id === msgId ? { ...m, status: 'read' } : m))
      );

      const botMsg: ChatMessage = {
        id: data.id || String(Date.now()),
        text: data.respuesta,
        sender: 'bot',
        senderName: 'Asistente IA FireSeed',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        toolsExecuted: data.tools_ejecutadas || [],
        actions: data.botones_accion || []
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-[600px] w-full max-w-xl mx-auto">
      <ChatView
        title="Recepcionista IA"
        subtitle="Disponible 24/7"
        status={isTyping ? 'typing' : isAIPaused ? 'paused_human' : 'online'}
        messages={messages}
        isTyping={isTyping}
        isAIPaused={isAIPaused}
        onTogglePauseAI={() => setIsAIPaused((v) => !v)}
        onSendMessage={enviarMensajeAIA}
        quickPrompts={['Consultar turnos', 'Precios de planes', 'Hablar con humano']}
      />
    </div>
  );
}`;

const codigoTipos = `import type {
  ChatViewProps,
  ChatWidgetProps,
  ChatMessage,
  ChatStatus,          // 'online' | 'typing' | 'paused_human' | 'offline'
  ChatSenderRole,      // 'user' | 'bot' | 'human'
  ChatActionPill,
  ChatBubbleProps,
  ChatInputProps,
  TypingIndicatorProps
} from 'fireseed-ui';`;

const initialDemoMessages: ChatMessage[] = [
  {
    id: '1',
    text: '¡Hola! Quisiera consultar los horarios disponibles para Pilates Reformer esta semana.',
    sender: 'user',
    senderName: 'Camila Rossi',
    timestamp: '18:30',
    status: 'read'
  },
  {
    id: '2',
    text: '¡Hola Camila! ✦ Qué lindo saludarte. Tenemos camillas disponibles en los siguientes turnos de nivel Inicial/Intermedio:',
    sender: 'bot',
    senderName: 'Asistente IA FireSeed',
    timestamp: '18:31',
    toolsExecuted: ['consultar_disponibilidad_reformer', 'validar_cupo_camillas'],
    actions: [
      { label: 'Martes 10:00 hs', onClick: () => {}, variant: 'gold' },
      { label: 'Jueves 18:30 hs', onClick: () => {}, variant: 'solid' },
      { label: 'Viernes 09:00 hs', onClick: () => {} }
    ]
  },
  {
    id: '3',
    text: 'Me queda perfecto el Jueves 18:30 hs.',
    sender: 'user',
    senderName: 'Camila Rossi',
    timestamp: '18:32',
    status: 'read'
  },
  {
    id: '4',
    text: '¡Listo Camila! Tu turno para el Jueves a las 18:30 hs quedó pre-reservado con éxito. Te enviamos la solicitud de seña de $5.000 por WhatsApp.',
    sender: 'bot',
    senderName: 'Asistente IA FireSeed',
    timestamp: '18:32',
    toolsExecuted: ['bloquear_camilla_reserva', 'generar_link_pago_seña']
  }
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function ChatDocs() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialDemoMessages);
  const [isTyping, setIsTyping] = useState(false);
  const [isAIPaused, setIsAIPaused] = useState(false);
  const [isWidgetOpen, setIsWidgetOpen] = useState(false);
  const [bubbleVariant, setBubbleVariant] = useState<'default' | 'whatsapp' | 'glow'>('default');
  const [copiedNotice, setCopiedNotice] = useState(false);
  const [demoInput, setDemoInput] = useState('');

  const handleSendMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      senderName: 'Vos',
      timestamp: 'Ahora',
      status: 'sending'
    };

    setMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === userMsg.id ? { ...m, status: 'read' } : m))
      );
    }, 300);

    if (!isAIPaused) {
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        const botResponse: ChatMessage = {
          id: (Date.now() + 1).toString(),
          text: `Recibí tu consulta: "${text}". Consulté el motor de FireSeed y verifiqué la información en tiempo real.`,
          sender: 'bot',
          senderName: 'Asistente IA FireSeed',
          timestamp: 'Ahora',
          toolsExecuted: ['motor_analisis_nlp', 'verificar_politicas_estudio'],
          actions: [
            {
              label: 'Ver confirmación',
              onClick: () => {},
              variant: 'gold'
            }
          ]
        };
        setMessages((prev) => [...prev, botResponse]);
      }, 1000);
    }
  };

  const handleToggleAIPause = () => {
    const nextState = !isAIPaused;
    setIsAIPaused(nextState);
    setMessages((prev) => [
      ...prev,
      nextState
        ? {
            id: Date.now().toString(),
            text: 'Atención transferida a la administración humana. La IA no responderá automáticamente en este chat.',
            sender: 'human',
            senderName: 'Administradora (Manual)',
            timestamp: 'Ahora'
          }
        : {
            id: Date.now().toString(),
            text: 'Asistente IA reanudado. Responderá consultas y reservas de forma autónoma.',
            sender: 'bot',
            senderName: 'Asistente IA FireSeed',
            timestamp: 'Ahora'
          }
    ]);
  };

  const handleCopyChat = () => {
    const transcript = messages.map((m) => `[${m.timestamp || ''}] ${m.sender}: ${String(m.text)}`).join('\n');
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(transcript).catch(() => {});
    }
    setCopiedNotice(true);
    setTimeout(() => setCopiedNotice(false), 2000);
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* ==================================================================== */}
      {/* 1. ENCABEZADO DE IDENTIDAD + ÍNDICE COMPACTO                         */}
      {/* ==================================================================== */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <MessageSquare className="w-3.5 h-3.5" />
            ORGANISMO • CHAT NATIVE &amp; CHATBOT IA
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Chat &amp; Mensajería IA
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Suite modular de mensajería en tiempo real para supervisar conversaciones de WhatsApp/CRM con intervención humana (<strong>Human-in-the-Loop</strong>) y desplegar chatbots flotantes responsivos con auditoría de herramientas de IA (<code className="text-[#FBBF24]">toolsExecuted</code>) y auto-scroll inteligente.
        </p>

        <nav aria-label="En esta página" className="flex flex-wrap items-center gap-1.5 pt-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#9EA2E2]/70 mr-1">
            En esta página:
          </span>
          {QUICK_NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="px-2.5 py-1 rounded-lg bg-[#1A0B2E]/90 border border-[#9EA2E2]/20 text-[11px] font-mono text-[#9EA2E2] hover:text-[#FBBF24] hover:border-[#FBBF24]/40 transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <hr className="border-[#9EA2E2]/15" />

      {/* ==================================================================== */}
      {/* 2. HERO PLAYGROUND (CONSOLA INTERACTIVA EN VIVO)                     */}
      {/* ==================================================================== */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-xs font-mono text-[#9EA2E2]/80">
            {messages.length} mensajes en memoria · Estado:{' '}
            <strong className="text-[#FBBF24]">
              {isTyping ? 'typing' : isAIPaused ? 'paused_human' : 'online'}
            </strong>
            {copiedNotice && (
              <span className="ml-2 text-emerald-400">✓ Conversación copiada</span>
            )}
          </span>
          <div className="flex items-center gap-1 bg-[#120524] p-1 rounded-xl border border-[#9EA2E2]/20 self-start sm:self-auto">
            {(['default', 'whatsapp', 'glow'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setBubbleVariant(v)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
                  bubbleVariant === v
                    ? 'bg-[#FBBF24] text-[#120524]'
                    : 'text-[#9EA2E2] hover:text-[#FFF6DF]'
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <ComponentPlayground
          title="Consola de Chat Interactiva (ChatView)"
          description="Escribí un mensaje, tocá las sugerencias rápidas, pausá la IA para intervenir como humano o cambiá bubbleVariant arriba:"
          code={codigoQuickStart}
          filename="RecepcionistaChat.tsx"
          previewClassName="p-3 sm:p-6 bg-[#0B0217] flex justify-center items-center"
        >
          <div className="w-full max-w-xl h-[540px]">
            <ChatView
              title="Camila Rossi"
              subtitle="+54 9 11 4567-8901"
              status={isTyping ? 'typing' : isAIPaused ? 'paused_human' : 'online'}
              messages={messages}
              isTyping={isTyping}
              isAIPaused={isAIPaused}
              bubbleVariant={bubbleVariant}
              onTogglePauseAI={handleToggleAIPause}
              onSendMessage={handleSendMessage}
              onCopyChat={handleCopyChat}
              quickPrompts={[
                'Consultar turnos',
                'Precios de clases',
                'Cambiar mi reserva',
                'Hablar con administración'
              ]}
              inputPlaceholder="Escribí como clienta o administradora..."
            />
          </div>
        </ComponentPlayground>
      </div>

      {/* ==================================================================== */}
      {/* 3. INSTALACIÓN Y QUICK START (VISIBLE DIRECTO)                       */}
      {/* ==================================================================== */}
      <section id="chat-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Uso en 10 Segundos
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Instalá <code className="text-[#FBBF24]">fireseed-ui</code> junto a sus peer dependencies, importá la hoja de estilos global una sola vez y montá <code className="text-[#FBBF24]">ChatView</code> dentro de un contenedor con altura definida:
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 1 — Instalá el paquete y sus peerDependencies
          </p>
          <CodeBlock code={codigoInstalacion} language="bash" filename="Terminal" />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 2 — Importá los estilos y montá tu primera conversación
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="RecepcionistaChat.tsx" />
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4. ANATOMÍA DEL SISTEMA DE MENSAJERÍA                                */}
      {/* ==================================================================== */}
      <section id="chat-anatomia" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía: Cómo Encajan los 5 Componentes
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            La arquitectura separa el lanzador flotante (<code className="text-[#FBBF24]">ChatWidget</code>), la consola orquestadora (<code className="text-[#FBBF24]">ChatView</code>) y tres átomos reutilizables que también podés componer por separado:
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="AnatomiaChat.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;ChatView /&gt;</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Contenedor principal: cabecera con avatar/estado/acciones, historial con auto-scroll inteligente, botón flotante &quot;Ir al final&quot; y barra de entrada.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;ChatWidget /&gt;</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Lanzador fijo en esquina inferior (<code className="text-[#9EA2E2]">bottom-right</code> / <code className="text-[#9EA2E2]">bottom-left</code>) con badge numérico. En escritorio abre un popover de 400×580px; en móvil se expande a pantalla completa.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;ChatBubble /&gt;</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Renderiza cada mensaje según rol (<code className="text-[#9EA2E2]">user</code>, <code className="text-[#9EA2E2]">bot</code>, <code className="text-[#9EA2E2]">human</code>), doble tilde de entrega, badges de <code className="text-[#9EA2E2]">toolsExecuted</code> y botones <code className="text-[#9EA2E2]">actions</code>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;ChatInput /&gt;</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Textarea auto-expandible (hasta 120px) con envío por <code className="text-[#9EA2E2]">Enter</code>, salto de línea con <code className="text-[#9EA2E2]">Shift+Enter</code> y carrusel de <code className="text-[#9EA2E2]">quickPrompts</code>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1 sm:col-span-2 lg:col-span-2">
            <code className="text-[#FBBF24] font-bold">&lt;TypingIndicator /&gt;</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Indicador de actividad con tres puntos animados en onda y región accesible <code className="text-[#9EA2E2]">role=&quot;status&quot; aria-live=&quot;polite&quot;</code>. Disponible en variantes <code className="text-[#9EA2E2]">primary</code>, <code className="text-[#9EA2E2]">periwinkle</code> y <code className="text-[#9EA2E2]">emerald</code>.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 5. MODOS DE USO Y VARIANTES                                          */}
      {/* ==================================================================== */}
      <section id="chat-variantes" className="space-y-6 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Modos de Uso: Widget Flotante y Variantes de Burbuja
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Desplegá el mismo historial en un lanzador flotante (<code className="text-[#FBBF24]">ChatWidget</code>) o personalizá el estilo visual de las burbujas según el canal (<code className="text-[#9EA2E2]">default</code>, <code className="text-[#9EA2E2]">whatsapp</code>, <code className="text-[#9EA2E2]">glow</code>).
          </p>
        </div>

        {/* 5A. ChatWidget controlado */}
        <ComponentPlayground
          title="Chatbot Flotante Controlado (ChatWidget)"
          description="Alterná el widget desde el botón o desde el lanzador dorado en la esquina inferior derecha. Comparte el historial en vivo con la consola superior:"
          code={codigoChatWidget}
          filename="ChatWidgetDemo.tsx"
          previewClassName="p-8 bg-[#0B0217] flex-col gap-4"
        >
          <p className="text-xs text-[#9EA2E2] text-center max-w-md">
            El botón flotante fijo permanece visible en la esquina inferior derecha con su badge de notificaciones y animación de resorte al abrir.
          </p>
          <Button variant="solid" onClick={() => setIsWidgetOpen((prev) => !prev)}>
            {isWidgetOpen ? 'Cerrar Chatbot Flotante' : 'Abrir Chatbot Flotante'}
          </Button>
        </ComponentPlayground>

        {/* Instancia real del ChatWidget en la página */}
        <ChatWidget
          title="Asistente FireSeed"
          subtitle="Atención en vivo"
          status={isTyping ? 'typing' : isAIPaused ? 'paused_human' : 'online'}
          isOpen={isWidgetOpen}
          onOpenChange={setIsWidgetOpen}
          badgeCount={1}
          messages={messages}
          isTyping={isTyping}
          isAIPaused={isAIPaused}
          onTogglePauseAI={handleToggleAIPause}
          onSendMessage={handleSendMessage}
          quickPrompts={['¿Cómo funciona?', 'Ver turnos', 'Contactar ventas']}
        />

        {/* 5B. Variantes de burbuja y piezas individuales */}
        <ComponentPlayground
          title="Variantes de Burbuja y Átomos Individuales"
          description="Comparativa de bubbleVariant ('default' | 'whatsapp' | 'glow') junto a TypingIndicator y ChatInput:"
          code={codigoBubbleVariants}
          filename="ChatVariantes.tsx"
          previewClassName="p-5 sm:p-7 bg-[#0B0217] flex-col items-stretch gap-5"
        >
          <div className="grid gap-4 md:grid-cols-2 w-full">
            <div className="p-4 rounded-2xl bg-[#1A0B2E]/90 border border-[#9EA2E2]/20 space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#FBBF24] block">
                ChatBubble (default · whatsapp · glow)
              </span>
              <ChatBubble
                text="Consulta estándar (variant='default')."
                sender="user"
                timestamp="14:02"
                status="read"
                variant="default"
              />
              <ChatBubble
                text="Confirmación estilo CRM (variant='whatsapp')."
                sender="user"
                timestamp="14:03"
                status="delivered"
                variant="whatsapp"
              />
              <ChatBubble
                text="Respuesta destacada de IA (variant='glow')."
                sender="bot"
                timestamp="14:03"
                toolsExecuted={['reservar_turno']}
                variant="glow"
              />
            </div>

            <div className="p-4 rounded-2xl bg-[#1A0B2E]/90 border border-[#9EA2E2]/20 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#FBBF24] block">
                  TypingIndicator (3 variantes)
                </span>
                <div className="flex flex-col items-start gap-2.5">
                  <TypingIndicator label="Asistente IA pensando..." variant="primary" />
                  <TypingIndicator label="Sincronizando CRM..." variant="periwinkle" />
                  <TypingIndicator label="WhatsApp en vivo..." variant="emerald" />
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-[#9EA2E2]/15">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#9EA2E2] block">
                  ChatInput aislado
                </span>
                <div className="rounded-xl overflow-hidden border border-[#9EA2E2]/25">
                  <ChatInput
                    value={demoInput}
                    onChange={setDemoInput}
                    onSend={() => {
                      if (!demoInput.trim()) return;
                      handleSendMessage(demoInput.trim());
                      setDemoInput('');
                    }}
                    quickPrompts={['Hola', 'Turnos']}
                    onSelectPrompt={(p) => handleSendMessage(p)}
                    placeholder="Enviá directo al chat superior..."
                  />
                </div>
              </div>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* ==================================================================== */}
      {/* 6. ESTILIZADO CON TAILWIND CSS                                       */}
      {/* ==================================================================== */}
      <section id="chat-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS (<code className="text-[#FBBF24]">className</code>)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">ChatView</code> ocupa <code className="text-[#9EA2E2]">h-full w-full</code> por diseño para adaptarse al layout padre (split-screen CRM, modal o drawer). Podés sobreescribir bordes, radios y sombras con <code className="text-[#FBBF24]">className</code>.
          </p>
        </div>

        <CodeBlock code={codigoTailwind} language="tsx" filename="ChatEstilizado.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Altura del contenedor</span>
            <p className="text-[#FFF6DF]/75">
              Definí siempre una altura acotada en el padre (<code className="text-[#9EA2E2]">h-[560px]</code> o <code className="text-[#9EA2E2]">h-screen</code>) para activar el scroll interno del historial.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Responsive Mobile-First</span>
            <p className="text-[#FFF6DF]/75">
              <code className="text-[#9EA2E2]">ChatWidget</code> usa <code className="text-[#9EA2E2]">inset-0</code> en móvil y <code className="text-[#9EA2E2]">sm:w-[400px] sm:h-[580px]</code> en escritorio automáticamente.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Canales diferenciados</span>
            <p className="text-[#FFF6DF]/75">
              Combiná <code className="text-[#9EA2E2]">bubbleVariant=&quot;whatsapp&quot;</code> con <code className="text-[#9EA2E2]">avatar</code> personalizado para distinguir canales en un CRM multicanal.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 7. INTEGRACIÓN CON MOTORES DE IA (HUMAN-IN-THE-LOOP)                 */}
      {/* ==================================================================== */}
      <section id="chat-integracion" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Cpu className="w-5 h-5 text-[#FBBF24]" />
            Integración con Agentes IA &amp; Human-in-the-Loop
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            El componente es agnóstico del transporte (REST, WebSockets o SSE). El patrón recomendado combina inserción optimista con <code className="text-[#FBBF24]">status: &apos;sending&apos;</code>, bloqueo de autonomía vía <code className="text-[#FBBF24]">isAIPaused</code> y auditoría de herramientas en <code className="text-[#FBBF24]">toolsExecuted</code>:
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-4 text-xs">
          <div className="p-3.5 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono text-[#FBBF24] font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" /> 1. Optimista
            </span>
            <p className="text-[#FFF6DF]/75">
              Agregá el mensaje con <code className="text-[#9EA2E2]">status: &apos;sending&apos;</code> y activá <code className="text-[#9EA2E2]">isTyping</code>.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono text-[#FBBF24] font-bold">2. Orquestación</span>
            <p className="text-[#FFF6DF]/75">
              Tu backend (Django / LangGraph) ejecuta tools y devuelve texto + <code className="text-[#9EA2E2]">toolsExecuted</code>.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono text-[#FBBF24] font-bold">3. Confirmación</span>
            <p className="text-[#FFF6DF]/75">
              Actualizá el mensaje del usuario a <code className="text-[#9EA2E2]">status: &apos;read&apos;</code> y apagá <code className="text-[#9EA2E2]">isTyping</code>.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#1A0B2E]/80 border border-rose-500/30 space-y-1">
            <span className="font-mono text-rose-400 font-bold">4. Pausa Humana</span>
            <p className="text-[#FFF6DF]/75">
              <code className="text-[#9EA2E2]">onTogglePauseAI</code> cede el control al operador y cambia el badge a &quot;Atención Humana&quot;.
            </p>
          </div>
        </div>

        <CodeBlock code={codigoIntegracionReact} language="tsx" filename="MiChatConIA.tsx" />
      </section>

      {/* ==================================================================== */}
      {/* 8. CUÁNDO USAR / CUÁNDO NO USAR + ACCESIBILIDAD                      */}
      {/* ==================================================================== */}
      <section id="chat-uso" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-[#FBBF24]" />
          Cuándo Usar y Cuándo NO Usar
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
          <div className="p-5 rounded-2xl bg-emerald-500/[0.06] border border-emerald-500/30 space-y-3">
            <h3 className="font-mono font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4" /> Sí usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Consolas CRM de atención por WhatsApp o soporte con supervisión de agentes de IA.</li>
              <li>Asistentes conversacionales flotantes (<code className="text-emerald-300">ChatWidget</code>) en landings, portales de alumnos o e-commerce.</li>
              <li>Flujos donde necesitás mostrar qué herramientas ejecutó la IA (<code className="text-emerald-300">toolsExecuted</code>) y botones de respuesta rápida (<code className="text-emerald-300">actions</code>).</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Formularios estructurados largos de alta o facturación (usá <code className="text-rose-300">Modal</code>, <code className="text-rose-300">Drawer</code> o <code className="text-rose-300">Stepper</code>).</li>
              <li>Notificaciones pasivas o alertas del sistema sin interacción bidireccional (usá <code className="text-rose-300">Callout</code>).</li>
              <li>Montar múltiples instancias de <code className="text-rose-300">ChatWidget</code> en la misma esquina: sus disparadores <code className="text-rose-300">fixed z-50</code> se superpondrían.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="chat-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Tecla / Atributo</th>
                <th className="p-3">Comportamiento</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Enter</td>
                <td className="p-3">Envía el mensaje inmediatamente desde <code className="text-[#9EA2E2]">ChatInput</code> cuando hay contenido y <code className="text-[#9EA2E2]">isTyping</code> es <code className="text-[#9EA2E2]">false</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Shift + Enter</td>
                <td className="p-3">Inserta un salto de línea sin enviar y expande automáticamente el textarea hasta 120px.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Tab</td>
                <td className="p-3">Recorre botones de cabecera (Pausar IA, Copiar, Cerrar), acciones dentro de burbujas, sugerencias rápidas y el botón de envío.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">ARIA &amp; Live Regions</td>
                <td className="p-3">Botones iconográficos incluyen <code className="text-[#9EA2E2]">aria-label</code> (<code className="text-[#9EA2E2]">triggerLabel</code>, &quot;Copiar conversación&quot;, &quot;Cerrar chat&quot;, &quot;Ir a mensajes recientes&quot;) y <code className="text-[#9EA2E2]">TypingIndicator</code> anuncia actividad con <code className="text-[#9EA2E2]">role=&quot;status&quot; aria-live=&quot;polite&quot;</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Envuelve tu aplicación en <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> de Framer Motion para desactivar automáticamente los resortes del lanzador, la ventana emergente y el rebote de los puntos de escritura.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 9. REFERENCIA COMPLETA DE API (23 PROPS REALES + CHATMESSAGE + TIPOS)*/}
      {/* ==================================================================== */}
      <section id="chat-api" className="space-y-8 scroll-mt-24">
        {/* Tabla 1: ChatView (16 props) */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — ChatView (16 props)
          </h2>
          <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
                <tr>
                  <th className="p-3">Propiedad</th>
                  <th className="p-3">Tipo</th>
                  <th className="p-3">Por Defecto</th>
                  <th className="p-3">Descripción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">messages</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">ChatMessage[]</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Lista ordenada de mensajes a renderizar en el historial. Si está vacío, muestra estado inicial vacío.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">title</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Nombre principal del interlocutor, cliente o asistente en la cabecera.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">subtitle</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Información secundaria junto al estado (ej. número de WhatsApp o rol).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">status</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;online&apos; | &apos;typing&apos; | &apos;paused_human&apos; | &apos;offline&apos;</td>
                  <td className="p-3 font-mono">&apos;online&apos;</td>
                  <td className="p-3">Estado mostrado en la cabecera y en el punto indicador del avatar.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">avatar</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">ReactNode</td>
                  <td className="p-3 font-mono">Ícono Sparkles</td>
                  <td className="p-3">Elemento visual personalizado para el avatar de la cabecera.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">isTyping</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Muestra <code className="text-[#9EA2E2]">TypingIndicator</code> al final del historial, deshabilita el input y muestra estado &quot;Escribiendo...&quot;.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">typingLabel</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;Asistente IA pensando...&apos;</td>
                  <td className="p-3">Texto personalizado que acompaña a los puntos animados de <code className="text-[#9EA2E2]">TypingIndicator</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">quickPrompts</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string[]</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Carrusel de sugerencias clicables sobre la barra de texto; al pulsar una se dispara <code className="text-[#9EA2E2]">onSendMessage</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onSendMessage</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(text: string) =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Callback invocado al enviar texto no vacío o elegir un quick prompt.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onTogglePauseAI</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">() =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Si se define, renderiza en la cabecera el botón &quot;Pausar IA / Reanudar IA&quot; para intervención humana.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">isAIPaused</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Indica que la IA está pausada; cambia el indicador a rojo (&quot;Atención Humana&quot;) y el botón a &quot;Reanudar IA&quot;.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onClose</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">() =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Si se define, muestra el botón de cierre (<code className="text-[#9EA2E2]">X</code>) en la cabecera (útil en modales o drawers).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onCopyChat</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">() =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Si se define, muestra el botón de copiar/exportar conversación en la cabecera.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">inputPlaceholder</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;Escribe un mensaje...&apos;</td>
                  <td className="p-3">Texto placeholder del campo <code className="text-[#9EA2E2]">ChatInput</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;&apos;</td>
                  <td className="p-3">Clases Tailwind adicionales para el contenedor raíz de <code className="text-[#9EA2E2]">ChatView</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">bubbleVariant</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;default&apos; | &apos;whatsapp&apos; | &apos;glow&apos;</td>
                  <td className="p-3 font-mono">&apos;default&apos;</td>
                  <td className="p-3">Variante estética propagada a todas las <code className="text-[#9EA2E2]">ChatBubble</code> del historial.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Tabla 2: ChatWidget (7 props adicionales) */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            ChatWidget (7 props adicionales + hereda ChatView excepto <code className="text-[#FBBF24]">onClose</code>)
          </h3>
          <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
                <tr>
                  <th className="p-3">Propiedad</th>
                  <th className="p-3">Tipo</th>
                  <th className="p-3">Por Defecto</th>
                  <th className="p-3">Descripción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">position</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;bottom-right&apos; | &apos;bottom-left&apos;</td>
                  <td className="p-3 font-mono">&apos;bottom-right&apos;</td>
                  <td className="p-3">Esquina fija de la pantalla donde se anclan el lanzador y la ventana flotante.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">defaultOpen</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Estado inicial de apertura cuando el widget trabaja en modo no controlado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">isOpen</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Estado controlado de visibilidad de la ventana flotante.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onOpenChange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(open: boolean) =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Callback disparado al abrir o cerrar el widget (tanto por lanzador como por botón cerrar).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">badgeCount</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">0</td>
                  <td className="p-3">Contador de mensajes sin leer sobre el botón lanzador cerrado (muestra &quot;99+&quot; si supera 99).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">triggerIcon</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">ReactNode</td>
                  <td className="p-3 font-mono">MessageSquare</td>
                  <td className="p-3">Ícono personalizado dentro del botón flotante cuando el widget está cerrado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">triggerLabel</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;Abrir chat de soporte&apos;</td>
                  <td className="p-3">Atributos <code className="text-[#9EA2E2]">aria-label</code> y <code className="text-[#9EA2E2]">title</code> del botón lanzador flotante.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Tabla 3: Estructura de ChatMessage */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Estructura de <code className="text-[#FBBF24]">ChatMessage</code>
          </h3>
          <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
                <tr>
                  <th className="p-3">Campo</th>
                  <th className="p-3">Tipo</th>
                  <th className="p-3">Requerido</th>
                  <th className="p-3">Descripción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">id</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">Sí</td>
                  <td className="p-3">Identificador único usado como key de React y para actualizar estados de lectura.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">text</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">ReactNode</td>
                  <td className="p-3 font-mono">Sí</td>
                  <td className="p-3">Contenido del mensaje (texto plano o JSX formateado).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">sender</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;user&apos; | &apos;bot&apos; | &apos;human&apos;</td>
                  <td className="p-3 font-mono">Sí</td>
                  <td className="p-3">Define alineación (derecha para usuario, izquierda para bot/humano) y estilo visual.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">senderName</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">No</td>
                  <td className="p-3">Etiqueta superior con el nombre del remitente o agente.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">timestamp</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">No</td>
                  <td className="p-3">Hora legible mostrada al pie de la burbuja (ej. &quot;18:32&quot;).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">status</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;sending&apos; | &apos;sent&apos; | &apos;delivered&apos; | &apos;read&apos;</td>
                  <td className="p-3 font-mono">No</td>
                  <td className="p-3">Renderiza indicadores de envío y doble tilde de entrega/lectura.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">toolsExecuted</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string[]</td>
                  <td className="p-3 font-mono">No</td>
                  <td className="p-3">Badges compactos con los nombres de las herramientas de IA ejecutadas en el turno.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">actions</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">ChatActionPill[]</td>
                  <td className="p-3 font-mono">No</td>
                  <td className="p-3">Botones clicables debajo del mensaje (<code className="text-[#9EA2E2]">{'{ label, onClick, icon?, variant? }'}</code>).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Tipos TypeScript Exportados */}
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <p className="text-xs text-[#FFF6DF]/75">
            Importá todas las interfaces y uniones públicas directamente desde la raíz del paquete para tipar tus hooks y respuestas de API:
          </p>
          <CodeBlock code={codigoTipos} language="tsx" filename="TypesImport.ts" />
        </div>
      </section>
    </div>
  );
}
