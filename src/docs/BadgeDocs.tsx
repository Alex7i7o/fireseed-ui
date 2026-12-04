/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  Keyboard,
  Layers,
  Moon,
  Palette,
  Rocket,
  ShieldAlert,
  Sparkles,
  Sun,
  Tag,
  XCircle
} from 'lucide-react';

const QUICK_NAV = [
  { id: 'bdg-quickstart', label: 'Quick Start' },
  { id: 'bdg-anatomia', label: 'Anatomía' },
  { id: 'bdg-variantes', label: 'Variantes y Tamaños' },
  { id: 'bdg-tailwind', label: 'Tailwind CSS' },
  { id: 'bdg-recetas', label: 'Integración' },
  { id: 'bdg-a11y', label: 'Uso y A11y' },
  { id: 'bdg-api', label: 'API y Tipos' }
] as const;

type EstadoTurno = 'todos' | 'confirmado' | 'pendiente' | 'cancelado';

const TURNOS_EJEMPLO = [
  { id: 'T-01', alumna: 'Camila Rossi', estado: 'confirmado' as const },
  { id: 'T-02', alumna: 'Valentina Gómez', estado: 'pendiente' as const },
  { id: 'T-03', alumna: 'Lucía Fernández', estado: 'cancelado' as const },
  { id: 'T-04', alumna: 'Sofía Martínez', estado: 'confirmado' as const }
];

const codigoInstalacion = `# Incluye peerDependencies requeridas por las micro-animaciones Framer Motion:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya las tiene instaladas:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. Importá los estilos globales una sola vez (main.tsx / App.tsx):
import 'fireseed-ui/style.css';

// 2. Renderizá Badge con su variante por defecto ("solid"):
import { Badge } from 'fireseed-ui';

export function EtiquetaEstado() {
  return <Badge dot>Activo ahora</Badge>;
}`;

const codigoAnatomia = `import { Badge } from 'fireseed-ui';

{/* Contenedor <motion.span> con escala hover 1.04 y punto indicador opcional */}
<Badge
  variant="success" // 'solid' | 'secondary' | 'outline' | 'success' | 'warning' | 'error' | 'glow'
  size="md"         // 'sm' (10px) | 'md' (12px) | 'lg' (14px)
  dot               // Dibuja un indicador circular de 6px (pulsa en success, warning y error)
>
  Sistema Operativo
</Badge>`;

const codigoVariantes = `import { Badge } from 'fireseed-ui';
import { Sparkles } from 'lucide-react';

export function VariantesBadge() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Badge variant="solid">Solid (Default)</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="success" dot>Operativo</Badge>
      <Badge variant="warning" dot>Pendiente</Badge>
      <Badge variant="error" dot>Error</Badge>
      <Badge variant="glow">
        <Sparkles className="w-3 h-3" /> Destacado
      </Badge>
    </div>
  );
}`;

const codigoTailwind = `import { Badge } from 'fireseed-ui';

export function BadgesTailwind() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {/* Tipografía mono en mayúsculas para metadatos */}
      <Badge variant="outline" className="font-mono uppercase tracking-widest border-[#FBBF24]/40 text-[#FBBF24]">
        BETA PRIVADA
      </Badge>

      {/* Forma cuadrada con fondo personalizado */}
      <Badge className="rounded-md bg-sky-500/15 text-sky-300 border-sky-500/30">
        Webhook Sync
      </Badge>

      {/* Contraste reforzado para temas claros y oscuros */}
      <Badge
        variant="secondary"
        className="bg-slate-200 text-slate-900 border-slate-300 dark:bg-[#241142] dark:text-[#FFF6DF] dark:border-[#9EA2E2]/30"
      >
        Adaptable Light / Dark
      </Badge>
    </div>
  );
}`;

const codigoReceta = `import { useState } from 'react';
import { Badge } from 'fireseed-ui';

type Estado = 'todos' | 'confirmado' | 'pendiente' | 'cancelado';

const TURNOS = [
  { id: 'T-01', alumna: 'Camila Rossi', estado: 'confirmado' as const },
  { id: 'T-02', alumna: 'Valentina Gómez', estado: 'pendiente' as const },
  { id: 'T-03', alumna: 'Lucía Fernández', estado: 'cancelado' as const }
];

export function ListaConBadges() {
  const [filtro, setFiltro] = useState<Estado>('todos');
  const visibles = filtro === 'todos' ? TURNOS : TURNOS.filter((t) => t.estado === filtro);

  return (
    <div className="space-y-3 w-full max-w-md">
      <div className="flex flex-wrap gap-2">
        {(['todos', 'confirmado', 'pendiente', 'cancelado'] as const).map((est) => (
          <button key={est} type="button" onClick={() => setFiltro(est)}>
            <Badge variant={filtro === est ? 'glow' : 'secondary'} size="sm">
              {est}
            </Badge>
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {visibles.map((t) => (
          <div key={t.id} className="flex items-center justify-between p-3 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/15 text-xs">
            <span>{t.alumna}</span>
            <Badge
              size="sm"
              dot
              variant={t.estado === 'confirmado' ? 'success' : t.estado === 'pendiente' ? 'warning' : 'error'}
            >
              {t.estado}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
}`;

const codigoTipos = `import type { BadgeProps } from 'fireseed-ui';

// BadgeProps extiende HTMLMotionProps<'span'>
type EstadoVariant = NonNullable<BadgeProps['variant']>;`;

export function BadgeDocs() {
  const [filtro, setFiltro] = useState<EstadoTurno>('todos');
  const turnosFiltrados =
    filtro === 'todos' ? TURNOS_EJEMPLO : TURNOS_EJEMPLO.filter((t) => t.estado === filtro);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA EN ESTA PÁGINA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <Tag className="w-3.5 h-3.5" />
            ÁTOMO • ETIQUETA DE ESTADO
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Badge
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Insignia compacta de alta legibilidad para clasificar estados, categorías y contadores. Incluye 7 variantes semánticas, 3 tallas, punto indicador con pulso en estados en vivo y micro-escala spring en hover.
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

      {/* 2. HERO PLAYGROUND */}
      <ComponentPlayground
        title="Vista Previa Principal — Variante por Defecto"
        description="Pasá el cursor sobre la insignia para ver la micro-escala spring de Framer Motion."
        code={codigoQuickStart}
        filename="EtiquetaEstado.tsx"
        previewClassName="p-10 flex items-center justify-center bg-[#0B0217]"
      >
        <Badge dot>Activo ahora</Badge>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="bdg-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Importá los estilos una vez y colocá <code className="text-[#FBBF24]">Badge</code> junto a títulos, tablas o tarjetas.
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
            Paso 2 — Importá los estilos globales y renderizá la insignia
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="EtiquetaEstado.tsx" />
        </div>
      </section>

      {/* 4. ANATOMÍA */}
      <section id="bdg-anatomia" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía del Componente
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">Badge</code> renderiza un <code className="text-[#9EA2E2]">&lt;motion.span&gt;</code> inline-flex con borde redondeado completo y un punto indicador opcional antes de <code className="text-[#9EA2E2]">children</code>.
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="AnatomiaBadge.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">dot + pulso semántico</code>
            <p className="text-[#FFF6DF]/75">En <code className="text-[#9EA2E2]">success</code>, <code className="text-[#9EA2E2]">warning</code> y <code className="text-[#9EA2E2]">error</code> el punto incluye <code className="text-[#9EA2E2]">animate-pulse</code> automáticamente para señalar actividad en vivo.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">whitespace-nowrap shrink-0</code>
            <p className="text-[#FFF6DF]/75">Evita saltos de línea accidentales al ubicar insignias dentro de tablas o cabeceras flexibles.</p>
          </div>
        </div>
      </section>

      {/* 5. VARIANTES, TAMAÑOS Y MODO OSCURO / CLARO */}
      <section id="bdg-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Variantes, Tamaños y Temas
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Siete variantes pensadas para estados operativos y jerarquías, más tres escalas de tamaño (<code className="text-[#FBBF24]">sm</code>, <code className="text-[#FBBF24]">md</code>, <code className="text-[#FBBF24]">lg</code>).
          </p>
        </div>

        <ComponentPlayground
          title="Variantes Semánticas en Modo Oscuro y Modo Claro"
          code={codigoVariantes}
          filename="VariantesBadge.tsx"
          previewClassName="p-5 sm:p-7 bg-[#0B0217]"
        >
          <div className="w-full space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-3">
                <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#FBBF24]">
                    <Moon className="w-3.5 h-3.5" /> Modo Oscuro
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="solid">Solid</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="success" dot>Operativo</Badge>
                  <Badge variant="warning" dot>Pendiente</Badge>
                  <Badge variant="error" dot>Error</Badge>
                  <Badge variant="glow">
                    <Sparkles className="w-3 h-3" /> Glow
                  </Badge>
                </div>
              </div>

              <div className="rounded-2xl bg-[#FFFFFF] text-slate-900 p-5 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-slate-800">
                    <Sun className="w-3.5 h-3.5" /> Modo Claro
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="solid" className="text-amber-800 bg-amber-100 border-amber-300">Solid</Badge>
                  <Badge variant="secondary" className="bg-slate-100 text-slate-800 border-slate-200">Secondary</Badge>
                  <Badge variant="outline" className="text-slate-700 border-slate-300">Outline</Badge>
                  <Badge variant="success" dot className="text-emerald-700 bg-emerald-50 border-emerald-200">Operativo</Badge>
                  <Badge variant="warning" dot className="text-amber-700 bg-amber-50 border-amber-200">Pendiente</Badge>
                  <Badge variant="error" dot className="text-rose-700 bg-rose-50 border-rose-200">Error</Badge>
                  <Badge variant="glow">
                    <Sparkles className="w-3 h-3" /> Glow
                  </Badge>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 p-4 flex flex-wrap items-center justify-center gap-3">
              <Badge size="sm">Pequeño (sm)</Badge>
              <Badge size="md">Mediano (md)</Badge>
              <Badge size="lg">Grande (lg)</Badge>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. ESTILIZADO CON TAILWIND CSS */}
      <section id="bdg-tailwind" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Estilizado con Tailwind CSS (<code className="text-[#FBBF24]">className</code>)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Sobrescribí radio, tipografía, espaciado o paleta de colores con <code className="text-[#FBBF24]">className</code> sin romper el alineado interno ni el punto <code className="text-[#9EA2E2]">dot</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Recetas con Tailwind CSS"
          code={codigoTailwind}
          filename="BadgesTailwind.tsx"
          previewClassName="p-6 bg-[#0B0217]"
        >
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <Badge variant="outline" className="font-mono uppercase tracking-widest border-[#FBBF24]/40 text-[#FBBF24]">
              BETA PRIVADA
            </Badge>
            <Badge className="rounded-md bg-sky-500/15 text-sky-300 border-sky-500/30">
              Webhook Sync
            </Badge>
            <Badge variant="secondary" className="bg-[#241142] text-[#FFF6DF] border-[#9EA2E2]/30">
              Custom Surface
            </Badge>
          </div>
        </ComponentPlayground>
      </section>

      {/* 7. INTEGRACIÓN REAL */}
      <section id="bdg-recetas" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Integración Real: Filtro y Listado de Estados
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Cuando necesites etiquetas clicables, envolvé <code className="text-[#FBBF24]">Badge</code> dentro de un <code className="text-[#9EA2E2]">&lt;button type=&quot;button&quot;&gt;</code> nativo para mantener foco y accesibilidad por teclado.
          </p>
        </div>

        <ComponentPlayground
          title="Filtro Semántico de Turnos"
          description="Hacé clic en los filtros superiores para alternar las filas visibles."
          code={codigoReceta}
          filename="ListaConBadges.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="space-y-3 w-full max-w-md">
            <div className="flex flex-wrap gap-2">
              {(['todos', 'confirmado', 'pendiente', 'cancelado'] as const).map((est) => (
                <button
                  key={est}
                  type="button"
                  onClick={() => setFiltro(est)}
                  className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24] rounded-full"
                >
                  <Badge variant={filtro === est ? 'glow' : 'secondary'} size="sm" className="capitalize">
                    {est}
                  </Badge>
                </button>
              ))}
            </div>
            <div className="space-y-2">
              {turnosFiltrados.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/15 text-xs"
                >
                  <div>
                    <span className="font-mono text-[#9EA2E2]/70 mr-2">{t.id}</span>
                    <span className="font-medium text-[#FFF6DF]">{t.alumna}</span>
                  </div>
                  <Badge
                    size="sm"
                    dot
                    variant={
                      t.estado === 'confirmado'
                        ? 'success'
                        : t.estado === 'pendiente'
                          ? 'warning'
                          : 'error'
                    }
                    className="capitalize"
                  >
                    {t.estado}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 8. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="bdg-a11y" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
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
                <li>Comunicar estados cortos de 1 a 2 palabras (<code className="text-emerald-300">Activo</code>, <code className="text-emerald-300">Pendiente</code>, <code className="text-emerald-300">Pagado</code>).</li>
                <li>Resaltar categorías o etiquetas en filas de tablas y tarjetas.</li>
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
              <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
                <XCircle className="w-4 h-4" /> No usar para
              </h3>
              <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
                <li>Acciones primarias directas sin un <code className="text-rose-300">&lt;button&gt;</code> envolvente (<code className="text-rose-300">Badge</code> renderiza un <code className="text-rose-300">&lt;span&gt;</code> no enfocable).</li>
                <li>Mensajes largos o alertas detalladas (usá <code className="text-rose-300">Callout</code>).</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-[#FBBF24]" />
            Accesibilidad, Teclado y Movimiento Reducido
          </h3>
          <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
                <tr>
                  <th className="p-3">Aspecto</th>
                  <th className="p-3">Comportamiento Real</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Semántica</td>
                  <td className="p-3">Renderiza un <code className="text-[#9EA2E2]">&lt;span&gt;</code> informativo; no comunica estado solo con color gracias al texto visible.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Teclado</td>
                  <td className="p-3">No recibe foco por defecto; si se usa como filtro o disparador, envolvelo en un <code className="text-[#9EA2E2]">&lt;button&gt;</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                  <td className="p-3">Envolviendo la app en <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> se desactiva el <code className="text-[#9EA2E2]">whileHover</code>; evitá <code className="text-[#9EA2E2]">dot</code> pulsante si el contexto requiere cero animación CSS.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. REFERENCIA COMPLETA DE API Y TIPOS */}
      <section id="bdg-api" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Badge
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
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;solid&apos; | &apos;secondary&apos; | &apos;outline&apos; | &apos;success&apos; | &apos;warning&apos; | &apos;error&apos; | &apos;glow&apos;</td>
                  <td className="p-3 font-mono">&apos;solid&apos;</td>
                  <td className="p-3">Define la paleta semántica de fondo, texto, borde y color del punto.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">size</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;sm&apos; | &apos;md&apos; | &apos;lg&apos;</td>
                  <td className="p-3 font-mono">&apos;md&apos;</td>
                  <td className="p-3">Controla el padding y tamaño de fuente (<code className="text-[#9EA2E2]">10px / 12px / 14px</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">dot</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Muestra un punto indicador de 6 px (con <code className="text-[#9EA2E2]">animate-pulse</code> en <code className="text-[#9EA2E2]">success</code>, <code className="text-[#9EA2E2]">warning</code> y <code className="text-[#9EA2E2]">error</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">children</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Texto, contador o ícono renderizado dentro de la cápsula.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales fusionadas mediante <code className="text-[#9EA2E2]">cn</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">...props</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLMotionProps&lt;&apos;span&apos;&gt;</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Reenvía atributos HTML nativos de <code className="text-[#9EA2E2]">&lt;span&gt;</code> y propiedades de Framer Motion.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="types.ts" />
        </div>
      </section>
    </div>
  );
}
