/* Developed by FireSeed - Fueling Innovation */
import { Callout } from '../components/Callout';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  Keyboard,
  Megaphone,
  Moon,
  Palette,
  Rocket,
  ShieldAlert,
  Sparkles,
  Sun,
  Wind,
  XCircle
} from 'lucide-react';

const codigoInstalacion = `# Incluye peerDependencies requeridas por las animaciones de Framer Motion:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Destacá un aviso o nota importante con Callout:
import { Callout } from 'fireseed-ui';

export function AvisoReserva() {
  return (
    <Callout title="Política de cancelación">
      Podés reprogramar tu clase sin cargo hasta 6 horas antes del inicio del turno.
    </Callout>
  );
}`;

const codigoVariantes = `import { Callout } from 'fireseed-ui';
import { Sparkles } from 'lucide-react';

export function VariantesCallout() {
  return (
    <div className="flex flex-col gap-3">
      <Callout variant="default" title="Nota general">
        Bloque neutral para aclaraciones de uso o tips rápidos.
      </Callout>

      <Callout variant="info" title="Información" role="status">
        Los cambios de horario se sincronizan automáticamente con Google Calendar.
      </Callout>

      <Callout variant="success" title="Operación confirmada" role="status">
        El comprobante de pago fue verificado y tu abono ya está activo.
      </Callout>

      <Callout variant="warning" title="Cupos limitados">
        Solo quedan 2 camillas disponibles para el turno de las 18:00 hs.
      </Callout>

      <Callout variant="error" title="Error de cobro" role="alert">
        No pudimos procesar la tarjeta. Verificá los datos o intentá con otro medio.
      </Callout>

      <Callout
        variant="glow"
        title="Plan Pro FireSeed"
        icon={<Sparkles className="w-4 h-4 text-[#FBBF24]" />}
      >
        Incluye recordatorios automáticos por WhatsApp y estadísticas en tiempo real.
      </Callout>
    </div>
  );
}`;

const codigoTailwind = `import { Callout } from 'fireseed-ui';
import { ShieldAlert } from 'lucide-react';

export function CalloutConTailwind() {
  return (
    <div className="flex flex-col gap-3">
      {/* Acento lateral reforzado y esquinas amplias */}
      <Callout
        variant="info"
        title="Actualización programada"
        className="rounded-2xl border-l-4 border-l-sky-400 bg-sky-500/10"
      >
        El servidor realizará mantenimiento el domingo a las 03:00 AM (5 minutos).
      </Callout>

      {/* Variante compacta con icono Lucide y contraste para tema claro */}
      <Callout
        variant="warning"
        icon={<ShieldAlert className="w-4 h-4 text-amber-600" />}
        title="Atención en modo claro"
        className="bg-amber-50 border-amber-300 text-amber-950 [&_h4]:text-amber-950"
      >
        Sobreescribí colores de fondo, borde y título directamente con utilidades Tailwind.
      </Callout>
    </div>
  );
}`;

const codigoTipos = `import type { ComponentProps } from 'react';
import { Callout } from 'fireseed-ui';

// Inferencia directa de todas las props públicas (incluye HTMLMotionProps<'div'>):
type CalloutProps = ComponentProps<typeof Callout>;
type CalloutVariant = NonNullable<CalloutProps['variant']>;
// 'default' | 'info' | 'success' | 'warning' | 'error' | 'glow'`;

const QUICK_NAV_ITEMS = [
  { id: 'co-quickstart', label: 'Quick Start' },
  { id: 'co-variantes', label: 'Variantes y Temas' },
  { id: 'co-tailwind', label: 'Tailwind CSS' },
  { id: 'co-a11y', label: 'Uso y Accesibilidad' },
  { id: 'co-api', label: 'API y Tipos' }
] as const;

export function CalloutDocs() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA "EN ESTA PÁGINA" */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <Megaphone className="w-3.5 h-3.5" />
            ORGANISMO • AVISOS Y ALERTAS
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Callout
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Contenedor semántico de llamada para destacar avisos, advertencias, confirmaciones y notas técnicas en flujos de trabajo o documentación. Incluye 6 variantes con iconos por defecto, entrada suave con Framer Motion y herencia completa de <code className="text-[#9EA2E2]">HTMLMotionProps&lt;&apos;div&apos;&gt;</code>.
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
        title="Vista Previa Principal — Variante por Defecto"
        description="Renderizado por defecto (variant='default') con título opcional e icono integrado."
        code={codigoQuickStart}
        filename="AvisoReserva.tsx"
        previewClassName="p-6 sm:p-10 bg-[#0B0217]"
      >
        <div className="w-full max-w-xl">
          <Callout title="Política de cancelación">
            Podés reprogramar tu clase sin cargo hasta 6 horas antes del inicio del turno.
          </Callout>
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="co-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Pasá <code className="text-[#FBBF24]">title</code> para el encabezado semántico (<code className="text-[#9EA2E2]">&lt;h4&gt;</code>), <code className="text-[#FBBF24]">variant</code> para el código visual y opcionalmente <code className="text-[#FBBF24]">icon</code> para reemplazar el emoji por un icono de <code className="text-[#9EA2E2]">lucide-react</code>.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 1 — Instalá el paquete y sus peer dependencies
          </p>
          <CodeBlock code={codigoInstalacion} language="bash" filename="Terminal" />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 2 — Importá los estilos globales y renderizá tu Callout
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="AvisoReserva.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES SEMÁNTICAS Y MODO CLARO/OSCURO */}
      <section id="co-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Las 6 Variantes Semánticas y Contraste Claro/Oscuro
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Elegí entre <code className="text-[#FBBF24]">default</code>, <code className="text-[#FBBF24]">info</code>, <code className="text-[#FBBF24]">success</code>, <code className="text-[#FBBF24]">warning</code>, <code className="text-[#FBBF24]">error</code> y <code className="text-[#FBBF24]">glow</code>. En fondos claros podés ajustar texto y fondo vía <code className="text-[#9EA2E2]">className</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Catálogo de Variantes e Iconos Personalizados"
          description="Explorá las 6 variantes en modo oscuro y su adaptación a superficies claras."
          code={codigoVariantes}
          filename="VariantesCallout.tsx"
          previewClassName="flex-col items-stretch gap-5 p-5 sm:p-7 bg-[#0B0217]"
        >
          <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#FBBF24]">
              <Moon className="w-3.5 h-3.5" /> Modo Oscuro (Nativo)
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Callout variant="default" title="Nota general">
                Bloque neutral para aclaraciones de uso o tips rápidos.
              </Callout>
              <Callout variant="info" title="Información" role="status">
                Los horarios se sincronizan automáticamente con Google Calendar.
              </Callout>
              <Callout variant="success" title="Operación confirmada" role="status">
                El comprobante fue verificado y tu abono ya está activo.
              </Callout>
              <Callout variant="warning" title="Cupos limitados">
                Solo quedan 2 camillas disponibles para el turno de las 18:00 hs.
              </Callout>
              <Callout variant="error" title="Error de cobro" role="alert">
                No pudimos procesar la tarjeta. Verificá los datos ingresados.
              </Callout>
              <Callout
                variant="glow"
                title="Plan Pro FireSeed"
                icon={<Sparkles className="w-4 h-4 text-[#FBBF24]" />}
              >
                Recordatorios automáticos por WhatsApp y métricas en vivo.
              </Callout>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FFFFFF] p-5 border border-slate-200 space-y-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
              <Sun className="w-3.5 h-3.5" /> Modo Claro (ajustado con className)
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <Callout
                variant="info"
                title="Sincronización activa"
                className="bg-blue-50 border-blue-200 text-blue-950 [&_h4]:text-blue-950"
              >
                Tu agenda está conectada correctamente con el calendario.
              </Callout>
              <Callout
                variant="success"
                title="Pago acreditado"
                className="bg-emerald-50 border-emerald-200 text-emerald-950 [&_h4]:text-emerald-950"
              >
                Recibimos tu transferencia y liberamos las 8 clases del pack.
              </Callout>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="co-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">Callout</code> combina <code className="text-[#9EA2E2]">baseStyles</code>, la variante elegida y tu <code className="text-[#9EA2E2]">className</code> con <code className="text-[#9EA2E2]">tailwind-merge</code>, permitiendo sobreescribir padding, bordes, colores y el color del <code className="text-[#9EA2E2]">&lt;h4&gt;</code> interno.
          </p>
        </div>

        <ComponentPlayground
          title="Personalización con className e Iconos Lucide"
          description="Borde lateral de acento y sobreescritura completa para fondos claros."
          code={codigoTailwind}
          filename="CalloutConTailwind.tsx"
          previewClassName="flex-col items-stretch gap-3 p-6 sm:p-8 bg-[#0B0217]"
        >
          <Callout
            variant="info"
            title="Actualización programada"
            className="rounded-2xl border-l-4 border-l-sky-400 bg-sky-500/10"
          >
            El servidor realizará mantenimiento el domingo a las 03:00 AM (5 minutos).
          </Callout>
          <Callout
            variant="warning"
            icon={<ShieldAlert className="w-4 h-4 text-amber-600" />}
            title="Atención en modo claro"
            className="bg-amber-50 border-amber-300 text-amber-950 [&_h4]:text-amber-950"
          >
            Sobreescribí colores de fondo, borde y título directamente con utilidades Tailwind.
          </Callout>
        </ComponentPlayground>
      </section>

      {/* 6. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="co-a11y" className="space-y-6 scroll-mt-24">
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
              <li>Avisos persistentes dentro del flujo de lectura (formularios, paneles de configuración o guías).</li>
              <li>Advertencias de validación global o estados importantes que el usuario debe leer antes de continuar.</li>
              <li>Resaltar beneficios clave o reglas de negocio con <code className="text-emerald-300">variant=&quot;glow&quot;</code>.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Notificaciones efímeras que desaparecen solas tras guardar (usá un Toast o notificación flotante).</li>
              <li>Confirmaciones destructivas que bloquean una acción (usá <code className="text-rose-300">ConfirmModal</code>).</li>
              <li>Apilar 4 o 5 callouts seguidos en la misma vista: diluye la jerarquía visual.</li>
            </ul>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-[#FBBF24]" />
            Accesibilidad, Teclado y Movimiento Reducido
          </h3>
          <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
                <tr>
                  <th className="p-3">Aspecto / Comportamiento</th>
                  <th className="p-3">Detalle de Implementación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Roles ARIA dinámicos</td>
                  <td className="p-3">No fija un rol intrusivo por defecto; como acepta <code className="text-[#9EA2E2]">...props</code>, pasá <code className="text-[#9EA2E2]">role=&quot;status&quot;</code> para avisos informativos o <code className="text-[#9EA2E2]">role=&quot;alert&quot;</code> para errores críticos.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Jerarquía y foco</td>
                  <td className="p-3">Contenedor no enfocable; si incluís enlaces o botones dentro de <code className="text-[#9EA2E2]">children</code>, conservan el flujo natural de <code className="text-[#9EA2E2]">Tab</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                  <td className="p-3">Anima entrada con Framer Motion (<code className="text-[#9EA2E2]">opacity</code> + <code className="text-[#9EA2E2]">y: 4 → 0</code> en 250 ms). Con <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> o pasando <code className="text-[#9EA2E2]">initial=&#123;false&#125;</code> se elimina el movimiento.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="co-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Callout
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
                  <td className="p-3 font-mono text-[#FBBF24]">variant</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;default&apos; | &apos;info&apos; | &apos;success&apos; | &apos;warning&apos; | &apos;error&apos; | &apos;glow&apos;</td>
                  <td className="p-3 font-mono">&apos;default&apos;</td>
                  <td className="p-3">Define fondo, borde, paleta de color e icono por defecto del aviso.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">title</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Título opcional renderizado en <code className="text-[#9EA2E2]">&lt;h4&gt;</code> arriba del contenido principal.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">icon</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">ReactNode</td>
                  <td className="p-3 font-mono">Emoji según variant</td>
                  <td className="p-3">Icono personalizado (ej. Lucide) que reemplaza al emoji predeterminado de la variante.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">children</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Cuerpo del mensaje (texto, párrafos, enlaces o acciones en línea).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales fusionadas con <code className="text-[#9EA2E2]">cn()</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">...props</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLMotionProps&lt;&apos;div&apos;&gt;</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Props nativas de <code className="text-[#9EA2E2]">motion.div</code> y atributos HTML/ARIA (<code className="text-[#9EA2E2]">role</code>, <code className="text-[#9EA2E2]">aria-live</code>, <code className="text-[#9EA2E2]">initial</code>, <code className="text-[#9EA2E2]">transition</code>).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="CalloutTypes.ts" />
        </div>
      </section>
    </div>
  );
}
