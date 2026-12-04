/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Skeleton } from '../components/Skeleton';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  Keyboard,
  Layers,
  Loader,
  Moon,
  RefreshCw,
  Rocket,
  ShieldAlert,
  SlidersHorizontal,
  Sun,
  User,
  Wind,
  XCircle
} from 'lucide-react';

// ==============================================================================
// SNIPPETS COPIABLES DE INTEGRACIÓN (100% COMPATIBLES CON fireseed-ui)
// ==============================================================================

const codigoInstalacion = `# Incluye peerDependencies estándar del paquete fireseed-ui:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Reservá la silueta exacta de tu contenido mientras cargan los datos:
import { Skeleton, Card } from 'fireseed-ui';

export function TarjetaCargando() {
  return (
    <Card className="p-6 space-y-4 w-full max-w-sm">
      <div className="flex items-center gap-4">
        <Skeleton variant="circular" width={48} height={48} />
        <div className="space-y-2 flex-1">
          <Skeleton variant="text" width="65%" />
          <Skeleton variant="text" width="40%" />
        </div>
      </div>
      {/* Variante por defecto: variant="rounded" */}
      <Skeleton height={88} />
    </Card>
  );
}`;

const codigoVariantes = `import { Skeleton } from 'fireseed-ui';

export function VariantesSkeleton() {
  return (
    <div className="space-y-4">
      {/* variant="rounded" (default): botones, badges o bloques */}
      <Skeleton height={44} width="100%" />

      {/* variant="text": líneas de texto (h-4 w-full rounded) */}
      <div className="space-y-2">
        <Skeleton variant="text" width="80%" />
        <Skeleton variant="text" width="55%" />
      </div>

      {/* variant="circular": avatares o íconos redondos */}
      <Skeleton variant="circular" width={52} height={52} />

      {/* variant="card": contenedores amplios (h-48 w-full rounded-2xl) */}
      <Skeleton variant="card" height={96} />
    </div>
  );
}`;

const codigoTailwind = `import { Skeleton } from 'fireseed-ui';

export function SkeletonTailwind() {
  return (
    <div className="space-y-4">
      {/* Sobre fondo oscuro con tinte violeta/dorado */}
      <Skeleton
        height={40}
        className="bg-[#9EA2E2]/20 border border-[#FBBF24]/20 rounded-full"
      />

      {/* Sobre fondo claro sobreescribiendo bg-white/10 */}
      <div className="p-4 rounded-xl bg-[#FFF6DF] space-y-2">
        <Skeleton variant="text" width="60%" className="bg-[#120524]/15" />
        <Skeleton height={48} className="bg-[#120524]/10 rounded-xl" />
      </div>
    </div>
  );
}`;

const codigoIntegracion = `import { useState } from 'react';
import { Skeleton, Card, Button, Badge } from 'fireseed-ui';
import { RefreshCw, User } from 'lucide-react';

export function PerfilConCarga() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="space-y-4 w-full max-w-md">
      <Button
        variant="outline"
        size="sm"
        leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
        onClick={() => setLoading((prev) => !prev)}
      >
        {loading ? 'Mostrar contenido cargado' : 'Simular estado cargando'}
      </Button>

      <Card className="p-5 space-y-4" aria-busy={loading}>
        {loading ? (
          <>
            <div className="flex items-center gap-3.5">
              <Skeleton variant="circular" width={48} height={48} aria-hidden="true" />
              <div className="space-y-2 flex-1">
                <Skeleton variant="text" width="55%" aria-hidden="true" />
                <Skeleton variant="text" width="38%" aria-hidden="true" />
              </div>
            </div>
            <Skeleton height={56} aria-hidden="true" />
          </>
        ) : (
          <>
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#FBBF24]/20 border border-[#FBBF24]/40 flex items-center justify-center text-[#FBBF24]">
                <User className="w-5 h-5" />
              </div>
              <div className="space-y-1 flex-1">
                <p className="font-bold text-sm text-[#FFF6DF]">Valentina Gómez</p>
                <p className="text-xs text-[#9EA2E2]">Membresía Reformer Full · 8 clases/mes</p>
              </div>
              <Badge variant="success" size="sm">Activa</Badge>
            </div>
            <div className="h-14 px-4 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/20 flex items-center justify-between text-xs">
              <span className="text-[#9EA2E2]">Próximo turno</span>
              <span className="font-mono font-semibold text-[#FBBF24]">Jueves 18:00 hs</span>
            </div>
          </>
        )}
      </Card>
    </div>
  );
}`;

const codigoTipos = `import type { SkeletonProps } from 'fireseed-ui';

// SkeletonProps extiende React.HTMLAttributes<HTMLDivElement>:
export type SkeletonVariant = NonNullable<SkeletonProps['variant']>; // 'text' | 'circular' | 'rounded' | 'card'`;

const QUICK_NAV_ITEMS = [
  { id: 'sk-quickstart', label: 'Quick Start' },
  { id: 'sk-variantes', label: 'Variantes y Temas' },
  { id: 'sk-tailwind', label: 'Tailwind CSS' },
  { id: 'sk-integracion', label: 'Carga Real (0 CLS)' },
  { id: 'sk-uso', label: 'Cuándo Usar' },
  { id: 'sk-a11y', label: 'Accesibilidad' },
  { id: 'sk-api', label: 'API y Tipos' }
] as const;

export function SkeletonDocs() {
  const [loading, setLoading] = useState(true);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA EN ESTA PÁGINA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <Loader className="w-3.5 h-3.5" />
            ÁTOMO • PLACEHOLDER DE CARGA
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Skeleton
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Marcador de posición animado (<code className="text-[#FBBF24]">pulse</code> + barrido <code className="text-[#9EA2E2]">shimmer</code>) que dibuja la geometría exacta del contenido antes de hidratar datos, evitando saltos de diseño (CLS).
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
        title="Vista Previa Principal"
        description="Composición típica de tarjeta usando circular, text y la variante por defecto rounded."
        code={codigoQuickStart}
        filename="TarjetaCargando.tsx"
        previewClassName="p-8 sm:p-10 bg-[#0B0217]"
      >
        <Card className="p-6 space-y-4 w-full max-w-sm">
          <div className="flex items-center gap-4">
            <Skeleton variant="circular" width={48} height={48} />
            <div className="space-y-2 flex-1">
              <Skeleton variant="text" width="65%" />
              <Skeleton variant="text" width="40%" />
            </div>
          </div>
          <Skeleton height={88} />
        </Card>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN & QUICK START */}
      <section id="sk-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Acepta <code className="text-[#FBBF24]">variant</code>, dimensiones inline (<code className="text-[#9EA2E2]">width</code> / <code className="text-[#9EA2E2]">height</code>) y cualquier atributo estándar de <code className="text-[#9EA2E2]">&lt;div&gt;</code>.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 1 — Instalá fireseed-ui y peerDependencies
          </p>
          <CodeBlock code={codigoInstalacion} language="bash" filename="Terminal" />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 2 — Importá los estilos y armá tu esqueleto
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="TarjetaCargando.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES Y SUPERFICIES */}
      <section id="sk-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Variantes Geométricas (Oscuro / Claro)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Cuatro formas listas para usar (<code className="text-[#FBBF24]">rounded</code>, <code className="text-[#9EA2E2]">text</code>, <code className="text-[#9EA2E2]">circular</code>, <code className="text-[#9EA2E2]">card</code>). Sobre superficies claras, pasá un fondo contrastante vía <code className="text-[#9EA2E2]">className</code> (ej. <code className="text-[#9EA2E2]">bg-[#120524]/15</code>).
          </p>
        </div>

        <ComponentPlayground
          title="Las 4 variantes sobre Modo Oscuro y Modo Claro"
          description="Comparativa de contraste nativo en oscuro y personalizado en superficie clara."
          code={codigoVariantes}
          filename="VariantesSkeleton.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-4">
              <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#FBBF24]">
                  <Moon className="w-3.5 h-3.5" /> Modo Oscuro
                </span>
                <span className="text-[10px] font-mono text-[#9EA2E2]/70">bg-white/10</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Skeleton variant="circular" width={44} height={44} />
                  <div className="flex-1 space-y-2">
                    <Skeleton variant="text" width="75%" />
                    <Skeleton variant="text" width="45%" />
                  </div>
                </div>
                <Skeleton height={36} width="100%" />
                <Skeleton variant="card" height={72} />
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFF6DF] p-5 border border-[#120524]/15 space-y-4">
              <div className="flex items-center justify-between border-b border-[#120524]/10 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#120524]">
                  <Sun className="w-3.5 h-3.5" /> Modo Claro
                </span>
                <span className="text-[10px] font-mono text-[#120524]/60">bg-[#120524]/15</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Skeleton variant="circular" width={44} height={44} className="bg-[#120524]/15" />
                  <div className="flex-1 space-y-2">
                    <Skeleton variant="text" width="75%" className="bg-[#120524]/15" />
                    <Skeleton variant="text" width="45%" className="bg-[#120524]/10" />
                  </div>
                </div>
                <Skeleton height={36} width="100%" className="bg-[#120524]/15" />
                <Skeleton variant="card" height={72} className="bg-[#120524]/10" />
              </div>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="sk-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Con <code className="text-[#9EA2E2]">tailwind-merge</code> podés redefinir colores (<code className="text-[#9EA2E2]">bg-*</code>), radios (<code className="text-[#9EA2E2]">rounded-full</code>), tamaños responsivos (<code className="text-[#9EA2E2]">w-full sm:w-48</code>) o incluso desactivar la pulsación con <code className="text-[#9EA2E2]">animate-none</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Sobreescritura de color y forma"
          description="Ejemplo de píldora con tinte violeta/dorado y bloques adaptados a fondo claro."
          code={codigoTailwind}
          filename="SkeletonTailwind.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full max-w-md space-y-4">
            <Skeleton
              height={40}
              className="bg-[#9EA2E2]/20 border border-[#FBBF24]/20 rounded-full"
            />
            <div className="p-4 rounded-xl bg-[#FFF6DF] space-y-2">
              <Skeleton variant="text" width="60%" className="bg-[#120524]/15" />
              <Skeleton height={48} className="bg-[#120524]/10 rounded-xl" />
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. INTEGRACIÓN REAL */}
      <section id="sk-integracion" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-[#FBBF24]" />
            Integración Real: Hidratación sin Salto de Layout
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Alterná el estado <code className="text-[#FBBF24]">loading</code> para comprobar cómo las alturas coinciden 1:1 entre el <code className="text-[#9EA2E2]">Skeleton</code> y la tarjeta hidratada (0 CLS).
          </p>
        </div>

        <ComponentPlayground
          title="Simulador de Carga de Perfil"
          description="Incluye aria-busy en el contenedor y aria-hidden en los placeholders decorativos."
          code={codigoIntegracion}
          filename="PerfilConCarga.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="space-y-4 w-full max-w-md">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
              onClick={() => setLoading((prev) => !prev)}
            >
              {loading ? 'Mostrar contenido cargado' : 'Simular estado cargando'}
            </Button>

            <Card className="p-5 space-y-4" aria-busy={loading}>
              {loading ? (
                <>
                  <div className="flex items-center gap-3.5">
                    <Skeleton variant="circular" width={48} height={48} aria-hidden="true" />
                    <div className="space-y-2 flex-1">
                      <Skeleton variant="text" width="55%" aria-hidden="true" />
                      <Skeleton variant="text" width="38%" aria-hidden="true" />
                    </div>
                  </div>
                  <Skeleton height={56} aria-hidden="true" />
                </>
              ) : (
                <>
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-full bg-[#FBBF24]/20 border border-[#FBBF24]/40 flex items-center justify-center text-[#FBBF24] shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                    <div className="space-y-0.5 flex-1 min-w-0">
                      <p className="font-bold text-sm text-[#FFF6DF] truncate">Valentina Gómez</p>
                      <p className="text-xs text-[#9EA2E2] truncate">Membresía Reformer Full · 8 clases/mes</p>
                    </div>
                    <Badge variant="success" size="sm">Activa</Badge>
                  </div>
                  <div className="h-14 px-4 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/20 flex items-center justify-between text-xs">
                    <span className="text-[#9EA2E2]">Próximo turno</span>
                    <span className="font-mono font-semibold text-[#FBBF24]">Jueves 18:00 hs</span>
                  </div>
                </>
              )}
            </Card>
          </div>
        </ComponentPlayground>
      </section>

      {/* 7. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="sk-uso" className="space-y-4 scroll-mt-24">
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
              <li>Carga inicial de tarjetas, perfiles, KPIs y filas de tabla con estructura conocida.</li>
              <li>Prevenir saltos visuales (Cumulative Layout Shift) igualando exactamente las dimensiones finales.</li>
              <li>Operaciones de lectura que tardan más de 250–300 ms.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Acciones iniciadas por un botón de envío (usá <code className="text-rose-300">Button isLoading</code> o <code className="text-rose-300">FeedbackButton</code>).</li>
              <li>Procesos con progreso medible en porcentaje (mostrá una barra de progreso real).</li>
              <li>Reemplazar un estado sin resultados una vez terminada la petición (usá <code className="text-rose-300">EmptyState</code>).</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="sk-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Aspecto / Atributo</th>
                <th className="p-3">Recomendación y Comportamiento</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">aria-busy / aria-hidden</td>
                <td className="p-3">Al extender <code className="text-[#9EA2E2]">HTMLAttributes&lt;HTMLDivElement&gt;</code>, pasá <code className="text-[#9EA2E2]">aria-hidden=&quot;true&quot;</code> en cada <code className="text-[#9EA2E2]">Skeleton</code> y <code className="text-[#9EA2E2]">aria-busy=&quot;true&quot;</code> + texto <code className="text-[#9EA2E2]">sr-only</code> en el contenedor padre.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Foco de Teclado</td>
                <td className="p-3">Elemento decorativo no enfocable; no interrumpe el orden de tabulación del usuario.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Combina <code className="text-[#9EA2E2]">animate-pulse</code> y barrido shimmer; podés sumar <code className="text-[#9EA2E2]">motion-reduce:animate-none</code> vía <code className="text-[#9EA2E2]">className</code> para usuarios que prefieren movimiento reducido.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 8. REFERENCIA COMPLETA DE API + TIPOS EXPORTADOS */}
      <section id="sk-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Skeleton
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
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;text&apos; | &apos;circular&apos; | &apos;rounded&apos; | &apos;card&apos;</td>
                  <td className="p-3 font-mono">&apos;rounded&apos;</td>
                  <td className="p-3">Forma geométrica base: bloque redondeado, línea de texto (<code className="text-[#9EA2E2]">h-4</code>), círculo (<code className="text-[#9EA2E2]">aspect-square</code>) o tarjeta (<code className="text-[#9EA2E2]">h-48</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">width</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string | number</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Ancho aplicado a <code className="text-[#9EA2E2]">style.width</code> (píxeles como número o unidad CSS como <code className="text-[#9EA2E2]">&quot;60%&quot;</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">height</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string | number</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Alto aplicado a <code className="text-[#9EA2E2]">style.height</code> (ej. <code className="text-[#9EA2E2]">48</code> o <code className="text-[#9EA2E2]">&quot;6rem&quot;</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind fusionadas con <code className="text-[#9EA2E2]">tailwind-merge</code> (color de fondo, radio, borde).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">style</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.CSSProperties</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Estilos inline heredados de <code className="text-[#9EA2E2]">HTMLDivElement</code>; <code className="text-[#9EA2E2]">width</code> y <code className="text-[#9EA2E2]">height</code> tienen prioridad si se definen.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">...props</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLAttributes&lt;HTMLDivElement&gt;</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Cualquier atributo nativo de <code className="text-[#9EA2E2]">&lt;div&gt;</code> como <code className="text-[#9EA2E2]">aria-hidden</code>, <code className="text-[#9EA2E2]">role</code> o <code className="text-[#9EA2E2]">data-testid</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="SkeletonTypes.ts" />
        </div>
      </section>
    </div>
  );
}
