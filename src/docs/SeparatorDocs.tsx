/* Developed by FireSeed - Fueling Innovation */
import { Separator } from '../components/Separator';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  XCircle,
  Keyboard,
  Layers,
  Palette,
  Rocket,
  ShieldAlert,
  Split
} from 'lucide-react';

const QUICK_NAV = [
  { id: 'sep-quickstart', label: 'Quick Start' },
  { id: 'sep-variantes', label: 'Variantes & Recetas' },
  { id: 'sep-tailwind', label: 'Tailwind CSS' },
  { id: 'sep-uso', label: 'Cuándo Usar' },
  { id: 'sep-a11y', label: 'Accesibilidad' },
  { id: 'sep-api', label: 'API & Tipos' }
] as const;

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const codigoInstalacion = `# Incluye peerDependencies requeridas por fireseed-ui:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Usá Separator para dividir bloques con degradado translúcido:
import { Separator } from 'fireseed-ui';

export function TarjetaAcceso() {
  return (
    <div className="w-full max-w-sm p-5 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 space-y-2 text-center">
      <p className="text-sm font-semibold text-[#FFF6DF]">Acceso con Credenciales</p>
      <Separator />
      <p className="text-xs text-[#9EA2E2]">Tu sesión se mantiene cifrada de extremo a extremo.</p>
    </div>
  );
}`;

const codigoVariantes = `import { Separator } from 'fireseed-ui';

export function VariantesSeparador() {
  return (
    <div className="w-full space-y-5">
      {/* 1. Horizontal con gradiente (por defecto) */}
      <Separator />

      {/* 2. Horizontal sólido sin degradado */}
      <Separator gradient={false} />

      {/* 3. Con etiqueta central (texto o JSX) */}
      <Separator label="O continuar con" />

      {/* 4. Vertical dentro de una barra flex */}
      <div className="flex items-center justify-center gap-4 h-10 px-4 rounded-xl bg-[#120524] border border-[#9EA2E2]/15 text-xs">
        <span className="text-[#FBBF24] font-semibold">Google SSO</span>
        <Separator orientation="vertical" />
        <span className="text-[#9EA2E2]">Apple ID</span>
        <Separator orientation="vertical" gradient={false} />
        <span className="text-[#FFF6DF]">Email</span>
      </div>
    </div>
  );
}`;

const codigoTailwind = `import { Separator } from 'fireseed-ui';

{/* Espaciado vertical personalizado con my-* */}
<Separator className="my-8" />

{/* Línea dorada sólida anulando el gradiente por defecto */}
<Separator gradient={false} className="bg-[#FBBF24]/30 h-[2px] rounded-full" />

{/* Separador vertical con altura explícita dentro de un header */}
<div className="flex items-center gap-3">
  <span>Inicio</span>
  <Separator orientation="vertical" className="h-5 self-center bg-[#9EA2E2]/30" gradient={false} />
  <span>Facturación</span>
</div>`;

const codigoTipos = `import { Separator, type SeparatorProps } from 'fireseed-ui';

export function DivisorSeccion(props: SeparatorProps) {
  return <Separator className="my-6" {...props} />;
}`;

export function SeparatorDocs() {
  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA COMPACTA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <Split className="w-3.5 h-3.5" />
            ÁTOMO • DELIMITADOR ESTRUCTURAL
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Separator
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Divisor semántico con <code className="text-[#FBBF24]">role=&quot;separator&quot;</code>, degradado translúcido en los extremos para evitar cortes visuales duros, soporte para etiquetas centrales y orientación horizontal o vertical.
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
        title="Vista previa — Variante por defecto"
        description="Divisor horizontal de 1px con desvanecimiento suave hacia ambos bordes (orientation='horizontal', gradient=true)."
        code={codigoQuickStart}
        filename="TarjetaAcceso.tsx"
        previewClassName="p-8 sm:p-10 bg-[#0B0217]"
      >
        <div className="w-full max-w-sm p-5 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 space-y-2 text-center shadow-xl">
          <p className="text-sm font-semibold text-[#FFF6DF]">Acceso con Credenciales</p>
          <Separator />
          <p className="text-xs text-[#9EA2E2]">Tu sesión se mantiene cifrada de extremo a extremo.</p>
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="sep-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Instalá <code className="text-[#FBBF24]">fireseed-ui</code>, importá la hoja de estilos global una vez y colocá <code className="text-[#FBBF24]">&lt;Separator /&gt;</code> entre secciones.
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
            Paso 2 — Importá estilos globales y usá el componente
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="TarjetaAcceso.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES, ORIENTACIONES Y RECETA REAL */}
      <section id="sep-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Variantes, Orientaciones y Receta de Login
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Combiná líneas con gradiente, líneas sólidas (<code className="text-[#FBBF24]">gradient=&#123;false&#125;</code>), etiquetas intercaladas (<code className="text-[#FBBF24]">label</code>) y divisores verticales en barras flexibles.
          </p>
        </div>

        <ComponentPlayground
          title="Horizontal, Sólido, Etiqueta Central y Vertical"
          description="Abrí la pestaña Código para copiar el bloque completo."
          code={codigoVariantes}
          filename="VariantesSeparador.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full max-w-md space-y-5 text-center">
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#9EA2E2]/70">
                gradient=&#123;true&#125; (default)
              </span>
              <Separator />
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#9EA2E2]/70">
                gradient=&#123;false&#125; (línea sólida)
              </span>
              <Separator gradient={false} />
            </div>

            <Separator label="O continuar con" />

            <div className="flex items-center justify-center gap-4 h-10 px-4 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/20 text-xs">
              <span className="text-[#FBBF24] font-semibold">Google SSO</span>
              <Separator orientation="vertical" />
              <span className="text-[#9EA2E2]">Apple ID</span>
              <Separator orientation="vertical" gradient={false} />
              <span className="text-[#FFF6DF]">Email</span>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="sep-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS (className)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Todas las clases pasadas por <code className="text-[#FBBF24]">className</code> se combinan con <code className="text-[#9EA2E2]">tailwind-merge</code> sobre el contenedor principal para ajustar márgenes, grosor o color sin conflictos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Espaciado (my-* / mx-*)</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              En modo horizontal trae <code className="text-[#9EA2E2]">my-4</code> por defecto. Podés sobrescribirlo con <code className="text-[#9EA2E2]">my-0</code>, <code className="text-[#9EA2E2]">my-8</code> o márgenes responsivos.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Modo Vertical en Flex</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Usa <code className="text-[#9EA2E2]">self-stretch min-h-[1em]</code>. Asegurate de que el padre tenga <code className="text-[#9EA2E2]">flex</code> o pasá una altura fija como <code className="text-[#9EA2E2]">h-5</code>.
            </p>
          </div>
        </div>

        <CodeBlock code={codigoTailwind} language="tsx" filename="SeparatorTailwind.tsx" />
      </section>

      {/* 6. CUÁNDO USAR + ACCESIBILIDAD */}
      <section id="sep-uso" className="space-y-4 scroll-mt-24">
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
              <li>Separar grupos lógicos dentro de formularios, modales o menús de acciones.</li>
              <li>Intercalar divisores con etiqueta como <code className="text-emerald-300">&quot;O continuar con&quot;</code> en pantallas de login.</li>
              <li>Delimitar métricas o enlaces breves en toolbars horizontales usando <code className="text-emerald-300">orientation=&quot;vertical&quot;</code>.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Añadir aire entre tarjetas que ya tienen borde propio (preferí <code className="text-rose-300">gap-*</code> o <code className="text-rose-300">space-y-*</code>).</li>
              <li>Colocar etiquetas largas con <code className="text-rose-300">orientation=&quot;vertical&quot;</code> (<code className="text-rose-300">label</code> solo aplica a orientación horizontal).</li>
              <li>Reemplazar encabezados semánticos (<code className="text-rose-300">&lt;h2&gt;</code>, <code className="text-rose-300">&lt;h3&gt;</code>) de secciones principales.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="sep-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Aspecto / Comportamiento</th>
                <th className="p-3">Implementación Automática</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Rol ARIA</td>
                <td className="p-3">Aplica <code className="text-[#9EA2E2]">role=&quot;separator&quot;</code> y <code className="text-[#9EA2E2]">aria-orientation=&quot;horizontal | vertical&quot;</code> automáticamente.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Navegación por teclado</td>
                <td className="p-3">No es enfocable por <code className="text-[#9EA2E2]">Tab</code>, evitando paradas innecesarias al recorrer formularios o barras de herramientas.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Decorativo puro</td>
                <td className="p-3">Si el divisor es estrictamente estético sin valor semántico, podés añadir <code className="text-[#9EA2E2]">aria-hidden=&quot;true&quot;</code> vía props nativas.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Renderizado 100% estático en CSS puro, sin animaciones ni consumo de CPU en reposo.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="sep-api" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Separator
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
                  <td className="p-3 font-mono text-[#FBBF24]">orientation</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;horizontal&apos; | &apos;vertical&apos;</td>
                  <td className="p-3 font-mono">&apos;horizontal&apos;</td>
                  <td className="p-3">Dirección del divisor y valor de <code className="text-[#9EA2E2]">aria-orientation</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Contenido centrado intercalado entre dos segmentos de línea (solo en orientación horizontal).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">gradient</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Activa el degradado translúcido hacia los extremos; en <code className="text-[#9EA2E2]">false</code> muestra una línea sólida <code className="text-[#9EA2E2]">bg-white/10</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales fusionadas sobre el contenedor raíz.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">...props</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLAttributes&lt;HTMLDivElement&gt;</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Propiedades nativas de <code className="text-[#9EA2E2]">&lt;div&gt;</code> como <code className="text-[#9EA2E2]">id</code>, <code className="text-[#9EA2E2]">style</code>, <code className="text-[#9EA2E2]">aria-hidden</code> o <code className="text-[#9EA2E2]">data-*</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="SeparatorTypes.ts" />
        </div>
      </section>
    </div>
  );
}
