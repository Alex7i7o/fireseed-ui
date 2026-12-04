/* Developed by FireSeed - Fueling Innovation */
import { Inlinecode } from '../components/InlineCode';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  Code2,
  Keyboard,
  Moon,
  Palette,
  Rocket,
  ShieldAlert,
  Sun,
  Wind,
  XCircle
} from 'lucide-react';

const codigoInstalacion = `# Incluye peerDependencies requeridas por la micro-animación Framer Motion:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Resaltá comandos, variables o archivos dentro de párrafos usando Inlinecode:
import { Inlinecode } from 'fireseed-ui';

export function InstruccionRapida() {
  return (
    <p className="text-sm text-[#FFF6DF]/85 leading-relaxed">
      Abrí <Inlinecode>src/App.tsx</Inlinecode> y agregá el import de estilos antes de ejecutar{' '}
      <Inlinecode variant="terminal">npm run dev</Inlinecode>.
    </p>
  );
}`;

const codigoVariantes = `import { Inlinecode } from 'fireseed-ui';

export function VariantesInlinecode() {
  return (
    <div className="space-y-3 text-sm leading-relaxed">
      {/* 1. solid (default): fondo sutil con texto en acento FireSeed */}
      <p>
        Configurá la variable <Inlinecode variant="solid">VITE_API_URL</Inlinecode> en tu archivo{' '}
        <Inlinecode variant="solid">.env.local</Inlinecode>.
      </p>

      {/* 2. terminal: estética consola clásica en verde esmeralda */}
      <p>
        Ejecutá <Inlinecode variant="terminal">npm install fireseed-ui</Inlinecode> y verificá el
        compilado con <Inlinecode variant="terminal">npx tsc --noEmit</Inlinecode>.
      </p>
    </div>
  );
}`;

const codigoTailwind = `import { Inlinecode } from 'fireseed-ui';

export function InlinecodeConTailwind() {
  return (
    <div className="space-y-3 text-sm leading-relaxed">
      {/* Tamaño, borde y padding ajustados con Tailwind */}
      <p>
        Endpoint activo:{' '}
        <Inlinecode className="text-sm px-2.5 py-1 rounded-lg border border-[#FBBF24]/30 bg-[#1A0B2E]">
          POST /api/v1/reservas
        </Inlinecode>
      </p>

      {/* Paleta semántica personalizada */}
      <p>
        Estado de error:{' '}
        <Inlinecode className="text-xs px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-300 border border-rose-500/30">
          ERR_SESSION_EXPIRED
        </Inlinecode>
      </p>
    </div>
  );
}`;

const codigoTipos = `import type { ComponentProps } from 'react';
import { Inlinecode } from 'fireseed-ui';

// Inferencia directa de las props públicas del componente:
type InlinecodeProps = ComponentProps<typeof Inlinecode>;
type InlinecodeVariant = NonNullable<InlinecodeProps['variant']>; // 'solid' | 'terminal'
type InlinecodeSize = NonNullable<InlinecodeProps['size']>;       // 'sm' | 'md' | 'lg'`;

const QUICK_NAV_ITEMS = [
  { id: 'ic-quickstart', label: 'Quick Start' },
  { id: 'ic-variantes', label: 'Variantes y Temas' },
  { id: 'ic-tailwind', label: 'Tailwind CSS' },
  { id: 'ic-a11y', label: 'Uso y Accesibilidad' },
  { id: 'ic-api', label: 'API y Tipos' }
] as const;

export function InlineCodeDocs() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA "EN ESTA PÁGINA" */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <Code2 className="w-3.5 h-3.5" />
            ÁTOMO • CÓDIGO EN LÍNEA
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          InlineCode
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Etiqueta monoespaciada <code className="text-[#FBBF24]">&lt;motion.code&gt;</code> para resaltar comandos, rutas de archivos, variables de entorno o identificadores de API directamente dentro de párrafos sin romper el interlineado. Exportada como <code className="text-[#9EA2E2]">Inlinecode</code>.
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
        title="Vista Previa Principal — Código en Línea"
        description="Variante solid por defecto combinada con terminal dentro de un párrafo real."
        code={codigoQuickStart}
        filename="InstruccionRapida.tsx"
        previewClassName="p-8 sm:p-12 bg-[#0B0217]"
      >
        <p className="text-sm sm:text-base text-[#FFF6DF]/85 leading-relaxed max-w-xl text-center">
          Abrí <Inlinecode>src/App.tsx</Inlinecode> y agregá el import de estilos antes de ejecutar{' '}
          <Inlinecode variant="terminal">npm run dev</Inlinecode>.
        </p>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="ic-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Importá exactamente <code className="text-[#FBBF24]">Inlinecode</code> desde <code className="text-[#9EA2E2]">fireseed-ui</code> para que TypeScript y el bundler resuelvan el símbolo sin errores.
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
            Paso 2 — Importá los estilos globales y usá Inlinecode en tu texto
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="InstruccionRapida.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES Y MODO CLARO/OSCURO */}
      <section id="ic-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Variantes (solid y terminal) y Contraste Claro/Oscuro
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Usá <code className="text-[#FBBF24]">variant=&quot;solid&quot;</code> para identificadores o rutas y <code className="text-[#FBBF24]">variant=&quot;terminal&quot;</code> para comandos de consola CLI.
          </p>
        </div>

        <ComponentPlayground
          title="Comparativa de Variantes en Superficies"
          description="Abrí la pestaña Código para copiar el ejemplo."
          code={codigoVariantes}
          filename="VariantesInlinecode.tsx"
          previewClassName="p-5 sm:p-7 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-3.5 text-sm text-[#FFF6DF]/85 leading-relaxed">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#FBBF24]">
                <Moon className="w-3.5 h-3.5" /> Modo Oscuro
              </span>
              <p>
                Configurá <Inlinecode variant="solid">VITE_API_URL</Inlinecode> en{' '}
                <Inlinecode variant="solid">.env.local</Inlinecode>.
              </p>
              <p>
                Ejecutá <Inlinecode variant="terminal">npm install fireseed-ui</Inlinecode> y validá con{' '}
                <Inlinecode variant="terminal">npx tsc --noEmit</Inlinecode>.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] p-5 border border-slate-200 space-y-3.5 text-sm text-slate-800 leading-relaxed">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
                <Sun className="w-3.5 h-3.5" /> Modo Claro
              </span>
              <p>
                Configurá{' '}
                <Inlinecode
                  variant="solid"
                  className="bg-slate-100 text-amber-800 border border-slate-200"
                >
                  VITE_API_URL
                </Inlinecode>{' '}
                en{' '}
                <Inlinecode
                  variant="solid"
                  className="bg-slate-100 text-amber-800 border border-slate-200"
                >
                  .env.local
                </Inlinecode>
                .
              </p>
              <p>
                Ejecutá <Inlinecode variant="terminal">npm install fireseed-ui</Inlinecode> en tu
                terminal local.
              </p>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="ic-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Con <code className="text-[#9EA2E2]">className</code> (fusionado vía <code className="text-[#9EA2E2]">tailwind-merge</code>) podés ajustar escala tipográfica (<code className="text-[#9EA2E2]">text-xs</code> / <code className="text-[#9EA2E2]">text-sm</code>), padding, bordes y colores semánticos sin CSS extra.
          </p>
        </div>

        <ComponentPlayground
          title="Recetas con className"
          description="Personalización de rutas HTTP y códigos de error con Tailwind."
          code={codigoTailwind}
          filename="InlinecodeConTailwind.tsx"
          previewClassName="flex-col items-start gap-3 p-6 sm:p-8 bg-[#0B0217]"
        >
          <p className="text-sm text-[#FFF6DF]/85 leading-relaxed">
            Endpoint activo:{' '}
            <Inlinecode className="text-sm px-2.5 py-1 rounded-lg border border-[#FBBF24]/30 bg-[#1A0B2E]">
              POST /api/v1/reservas
            </Inlinecode>
          </p>
          <p className="text-sm text-[#FFF6DF]/85 leading-relaxed">
            Estado de error:{' '}
            <Inlinecode className="text-xs px-2 py-0.5 rounded-md bg-rose-500/15 text-rose-300 border border-rose-500/30">
              ERR_SESSION_EXPIRED
            </Inlinecode>
          </p>
        </ComponentPlayground>
      </section>

      {/* 6. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="ic-a11y" className="space-y-6 scroll-mt-24">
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
              <li>Comandos breves de CLI, nombres de props, variables de entorno o rutas de archivos dentro de prosa.</li>
              <li>Mensajes de ayuda técnica o logs cortos donde la fuente monoespaciada mejora la lectura.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Fragmentos multilínea o snippets que el usuario necesite copiar con botón (usá <code className="text-rose-300">CodeBlock</code>).</li>
              <li>Etiquetas de estado de negocio como &quot;Confirmado&quot; o &quot;VIP&quot; (usá <code className="text-rose-300">Badge</code>).</li>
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
                  <td className="p-3 font-mono text-[#FBBF24]">Semántica HTML</td>
                  <td className="p-3">Renderiza una etiqueta semántica <code className="text-[#9EA2E2]">&lt;code&gt;</code>, reconocida automáticamente por lectores de pantalla como texto técnico.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Foco e interactividad</td>
                  <td className="p-3">No es enfocable por teclado por defecto; si querés que copie al hacer clic, envolvelo en un <code className="text-[#9EA2E2]">&lt;button type=&quot;button&quot;&gt;</code> con <code className="text-[#9EA2E2]">aria-label</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                  <td className="p-3">Aplica un micro-resorte (<code className="text-[#9EA2E2]">whileHover: scale 1.02</code>, <code className="text-[#9EA2E2]">whileTap: 0.98</code>) con Framer Motion que se desactiva bajo <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="ic-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Inlinecode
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
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;solid&apos; | &apos;terminal&apos;</td>
                  <td className="p-3 font-mono">&apos;solid&apos;</td>
                  <td className="p-3">Estilo visual: fondo sutil con texto acento (<code className="text-[#9EA2E2]">solid</code>) o consola verde esmeralda (<code className="text-[#9EA2E2]">terminal</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">size</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;sm&apos; | &apos;md&apos; | &apos;lg&apos;</td>
                  <td className="p-3 font-mono">&apos;md&apos;</td>
                  <td className="p-3">Prop reservada de escala (para control preciso de tamaño tipográfico combiná con clases Tailwind como <code className="text-[#9EA2E2]">text-xs</code> / <code className="text-[#9EA2E2]">text-sm</code> en <code className="text-[#9EA2E2]">className</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">children</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Fragmento de código, variable o comando a renderizar dentro de <code className="text-[#9EA2E2]">&lt;code&gt;</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales fusionadas mediante <code className="text-[#9EA2E2]">cn()</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">...props</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLMotionProps</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Atributos HTML y props de Framer Motion reenviados a <code className="text-[#9EA2E2]">&lt;motion.code&gt;</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="InlinecodeTypes.ts" />
        </div>
      </section>
    </div>
  );
}
