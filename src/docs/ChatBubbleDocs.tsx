/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { ChatBubble } from '../components/ChatBubble';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CalendarCheck,
  CheckCircle2,
  Keyboard,
  Layers,
  MessageSquare,
  Rocket,
  ShieldAlert,
  Sparkles,
  Wind,
  XCircle
} from 'lucide-react';

const QUICK_NAV_ITEMS = [
  { id: 'cbub-quickstart', label: 'Quick Start' },
  { id: 'cbub-variantes', label: 'Variantes y Receta' },
  { id: 'cbub-tailwind', label: 'Tailwind CSS' },
  { id: 'cbub-uso', label: 'Cuándo Usar' },
  { id: 'cbub-a11y', label: 'Accesibilidad' },
  { id: 'cbub-api', label: 'API & Tipos' }
];

const codigoInstalacion = `# Incluye peerDependencies requeridas por las animaciones de entrada e iconos:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una vez:
import 'fireseed-ui/style.css';

// 2. Renderizá burbujas según el rol (user | bot | human):
import { ChatBubble } from 'fireseed-ui';

export function FlujoBasico() {
  return (
    <div className="space-y-4 max-w-md w-full">
      <ChatBubble
        text="Hola, ¿tienen camillas libres para hoy?"
        sender="user"
        senderName="Lucía Méndez"
        timestamp="15:30"
        status="read"
      />
      <ChatBubble
        text="¡Hola Lucía! Tenemos 1 camilla disponible en Reformer a las 18:00 hs."
        sender="bot"
        senderName="Recepcionista IA"
        timestamp="15:30"
        toolsExecuted={['consultar_agenda_hoy', 'validar_cupo']}
      />
    </div>
  );
}`;

const codigoVariantesYReceta = `import { useState } from 'react';
import { ChatBubble } from 'fireseed-ui';
import { CalendarCheck } from 'lucide-react';

export function DemoVariantesBurbuja() {
  const [variant, setVariant] = useState<'default' | 'whatsapp' | 'glow'>('default');
  const [status, setStatus] = useState<'sending' | 'sent' | 'delivered' | 'read'>('read');
  const [reserva, setReserva] = useState<string | null>(null);

  return (
    <div className="space-y-4 max-w-md w-full">
      <ChatBubble
        variant={variant}
        sender="user"
        senderName="Lucía Méndez"
        timestamp="15:30"
        status={status}
        text="Quiero reservar la camilla de las 18:00 hs."
      />

      <ChatBubble
        variant={variant}
        sender="bot"
        senderName="Recepcionista IA"
        timestamp="15:31"
        toolsExecuted={['consultar_agenda', 'pre_reservar_cupo']}
        avatar={
          <div className="w-7 h-7 rounded-full bg-[#FBBF24]/20 border border-[#FBBF24]/40 flex items-center justify-center text-[11px] font-bold text-[#FBBF24]">
            IA
          </div>
        }
        text={reserva ? \`Confirmado: \${reserva}.\` : 'Elegí una acción rápida para confirmar:'}
        actions={[
          {
            label: 'Confirmar 18:00 hs',
            variant: 'gold',
            icon: <CalendarCheck className="w-3.5 h-3.5" />,
            onClick: () => setReserva('Reformer 18:00 hs')
          },
          {
            label: 'Ver otro horario',
            variant: 'solid',
            onClick: () => setReserva('Solicitud de cambio de horario')
          },
          {
            label: 'Hablar con humana',
            variant: 'outline',
            onClick: () => setReserva('Derivado a administración')
          }
        ]}
      />

      <ChatBubble
        variant={variant}
        sender="human"
        senderName="Valeria (Administración)"
        timestamp="15:32"
        text="Hola Lucía, te guardo la camilla 3."
      />
    </div>
  );
}`;

const codigoTailwind = `import { ChatBubble } from 'fireseed-ui';

export function BurbujasConTailwind() {
  return (
    <div className="space-y-3 w-full max-w-md">
      <ChatBubble
        sender="bot"
        senderName="Sistema de Alertas"
        timestamp="Ahora"
        className="w-full"
        text={
          <div className="space-y-1">
            <p className="font-semibold text-[#FBBF24]">Comprobante verificado</p>
            <p className="text-xs text-[#FFF6DF]/80">
              Se acreditó la seña de $ 18.000 vía transferencia.
            </p>
          </div>
        }
      />
    </div>
  );
}`;

const codigoTipos = `import type {
  ChatBubbleProps,
  ChatSenderRole,
  ChatActionPill
} from 'fireseed-ui';

// Modelo de mensaje listo para persistir o mapear desde tu backend:
export interface MensajeApp {
  id: string;
  role: ChatSenderRole;
  contenido: string;
  tools?: string[];
  acciones?: ChatActionPill[];
}

export type BubbleTheme = NonNullable<ChatBubbleProps['variant']>;`;

export function ChatBubbleDocs() {
  const [variant, setVariant] = useState<'default' | 'whatsapp' | 'glow'>('default');
  const [status, setStatus] = useState<'sending' | 'sent' | 'delivered' | 'read'>('read');
  const [reserva, setReserva] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA COMPACTA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <MessageSquare className="w-3.5 h-3.5" />
            ÁTOMO • BURBUJA DE MENSAJE CONVERSACIONAL
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          ChatBubble
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Unidad conversacional para agentes de IA y atención humana. Distingue visualmente tres roles (<code className="text-[#FBBF24]">user</code>, <code className="text-[#FBBF24]">bot</code>, <code className="text-[#FBBF24]">human</code>), audita en tiempo real las herramientas ejecutadas (<code className="text-[#9EA2E2]">toolsExecuted</code>), muestra estados de entrega y despliega acciones rápidas clicables.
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

      {/* 2. HERO PLAYGROUND */}
      <ComponentPlayground
        title="Probalo ahora — Conversación por Defecto"
        description="Variante default: el usuario se alinea a la derecha con estado de lectura y la IA a la izquierda con badges de herramientas."
        code={codigoQuickStart}
        filename="FlujoBasico.tsx"
        previewClassName="p-6 sm:p-8 bg-[#0B0217]"
      >
        <div className="space-y-4 max-w-md w-full">
          <ChatBubble
            text="Hola, ¿tienen camillas libres para hoy?"
            sender="user"
            senderName="Lucía Méndez"
            timestamp="15:30"
            status="read"
          />
          <ChatBubble
            text="¡Hola Lucía! Tenemos 1 camilla disponible en Reformer a las 18:00 hs."
            sender="bot"
            senderName="Recepcionista IA"
            timestamp="15:30"
            toolsExecuted={['consultar_agenda_hoy', 'validar_cupo']}
          />
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN & QUICK START */}
      <section id="cbub-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Usá <code className="text-[#FBBF24]">ChatBubble</code> de forma aislada o componelo con <code className="text-[#9EA2E2]">ChatInput</code> y <code className="text-[#9EA2E2]">TypingIndicator</code> para construir hilos completos.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 1 — Instalá el paquete y peerDependencies
          </p>
          <CodeBlock code={codigoInstalacion} language="bash" filename="Terminal" />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 2 — Importá estilos y renderizá los mensajes
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="FlujoBasico.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES, ESTADOS Y RECETA CONTROLADA */}
      <section id="cbub-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Variantes Visuales, Estados de Entrega y Acciones Rápidas
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Cambiá entre <code className="text-[#FBBF24]">default</code>, <code className="text-[#FBBF24]">whatsapp</code> y <code className="text-[#FBBF24]">glow</code>, inspeccioná los 4 estados de <code className="text-[#9EA2E2]">status</code> (renderizados solo para <code className="text-[#9EA2E2]">sender=&quot;user&quot;</code>) y probá las píldoras interactivas de <code className="text-[#9EA2E2]">actions</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Roles, Avatar, Tools y Acciones Conectadas"
          description="Cambiá variante, estado de entrega y pulsá las acciones rápidas para actualizar la respuesta en vivo."
          code={codigoVariantesYReceta}
          filename="DemoVariantesBurbuja.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full max-w-lg space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-[#120524] border border-[#9EA2E2]/20">
              <div className="flex items-center gap-1">
                {(['default', 'whatsapp', 'glow'] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVariant(v)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold transition-colors cursor-pointer ${
                      variant === v ? 'bg-[#FBBF24] text-[#120524]' : 'text-[#9EA2E2] hover:text-[#FFF6DF]'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-1">
                {(['sending', 'sent', 'delivered', 'read'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setStatus(s)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-mono transition-colors cursor-pointer ${
                      status === s
                        ? 'bg-[#241142] text-[#FBBF24] border border-[#FBBF24]/40'
                        : 'text-[#9EA2E2]/75 hover:text-[#FFF6DF]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <ChatBubble
                variant={variant}
                sender="user"
                senderName="Lucía Méndez"
                timestamp="15:30"
                status={status}
                text="Quiero reservar la camilla de las 18:00 hs."
              />

              <ChatBubble
                variant={variant}
                sender="bot"
                senderName="Recepcionista IA"
                timestamp="15:31"
                toolsExecuted={['consultar_agenda', 'pre_reservar_cupo']}
                avatar={
                  <div className="w-7 h-7 rounded-full bg-[#FBBF24]/20 border border-[#FBBF24]/40 flex items-center justify-center text-[11px] font-bold text-[#FBBF24]">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                }
                text={reserva ? `Confirmado: ${reserva}.` : 'Elegí una acción rápida para confirmar:'}
                actions={[
                  {
                    label: 'Confirmar 18:00 hs',
                    variant: 'gold',
                    icon: <CalendarCheck className="w-3.5 h-3.5" />,
                    onClick: () => setReserva('Reformer 18:00 hs')
                  },
                  {
                    label: 'Ver otro horario',
                    variant: 'solid',
                    onClick: () => setReserva('Solicitud de cambio de horario')
                  },
                  {
                    label: 'Hablar con humana',
                    variant: 'outline',
                    onClick: () => setReserva('Derivado a administración')
                  }
                ]}
              />

              <ChatBubble
                variant={variant}
                sender="human"
                senderName="Valeria (Administración)"
                timestamp="15:32"
                text="Hola Lucía, te guardo la camilla 3."
              />
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="cbub-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS y Contenido Rico
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Como <code className="text-[#FBBF24]">text</code> acepta <code className="text-[#9EA2E2]">React.ReactNode</code>, podés inyectar contenido estructurado con Tailwind dentro del mensaje y controlar márgenes o ancho externo vía <code className="text-[#9EA2E2]">className</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Mensaje con JSX Estilizado con Tailwind"
          description="Ideal para recibos de pago, tarjetas de confirmación o resúmenes generados por herramientas de IA."
          code={codigoTailwind}
          filename="BurbujasConTailwind.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full max-w-md">
            <ChatBubble
              sender="bot"
              senderName="Sistema de Alertas"
              timestamp="Ahora"
              className="w-full"
              text={
                <div className="space-y-1">
                  <p className="font-semibold text-[#FBBF24]">Comprobante verificado</p>
                  <p className="text-xs text-[#FFF6DF]/80">
                    Se acreditó la seña de $ 18.000 vía transferencia.
                  </p>
                </div>
              }
            />
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="cbub-uso" className="space-y-4 scroll-mt-24">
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
              <li>Hilos conversacionales híbridos donde conviven cliente, agente IA (LangGraph/LLM) y operador humano.</li>
              <li>Auditoría visible de herramientas ejecutadas por la IA (<code className="text-emerald-300">toolsExecuted</code>) en consolas de supervisión.</li>
              <li>Respuestas guiadas con sugerencias rápidas clicables (<code className="text-emerald-300">actions</code>).</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Avisos estáticos de sistema o alertas de formulario (usá <code className="text-rose-300">Callout</code>).</li>
              <li>Exponer nombres internos sensibles de tablas o credenciales en <code className="text-rose-300">toolsExecuted</code> frente al usuario final: sanitizá o filtrá esos nombres antes de mostrarlos.</li>
              <li>Mostrar estados de entrega en mensajes del bot: <code className="text-rose-300">status</code> solo se renderiza cuando <code className="text-rose-300">sender === &apos;user&apos;</code>.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="cbub-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Aspecto / Tecla</th>
                <th className="p-3">Comportamiento en ChatBubble</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Acciones rápidas (Tab / Enter)</td>
                <td className="p-3">Cada píldora en <code className="text-[#9EA2E2]">actions</code> se renderiza como <code className="text-[#9EA2E2]">&lt;button type=&quot;button&quot;&gt;</code> enfocable y activable por teclado.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Contenedor de conversación</td>
                <td className="p-3">Envolvé tu lista de <code className="text-[#9EA2E2]">ChatBubble</code> en un contenedor con <code className="text-[#9EA2E2]">role=&quot;log&quot; aria-live=&quot;polite&quot;</code> para anunciar nuevos mensajes a lectores de pantalla.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Lectura y saltos de línea</td>
                <td className="p-3">El cuerpo aplica <code className="text-[#9EA2E2]">whitespace-pre-wrap break-words</code> para preservar párrafos y evitar desbordes con URLs largas.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">La entrada usa <code className="text-[#9EA2E2]">motion.div</code> (220ms). Bajo <code className="text-[#9EA2E2]">MotionConfig reducedMotion=&quot;user&quot;</code>, el desplazamiento vertical y escala se desactivan automáticamente.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="cbub-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — ChatBubble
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
                  <td className="p-3 font-mono text-[#FBBF24]">text</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Contenido del mensaje (texto plano con saltos preservados o nodos JSX).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">sender</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">ChatSenderRole (&apos;user&apos; | &apos;bot&apos; | &apos;human&apos;)</td>
                  <td className="p-3 font-mono">&apos;user&apos;</td>
                  <td className="p-3">Define alineación (derecha para <code className="text-[#9EA2E2]">user</code>, izquierda para <code className="text-[#9EA2E2]">bot</code>/<code className="text-[#9EA2E2]">human</code>), icono de cabecera y paleta.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">senderName</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;Vos&apos; | &apos;Asistente IA&apos; | &apos;Administrador (Humano)&apos;</td>
                  <td className="p-3">Nombre visible en el encabezado de la burbuja; si se omite usa la etiqueta por defecto según <code className="text-[#9EA2E2]">sender</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">timestamp</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Marca de tiempo en fuente monoespaciada (ej. <code className="text-[#9EA2E2]">&quot;18:45&quot;</code> o <code className="text-[#9EA2E2]">&quot;Hoy 11:20&quot;</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">status</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;sending&apos; | &apos;sent&apos; | &apos;delivered&apos; | &apos;read&apos;</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Indicador de entrega/lectura (spinner, tilde simple, doble tilde o doble tilde dorada). Se muestra solo cuando <code className="text-[#9EA2E2]">sender === &apos;user&apos;</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">toolsExecuted</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string[]</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Lista de nombres de herramientas de IA ejecutadas, mostradas como badges técnicos con icono ⚡ al pie del texto.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">avatar</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Avatar opcional alineado en la base lateral de la burbuja.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">actions</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">ChatActionPill[]</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Lista de botones rápidos interactivos renderizados debajo de la burbuja.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">variant</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;default&apos; | &apos;whatsapp&apos; | &apos;glow&apos;</td>
                  <td className="p-3 font-mono">&apos;default&apos;</td>
                  <td className="p-3">Esquema estético: paleta oficial FireSeed, estilo WhatsApp esmeralda/púrpura o versión con resplandor.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;&apos;</td>
                  <td className="p-3">Clases Tailwind adicionales aplicadas al contenedor raíz <code className="text-[#9EA2E2]">motion.div</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Interfaz ChatActionPill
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
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Texto visible dentro del botón de acción rápida.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onClick</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">() =&gt; void</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Callback disparado al hacer clic sobre la píldora.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">icon</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Icono opcional (14×14) a la izquierda de la etiqueta.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">variant</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;solid&apos; | &apos;outline&apos; | &apos;gold&apos;</td>
                  <td className="p-3 font-mono">&apos;outline&apos;</td>
                  <td className="p-3">Jerarquía visual de la píldora: CTA dorado (<code className="text-[#9EA2E2]">gold</code>), superficie sólida (<code className="text-[#9EA2E2]">solid</code>) o contorno traslúcido (<code className="text-[#9EA2E2]">outline</code>).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="ChatBubbleTypes.ts" />
        </div>
      </section>
    </div>
  );
}
