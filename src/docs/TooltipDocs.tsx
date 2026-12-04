/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Tooltip } from '../components/Tooltip';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  Download,
  Info,
  Keyboard,
  Layers,
  MessageSquare,
  Palette,
  Rocket,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  XCircle
} from 'lucide-react';

const QUICK_NAV = [
  { id: 'tt-quickstart', label: 'Quick Start' },
  { id: 'tt-variantes', label: 'Posiciones & Receta' },
  { id: 'tt-tailwind', label: 'Tailwind CSS' },
  { id: 'tt-uso', label: 'Cuándo Usar' },
  { id: 'tt-a11y', label: 'Accesibilidad' },
  { id: 'tt-api', label: 'API & Tipos' }
] as const;

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const codigoInstalacion = `# Incluye peerDependencies requeridas por Framer Motion y lucide-react:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Envolvé cualquier disparador con Tooltip:
import { Tooltip, Button } from 'fireseed-ui';

export function BotonGuardar() {
  return (
    <Tooltip content="Guarda los cambios en tu servidor (Ctrl + S)">
      <Button variant="solid">Guardar cambios</Button>
    </Tooltip>
  );
}`;

const codigoPosiciones = `import { useState } from 'react';
import { Tooltip, Button } from 'fireseed-ui';
import { Info, ShieldCheck, Download, Sparkles } from 'lucide-react';

export function BarraConTooltips() {
  const [silenciarAyuda, setSilenciarAyuda] = useState(false);

  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <Tooltip content="Despliegue hacia arriba (default)" position="top">
        <Button variant="solid" size="sm" leftIcon={<Info className="w-4 h-4" />}>
          Top
        </Button>
      </Tooltip>

      <Tooltip content="Políticas de acceso y seguridad" position="bottom" delay={0}>
        <Button variant="glow" size="sm" leftIcon={<ShieldCheck className="w-4 h-4" />}>
          Bottom (0ms)
        </Button>
      </Tooltip>

      <Tooltip content="Exportar planilla en formato CSV" position="left">
        <Button variant="outline" size="sm" leftIcon={<Download className="w-4 h-4" />}>
          Left
        </Button>
      </Tooltip>

      <Tooltip
        content={
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#FBBF24]" />
            Atajo rápido: Shift + K
          </span>
        }
        position="right"
        disabled={silenciarAyuda}
      >
        <Button
          variant="inset"
          size="sm"
          onClick={() => setSilenciarAyuda((prev) => !prev)}
        >
          {silenciarAyuda ? 'Right (deshabilitado)' : 'Right (JSX)'}
        </Button>
      </Tooltip>
    </div>
  );
}`;

const codigoTailwind = `import { Tooltip, Button } from 'fireseed-ui';

{/* Permitir múltiples líneas con ancho máximo controlado */}
<Tooltip
  content="Los cambios se aplican inmediatamente a todas las sedes activas del estudio."
  className="whitespace-normal max-w-[220px] text-center leading-relaxed"
>
  <Button variant="outline" size="sm">Ayuda multilínea</Button>
</Tooltip>

{/* Paleta semántica personalizada en el globo flotante */}
<Tooltip
  content="Sincronizado hace 2 min"
  position="bottom"
  className="bg-emerald-950/95 text-emerald-200 border-emerald-400/40"
>
  <Button variant="ghost" size="sm">Estado API</Button>
</Tooltip>`;

const codigoTipos = `import type { TooltipProps, TooltipPosition } from 'fireseed-ui';
import { Tooltip } from 'fireseed-ui';

export function AyudaRapida(
  props: Omit<TooltipProps, 'delay'> & { position?: TooltipPosition }
) {
  return <Tooltip delay={100} {...props} />;
}`;

export function TooltipDocs() {
  const [silenciarAyuda, setSilenciarAyuda] = useState(false);

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA COMPACTA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <MessageSquare className="w-3.5 h-3.5" />
            ÁTOMO • INFORMACIÓN CONTEXTUAL
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Tooltip
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Globo informativo no invasivo que aparece al pasar el puntero o enfocar con teclado. Soporta 4 direcciones (<code className="text-[#FBBF24]">top</code>, <code className="text-[#FBBF24]">bottom</code>, <code className="text-[#FBBF24]">left</code>, <code className="text-[#FBBF24]">right</code>), retardo configurable de apertura y animación suave con <strong>Framer Motion</strong>.
        </p>

        <nav aria-label="En esta página" className="flex flex-wrap items-center gap-1.5 pt-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#9EA2E2]/70 mr-1">
            En esta página:
          </span>
          {QUICK_NAV.map((item) => (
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

      {/* 2. HERO PLAYGROUND (VARIANTE DEFAULT) */}
      <ComponentPlayground
        title="Probalo ahora — Pasá el cursor o enfocalo con Tab"
        description="Por defecto se abre arriba (position='top') con 150ms de retardo para evitar parpadeos accidentales."
        code={codigoQuickStart}
        filename="BotonGuardar.tsx"
        previewClassName="py-14 bg-[#0B0217]"
      >
        <Tooltip content="Guarda los cambios en tu servidor (Ctrl + S)">
          <Button variant="solid">Guardar cambios</Button>
        </Tooltip>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="tt-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Envolvé cualquier botón, ícono o elemento enfocable con <code className="text-[#FBBF24]">&lt;Tooltip content=&quot;...&quot;&gt;</code> sin necesidad de Provider global.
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
            Paso 2 — Importá estilos globales y envolvé el disparador
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="BotonGuardar.tsx" />
        </div>
      </section>

      {/* 4. POSICIONES, CONTENIDO JSX Y DESHABILITADO */}
      <section id="tt-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Las 4 Posiciones, Retardo y Contenido JSX
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">content</code> acepta texto o nodos React; con <code className="text-[#FBBF24]">delay</code> calibrás la espera en milisegundos y con <code className="text-[#FBBF24]">disabled</code> silenciás el globo sin desactivar el botón hijo.
          </p>
        </div>

        <ComponentPlayground
          title="Receta: Toolbar con 4 Direcciones y Toggle de Deshabilitado"
          description="Pasá el puntero sobre cada botón. Tocá el último botón para alternar disabled={true/false}."
          code={codigoPosiciones}
          filename="BarraConTooltips.tsx"
          previewClassName="py-16 px-6 bg-[#0B0217] flex-wrap gap-4"
        >
          <Tooltip content="Despliegue hacia arriba (default)" position="top">
            <Button variant="solid" size="sm" leftIcon={<Info className="w-4 h-4" />}>
              Top
            </Button>
          </Tooltip>

          <Tooltip content="Políticas de acceso y seguridad" position="bottom" delay={0}>
            <Button variant="glow" size="sm" leftIcon={<ShieldCheck className="w-4 h-4" />}>
              Bottom (0ms)
            </Button>
          </Tooltip>

          <Tooltip content="Exportar planilla en formato CSV" position="left">
            <Button variant="outline" size="sm" leftIcon={<Download className="w-4 h-4" />}>
              Left
            </Button>
          </Tooltip>

          <Tooltip
            content={
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#FBBF24]" />
                Atajo rápido: Shift + K
              </span>
            }
            position="right"
            disabled={silenciarAyuda}
          >
            <Button
              variant="inset"
              size="sm"
              onClick={() => setSilenciarAyuda((prev) => !prev)}
            >
              {silenciarAyuda ? 'Right (deshabilitado)' : 'Right (JSX)'}
            </Button>
          </Tooltip>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="tt-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS (className)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            La prop <code className="text-[#FBBF24]">className</code> se aplica sobre el globo <code className="text-[#9EA2E2]">role=&quot;tooltip&quot;</code>, permitiendo cambiar colores, sombras o habilitar salto de línea para textos más descriptivos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Textos de Varias Líneas</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Trae <code className="text-[#9EA2E2]">whitespace-nowrap</code> por defecto. Para párrafos breves, sobrescribilo con <code className="text-[#9EA2E2]">whitespace-normal max-w-xs</code>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Contenedores con Overflow</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Se posiciona en absoluto (<code className="text-[#9EA2E2]">z-50</code>) respecto al disparador: evitá ancestros inmediatos con <code className="text-[#9EA2E2]">overflow-hidden</code> que recorten el globo.
            </p>
          </div>
        </div>

        <CodeBlock code={codigoTailwind} language="tsx" filename="TooltipTailwind.tsx" />
      </section>

      {/* 6. CUÁNDO USAR + ACCESIBILIDAD */}
      <section id="tt-uso" className="space-y-4 scroll-mt-24">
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
              <li>Aclarar botones solo-ícono, atajos de teclado o abreviaturas técnicas.</li>
              <li>Mostrar pistas breves de 3 a 10 palabras que complementen la acción sin saturar la pantalla.</li>
              <li>Indicadores de estado rápido al pasar el puntero o navegar con <code className="text-emerald-300">Tab</code>.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Contenido interactivo (links, botones o formularios): el globo usa <code className="text-rose-300">pointer-events-none</code>; usá <code className="text-rose-300">DropdownMenu</code> o <code className="text-rose-300">Modal</code>.</li>
              <li>Información crítica indispensable en pantallas táctiles (en mobile no existe hover sostenido).</li>
              <li>Mensajes de error de validación en formularios (mostralos visibles con la prop <code className="text-rose-300">error</code>).</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="tt-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Evento / Atributo</th>
                <th className="p-3">Comportamiento Automático</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Tab / Shift+Tab</td>
                <td className="p-3">Abre el tooltip al recibir foco (<code className="text-[#9EA2E2]">onFocus</code>) en el disparador hijo y lo cierra inmediatamente al perderlo (<code className="text-[#9EA2E2]">onBlur</code>).</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">role=&quot;tooltip&quot;</td>
                <td className="p-3">El contenedor flotante expone <code className="text-[#9EA2E2]">role=&quot;tooltip&quot;</code> y <code className="text-[#9EA2E2]">pointer-events-none</code> para no interferir con clics cercanos.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Hijo deshabilitado</td>
                <td className="p-3">Si el botón interno tiene <code className="text-[#9EA2E2]">disabled</code> (que bloquea eventos de puntero/foco), envolvelo en un <code className="text-[#9EA2E2]">&lt;span tabIndex=&#123;0&#125;&gt;</code> si necesitás explicar por qué está bloqueado.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Usa una micro-transición de <code className="text-[#9EA2E2]">150ms</code> (<code className="text-[#9EA2E2]">4px</code> y <code className="text-[#9EA2E2]">scale 0.95 → 1</code>); con <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> se reduce a un fade directo.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="tt-api" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Tooltip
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
                  <td className="p-3 font-mono text-[#FBBF24]">content</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Texto o JSX mostrado dentro del globo. Si es falsy o vacío, el globo no se renderiza.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">children</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Elemento disparador que activa el tooltip por hover o foco.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">position</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">TooltipPosition</td>
                  <td className="p-3 font-mono">&apos;top&apos;</td>
                  <td className="p-3">Dirección de apertura: <code className="text-[#9EA2E2]">&apos;top&apos; | &apos;bottom&apos; | &apos;left&apos; | &apos;right&apos;</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">delay</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">150</td>
                  <td className="p-3">Milisegundos de espera antes de mostrar el globo tras <code className="text-[#9EA2E2]">mouseEnter</code> o <code className="text-[#9EA2E2]">focus</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabled</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Inhabilita la apertura del tooltip sin bloquear la interacción del elemento hijo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales aplicadas al globo flotante <code className="text-[#9EA2E2]">role=&quot;tooltip&quot;</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="TooltipTypes.ts" />
        </div>
      </section>
    </div>
  );
}
