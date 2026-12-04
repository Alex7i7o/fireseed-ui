/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { AnimateIn } from '../components/AnimateIn';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  Flame,
  Keyboard,
  Layers,
  Palette,
  Rocket,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  XCircle
} from 'lucide-react';
import { haptics } from '../utils/haptics';

const QUICK_NAV = [
  { id: 'ai-quickstart', label: 'Quick Start' },
  { id: 'ai-variantes', label: 'Variantes & Receta' },
  { id: 'ai-tailwind', label: 'Tailwind CSS' },
  { id: 'ai-uso', label: 'Cuándo Usar' },
  { id: 'ai-a11y', label: 'Accesibilidad' },
  { id: 'ai-api', label: 'API & Tipos' }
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

// 2. Envolvé cualquier bloque para animar su entrada al montar:
import { AnimateIn } from 'fireseed-ui';

export function ResumenBienvenida() {
  return (
    <AnimateIn>
      <h3 className="text-lg font-bold text-[#FFF6DF]">Sesión confirmada</h3>
      <p className="text-xs text-[#9EA2E2] mt-1">
        Entrada fluida con resorte elástico (stiffness: 350, damping: 25).
      </p>
    </AnimateIn>
  );
}`;

const codigoVariantes = `import { useState } from 'react';
import { AnimateIn, Button } from 'fireseed-ui';

export function PanelAnimado() {
  const [trigger, setTrigger] = useState(0);
  const [variant, setVariant] = useState<'solid' | 'glow' | 'inset'>('glow');
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');

  return (
    <div className="space-y-4 w-full max-w-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(['solid', 'glow', 'inset'] as const).map((v) => (
            <Button key={v} size="sm" variant={variant === v ? 'glow' : 'outline'} onClick={() => setVariant(v)}>
              {v}
            </Button>
          ))}
        </div>
        <div className="flex gap-1.5">
          {(['sm', 'md', 'lg'] as const).map((s) => (
            <Button key={s} size="sm" variant={size === s ? 'solid' : 'outline'} onClick={() => setSize(s)}>
              {s}
            </Button>
          ))}
        </div>
      </div>

      <AnimateIn variant={variant} size={size} triggerKey={\`\${trigger}-\${variant}-\${size}\`}>
        <h4 className="font-bold text-[#FFF6DF]">Variante {variant} · tamaño {size}</h4>
        <p className="text-xs text-[#9EA2E2] mt-1">
          Cambiar triggerKey relanza el resorte de entrada sin recargar la vista.
        </p>
      </AnimateIn>

      <Button size="sm" variant="glow" onClick={() => setTrigger((n) => n + 1)}>
        Re-ejecutar Animación
      </Button>
    </div>
  );
}`;

const codigoTailwind = `import { AnimateIn } from 'fireseed-ui';

{/* Lista escalonada sobrescribiendo transition.delay + estilos con Tailwind */}
{['Evaluación', 'Plan Activo', 'Seguimiento'].map((item, index) => (
  <AnimateIn
    key={item}
    variant="inset"
    size="sm"
    transition={{ type: 'spring', stiffness: 350, damping: 25, delay: index * 0.08 }}
    className="border-[#FBBF24]/25 hover:border-[#FBBF24]/50"
  >
    {item}
  </AnimateIn>
))}`;

const codigoTipos = `import type { ComponentProps } from 'react';
import { AnimateIn } from 'fireseed-ui';

export type AnimateInProps = ComponentProps<typeof AnimateIn>;
export type AnimateInVariant = NonNullable<AnimateInProps['variant']>;
export type AnimateInSize = NonNullable<AnimateInProps['size']>;`;

export function AnimateInDocs() {
  const [heroKey, setHeroKey] = useState(0);
  const [trigger, setTrigger] = useState(0);
  const [variant, setVariant] = useState<'solid' | 'glow' | 'inset'>('glow');
  const [size, setSize] = useState<'sm' | 'md' | 'lg'>('md');

  const handleReplay = () => {
    haptics.light();
    setTrigger((n) => n + 1);
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA COMPACTA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <Sparkles className="w-3.5 h-3.5" />
            ORGANISMO • CONTENEDOR DE ENTRADA ANIMADA
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          AnimateIn
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Contenedor estilizado sobre <code className="text-[#FBBF24]">motion.div</code> con animación de entrada acelerada por GPU (<code className="text-[#9EA2E2]">opacity</code>, <code className="text-[#9EA2E2]">y: 14 → 0</code>, <code className="text-[#9EA2E2]">scale: 0.98 → 1</code>) y resorte elástico precalibrado (<code className="text-[#9EA2E2]">stiffness: 350, damping: 25</code>).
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

      {/* 2. HERO PLAYGROUND (VARIANTE DEFAULT SOLID) */}
      <ComponentPlayground
        title="Probalo ahora — Variante por defecto (solid, md)"
        description="Tocá el botón para volver a disparar la entrada sin recargar la página."
        code={codigoQuickStart}
        filename="ResumenBienvenida.tsx"
        previewClassName="p-8 sm:p-10 bg-[#0B0217] flex-col gap-4"
      >
        <AnimateIn triggerKey={heroKey} className="w-full max-w-md text-left">
          <h3 className="text-lg font-bold text-[#FFF6DF]">Sesión confirmada</h3>
          <p className="text-xs text-[#9EA2E2] mt-1">
            Entrada fluida con resorte elástico (stiffness: 350, damping: 25).
          </p>
        </AnimateIn>

        <Button
          variant="outline"
          size="sm"
          leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
          onClick={() => setHeroKey((k) => k + 1)}
        >
          Repetir entrada
        </Button>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="ai-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Asegurate de tener <code className="text-[#9EA2E2]">framer-motion</code> instalado, importá los estilos globales una vez y envolvé el contenido con <code className="text-[#FBBF24]">&lt;AnimateIn&gt;</code>.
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
            Paso 2 — Importá estilos globales y animá tu primer bloque
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="ResumenBienvenida.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES, TAMAÑOS Y TRIGGERKEY */}
      <section id="ai-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Variantes, Tamaños y Reactivación con triggerKey
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Combiná superficies <code className="text-[#FBBF24]">solid</code>, <code className="text-[#FBBF24]">glow</code> e <code className="text-[#FBBF24]">inset</code> con espaciados <code className="text-[#FBBF24]">sm</code>, <code className="text-[#FBBF24]">md</code> y <code className="text-[#FBBF24]">lg</code>. Cambiá <code className="text-[#FBBF24]">triggerKey</code> cuando quieras relanzar la animación al cambiar de pestaña o filtro.
          </p>
        </div>

        <ComponentPlayground
          title="Receta: Selector en Vivo de Variante, Tamaño y Re-ejecución"
          description="Cambiá los controles o pulsá Re-ejecutar para ver la transición."
          code={codigoVariantes}
          filename="PanelAnimado.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217] flex-col gap-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 w-full max-w-lg p-3.5 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/20 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase text-[#9EA2E2]">Variante:</span>
              {(['solid', 'glow', 'inset'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => {
                    setVariant(v);
                    handleReplay();
                  }}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                    variant === v
                      ? 'bg-[#FBBF24] text-[#120524]'
                      : 'text-[#9EA2E2] hover:text-[#FFF6DF] bg-[#241142]/70'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10px] uppercase text-[#9EA2E2]">Tamaño:</span>
              {(['sm', 'md', 'lg'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    setSize(s);
                    handleReplay();
                  }}
                  className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold transition-colors cursor-pointer ${
                    size === s
                      ? 'bg-[#FBBF24] text-[#120524]'
                      : 'text-[#9EA2E2] hover:text-[#FFF6DF] bg-[#241142]/70'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <AnimateIn
            variant={variant}
            size={size}
            triggerKey={`${trigger}-${variant}-${size}`}
            className="w-full max-w-lg text-center space-y-2"
          >
            <div className="w-10 h-10 mx-auto rounded-xl bg-[#FBBF24]/15 border border-[#FBBF24]/30 flex items-center justify-center text-[#FBBF24]">
              <Flame className="w-5 h-5" />
            </div>
            <h4 className="font-bold font-['PosteramaCustom',sans-serif] text-[#FFF6DF]">
              Variante {variant} · tamaño {size}
            </h4>
            <p className="text-xs text-[#9EA2E2]">
              Ejecución #{trigger + 1}. Podés sobrescribir initial, animate o transition desde props.
            </p>
          </AnimateIn>

          <Button
            variant="glow"
            size="sm"
            leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
            onClick={handleReplay}
          >
            Re-ejecutar Animación
          </Button>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="ai-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS y Framer Motion
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Combina <code className="text-[#FBBF24]">className</code> con <code className="text-[#9EA2E2]">tailwind-merge</code> y propaga <code className="text-[#9EA2E2]">...props</code> después de los valores por defecto, por lo que podés ajustar padding, colores o agregar <code className="text-[#FBBF24]">transition.delay</code> para entradas escalonadas.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Espaciado por size</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              <code className="text-[#9EA2E2]">sm</code> aplica <code className="text-[#9EA2E2]">p-4 text-sm</code>, <code className="text-[#9EA2E2]">md</code> aplica <code className="text-[#9EA2E2]">p-6 text-base</code> y <code className="text-[#9EA2E2]">lg</code> aplica <code className="text-[#9EA2E2]">p-8 text-lg</code>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Override de Física</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Pasá <code className="text-[#9EA2E2]">initial</code>, <code className="text-[#9EA2E2]">animate</code> o <code className="text-[#9EA2E2]">whileInView</code> para animar solo al entrar en el viewport.
            </p>
          </div>
        </div>

        <CodeBlock code={codigoTailwind} language="tsx" filename="ListaEscalonada.tsx" />
      </section>

      {/* 6. CUÁNDO USAR + ACCESIBILIDAD */}
      <section id="ai-uso" className="space-y-4 scroll-mt-24">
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
              <li>Dar entrada fluida a paneles, tarjetas de resumen, pasos de un wizard o estados vacíos.</li>
              <li>Re-animar una vista al cambiar de filtro o pestaña pasando el identificador en <code className="text-emerald-300">triggerKey</code>.</li>
              <li>Aparición escalonada de 3 a 6 bloques clave en un dashboard.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Filas masivas de tablas (100+ ítems simultáneos) donde montar decenas de springs degrada la fluidez.</li>
              <li>Elementos con estado interno persistente cuando cambiás <code className="text-rose-300">triggerKey</code> (cambiar la <code className="text-rose-300">key</code> remonta el subárbol interno).</li>
              <li>Contenedores sin estilo visual de tarjeta que solo requieren un <code className="text-rose-300">motion.div</code> plano.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="ai-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Aspecto / Comportamiento</th>
                <th className="p-3">Garantía de Rendimiento y A11y</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Aceleración GPU</td>
                <td className="p-3">Solo anima propiedades compuestas (<code className="text-[#9EA2E2]">opacity</code> y <code className="text-[#9EA2E2]">transform</code>), evitando reflows o saltos de layout (CLS = 0).</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Teclado y Foco</td>
                <td className="p-3">Es un contenedor transparente al foco (<code className="text-[#9EA2E2]">motion.div</code>); los controles interactivos internos conservan su orden normal de <code className="text-[#9EA2E2]">Tab</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Regiones vivas</td>
                <td className="p-3">Cuando muestre mensajes dinámicos al cambiar <code className="text-[#9EA2E2]">triggerKey</code>, podés pasar <code className="text-[#9EA2E2]">aria-live=&quot;polite&quot;</code> directamente como prop.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Envolvé la raíz de tu aplicación con <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> de <code className="text-[#9EA2E2]">framer-motion</code> para desactivar desplazamientos espaciales automáticamente.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="ai-api" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — AnimateIn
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
                  <td className="p-3">Contenido renderizado dentro del contenedor animado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">variant</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;solid&apos; | &apos;glow&apos; | &apos;inset&apos;</td>
                  <td className="p-3 font-mono">&apos;solid&apos;</td>
                  <td className="p-3">Superficie del contenedor: tarjeta estándar (<code className="text-[#9EA2E2]">solid</code>), borde con resplandor dorado (<code className="text-[#9EA2E2]">glow</code>) o relieve hundido (<code className="text-[#9EA2E2]">inset</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">size</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;sm&apos; | &apos;md&apos; | &apos;lg&apos;</td>
                  <td className="p-3 font-mono">&apos;md&apos;</td>
                  <td className="p-3">Padding y escala tipográfica: <code className="text-[#9EA2E2]">p-4 text-sm</code>, <code className="text-[#9EA2E2]">p-6 text-base</code> o <code className="text-[#9EA2E2]">p-8 text-lg</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">triggerKey</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">unknown</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clave reactiva convertida a <code className="text-[#9EA2E2]">key</code> interna; al cambiar vuelve a disparar la animación de entrada.</td>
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
                  <td className="p-3">Props de Framer Motion (<code className="text-[#9EA2E2]">initial</code>, <code className="text-[#9EA2E2]">animate</code>, <code className="text-[#9EA2E2]">exit</code>, <code className="text-[#9EA2E2]">transition</code>, <code className="text-[#9EA2E2]">whileInView</code>) y atributos ARIA/DOM.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="AnimateInTypes.ts" />
        </div>
      </section>
    </div>
  );
}
