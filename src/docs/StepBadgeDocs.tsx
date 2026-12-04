/* Developed by FireSeed - Fueling Innovation */
import { StepBadge } from '../components/StepBadge';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  XCircle,
  Hash,
  Keyboard,
  Layers,
  Palette,
  Rocket,
  ShieldAlert
} from 'lucide-react';

const QUICK_NAV = [
  { id: 'sb-quickstart', label: 'Quick Start' },
  { id: 'sb-variantes', label: 'Variantes & Receta' },
  { id: 'sb-tailwind', label: 'Tailwind CSS' },
  { id: 'sb-uso', label: 'Cuándo Usar' },
  { id: 'sb-a11y', label: 'Accesibilidad' },
  { id: 'sb-api', label: 'API & Tipos' }
] as const;

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const codigoInstalacion = `# Incluye peerDependencies requeridas por Framer Motion:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Numerá instrucciones o pasos en línea con StepBadge:
import { StepBadge } from 'fireseed-ui';

export function PasoInicial() {
  return (
    <div className="flex items-center gap-3">
      <StepBadge>1</StepBadge>
      <span className="text-sm text-[#FFF6DF]">Instalá las dependencias del proyecto</span>
    </div>
  );
}`;

const codigoVariantes = `import { StepBadge } from 'fireseed-ui';

export function GuiaRapida() {
  return (
    <ol className="w-full max-w-md space-y-3">
      <li className="flex items-center gap-3 p-3 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/20">
        <StepBadge variant="solid">1</StepBadge>
        <span className="text-sm text-[#FFF6DF]">Conectá tu cuenta de Mercado Pago</span>
      </li>
      <li className="flex items-center gap-3 p-3 rounded-xl bg-[#1A0B2E] border border-[#FBBF24]/25">
        <StepBadge variant="glow">2</StepBadge>
        <span className="text-sm text-[#FFF6DF]">Definí los horarios y cupos por camilla</span>
      </li>
      <li className="flex items-center gap-3 p-3 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/15">
        <StepBadge variant="inset">3</StepBadge>
        <span className="text-sm text-[#9EA2E2]">Activá recordatorios automáticos por WhatsApp</span>
      </li>
    </ol>
  );
}`;

const codigoTailwind = `import { StepBadge } from 'fireseed-ui';

{/* Ampliar diámetro y tipografía manteniendo círculo perfecto */}
<StepBadge variant="solid" className="h-9 w-9 text-sm">01</StepBadge>

{/* Personalizar paleta semántica (ej. paso completado en esmeralda) */}
<StepBadge variant="glow" className="bg-emerald-500/15 text-emerald-400 border-emerald-500/30">
  ✓
</StepBadge>

{/* Desactivar micro-escala en hover si el indicador es estático */}
<StepBadge variant="inset" whileHover={undefined} whileTap={undefined}>
  3
</StepBadge>`;

const codigoTipos = `import type { ComponentProps } from 'react';
import { StepBadge } from 'fireseed-ui';

export type StepBadgeProps = ComponentProps<typeof StepBadge>;
export type StepBadgeVariant = NonNullable<StepBadgeProps['variant']>;
export type StepBadgeSize = NonNullable<StepBadgeProps['size']>;`;

export function StepBadgeDocs() {
  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA COMPACTA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <Hash className="w-3.5 h-3.5" />
            ÁTOMO • INDICADOR NUMÉRICO CIRCULAR
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          StepBadge
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Indicador circular compacto con tipografía monoespaciada y micro-resorte de <strong>Framer Motion</strong>, diseñado para listas de pasos, checklists guiadas e instrucciones secuenciales sin deformarse en contenedores flex.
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
        title="Vista previa — Variante por defecto (solid)"
        description="Círculo de alto contraste en oro solar con shrink-0 y resorte táctil sutil al pasar el puntero."
        code={codigoQuickStart}
        filename="PasoInicial.tsx"
        previewClassName="p-8 sm:p-10 bg-[#0B0217]"
      >
        <div className="flex items-center gap-3 px-5 py-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 shadow-xl">
          <StepBadge>1</StepBadge>
          <span className="text-sm font-medium text-[#FFF6DF]">
            Instalá las dependencias del proyecto
          </span>
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="sb-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Instalá <code className="text-[#FBBF24]">fireseed-ui</code> con <code className="text-[#9EA2E2]">framer-motion</code>, importá los estilos globales y pasá el número o ícono como <code className="text-[#FBBF24]">children</code>.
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
            Paso 2 — Importá estilos globales y renderizá tu primer paso
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="PasoInicial.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES Y RECETA REAL */}
      <section id="sb-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Las 3 Variantes y Receta de Checklist
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Usá <code className="text-[#FBBF24]">solid</code> para pasos completados o destacados, <code className="text-[#FBBF24]">glow</code> para el paso en curso y <code className="text-[#FBBF24]">inset</code> para pasos pendientes en segundo plano.
          </p>
        </div>

        <ComponentPlayground
          title="Receta: Guía de Configuración en 3 Pasos"
          description="Compará solid, glow e inset en una lista ordenada real."
          code={codigoVariantes}
          filename="GuiaRapida.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <ol className="w-full max-w-md space-y-3 text-left">
            <li className="flex items-center gap-3 p-3.5 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/20">
              <StepBadge variant="solid">1</StepBadge>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-[#FFF6DF]">Conectá tu cuenta de Mercado Pago</span>
                <span className="text-[11px] font-mono text-[#9EA2E2]/70">variant=&quot;solid&quot;</span>
              </div>
            </li>
            <li className="flex items-center gap-3 p-3.5 rounded-xl bg-[#1A0B2E] border border-[#FBBF24]/25">
              <StepBadge variant="glow">2</StepBadge>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-[#FFF6DF]">Definí los horarios y cupos por camilla</span>
                <span className="text-[11px] font-mono text-[#FBBF24]/80">variant=&quot;glow&quot;</span>
              </div>
            </li>
            <li className="flex items-center gap-3 p-3.5 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/15">
              <StepBadge variant="inset">3</StepBadge>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-[#9EA2E2]">Activá recordatorios automáticos por WhatsApp</span>
                <span className="text-[11px] font-mono text-[#9EA2E2]/60">variant=&quot;inset&quot;</span>
              </div>
            </li>
          </ol>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="sb-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS (className)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            El círculo base mide <code className="text-[#9EA2E2]">h-6 w-6</code> con <code className="text-[#9EA2E2]">shrink-0</code> para evitar compresión junto a textos largos. Podés escalar su diámetro o redefinir colores mediante <code className="text-[#FBBF24]">className</code>.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Diámetro Personalizado</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Combiná <code className="text-[#9EA2E2]">h-8 w-8 text-sm</code> o <code className="text-[#9EA2E2]">h-10 w-10 text-base</code> en <code className="text-[#9EA2E2]">className</code> para adaptar el tamaño a encabezados grandes.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Física Configurable</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Al extender <code className="text-[#9EA2E2]">HTMLMotionProps&lt;&apos;div&apos;&gt;</code>, cualquier prop de Framer Motion sobrescribe la animación por defecto.
            </p>
          </div>
        </div>

        <CodeBlock code={codigoTailwind} language="tsx" filename="StepBadgeTailwind.tsx" />
      </section>

      {/* 6. CUÁNDO USAR + ACCESIBILIDAD */}
      <section id="sb-uso" className="space-y-4 scroll-mt-24">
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
              <li>Numerar pasos breves dentro de guías de instalación, documentación o tarjetas instructivas.</li>
              <li>Destacar la jerarquía de un flujo de 2 a 5 ítems sin necesidad de barra conectora.</li>
              <li>Mostrar índices cortos de 1 o 2 caracteres (ej. <code className="text-emerald-300">1</code>, <code className="text-emerald-300">02</code>, <code className="text-emerald-300">A</code>).</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Asistentes interactivos multi-etapa con progreso conectado: usá <code className="text-rose-300">Stepper</code>.</li>
              <li>Etiquetas de texto o estados (<code className="text-rose-300">&quot;Activo&quot;</code>, <code className="text-rose-300">&quot;Pendiente&quot;</code>): usá <code className="text-rose-300">Badge</code>.</li>
              <li>Botones de acción clicables sin semántica nativa (preferí <code className="text-rose-300">Button size=&quot;icon&quot;</code>).</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="sb-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Aspecto / Comportamiento</th>
                <th className="p-3">Recomendación y Soporte</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Semántica de lista</td>
                <td className="p-3">Envolvé los pasos en <code className="text-[#9EA2E2]">&lt;ol&gt;</code> y <code className="text-[#9EA2E2]">&lt;li&gt;</code>; añadí <code className="text-[#9EA2E2]">aria-hidden=&quot;true&quot;</code> al badge si el orden ya es anunciado por la lista.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Teclado</td>
                <td className="p-3">Elemento visual no enfocable (<code className="text-[#9EA2E2]">motion.div</code>), por lo que no interrumpe el orden de tabulación.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Usa un micro-resorte en hover/tap (<code className="text-[#9EA2E2]">scale 1.02 / 0.98</code>). Se atenúa automáticamente bajo <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> de Framer Motion.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="sb-api" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — StepBadge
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
                  <td className="p-3 font-mono text-[#FBBF24]">children</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Número, letra o micro-ícono centrado dentro del círculo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">variant</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;solid&apos; | &apos;glow&apos; | &apos;inset&apos;</td>
                  <td className="p-3 font-mono">&apos;solid&apos;</td>
                  <td className="p-3">Estilo visual: dorado sólido (<code className="text-[#9EA2E2]">solid</code>), traslúcido con brillo inferior (<code className="text-[#9EA2E2]">glow</code>) o grabado interior (<code className="text-[#9EA2E2]">inset</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">size</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;sm&apos; | &apos;md&apos; | &apos;lg&apos;</td>
                  <td className="p-3 font-mono">&apos;md&apos;</td>
                  <td className="p-3">Prop de escala tipada (el diámetro base es <code className="text-[#9EA2E2]">h-6 w-6</code>; personalizable con <code className="text-[#9EA2E2]">className</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales fusionadas con <code className="text-[#9EA2E2]">cn</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">...props</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLMotionProps&lt;&apos;div&apos;&gt;</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Props de Framer Motion (<code className="text-[#9EA2E2]">whileHover</code>, <code className="text-[#9EA2E2]">whileTap</code>, <code className="text-[#9EA2E2]">transition</code>) y atributos ARIA/DOM.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="StepBadgeTypes.ts" />
        </div>
      </section>
    </div>
  );
}
