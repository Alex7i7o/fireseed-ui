/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  Calendar,
  CheckCircle2,
  Home,
  Keyboard,
  Layers,
  Moon,
  Palette,
  Rocket,
  ShieldAlert,
  Slash,
  Sun,
  Wind,
  XCircle
} from 'lucide-react';

const codigoInstalacion = `# Incluye peerDependencies requeridas por el paquete (ChevronRight de lucide-react):
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Renderizá el rastro jerárquico pasando el arreglo items:
import { useState } from 'react';
import { Breadcrumb } from 'fireseed-ui';
import { Home, Calendar } from 'lucide-react';

export function RutaPanel() {
  const [nivel, setNivel] = useState<'inicio' | 'alumnos' | 'agenda'>('agenda');

  const items = [
    { label: 'Inicio', icon: <Home className="w-3.5 h-3.5" />, onClick: () => setNivel('inicio') },
    ...(nivel !== 'inicio' ? [{ label: 'Alumnos', onClick: () => setNivel('alumnos') }] : []),
    ...(nivel === 'agenda' ? [{ label: 'Agenda & Clases', icon: <Calendar className="w-3.5 h-3.5" /> }] : [])
  ];

  return <Breadcrumb items={items} />;
}`;

const codigoVariantes = `import { Breadcrumb } from 'fireseed-ui';
import { Home, Calendar, Slash } from 'lucide-react';

export function VariantesBreadcrumb() {
  return (
    <div className="flex flex-col gap-5">
      {/* 1. Por defecto con separador ChevronRight e iconos */}
      <Breadcrumb
        items={[
          { label: 'Inicio', icon: <Home className="w-3.5 h-3.5" />, href: '/' },
          { label: 'Gestión de Alumnos', href: '/alumnos' },
          { label: 'Ficha & Asistencias', icon: <Calendar className="w-3.5 h-3.5" /> }
        ]}
      />

      {/* 2. Separador personalizado con icono Slash */}
      <Breadcrumb
        separator={<Slash className="w-3 h-3 text-[#9EA2E2]/50" />}
        items={[
          { label: 'Panel', href: '/panel' },
          { label: 'Finanzas', href: '/panel/finanzas' },
          { label: 'Facturación Mensual' }
        ]}
      />

      {/* 3. Separador textual compacto */}
      <Breadcrumb
        separator={<span className="text-[#9EA2E2]/50">•</span>}
        items={[
          { label: 'Configuración', onClick: () => {} },
          { label: 'Notificaciones', onClick: () => {} },
          { label: 'WhatsApp Bot' }
        ]}
      />
    </div>
  );
}`;

const codigoTailwind = `import { Breadcrumb } from 'fireseed-ui';
import { Home } from 'lucide-react';

export function BreadcrumbEstilizado() {
  return (
    <div className="flex flex-col gap-4">
      {/* Barra contenida estilo pill para cabeceras de dashboard */}
      <Breadcrumb
        className="px-4 py-2 rounded-full bg-[#1A0B2E] border border-[#9EA2E2]/25 shadow-md"
        items={[
          { label: 'Inicio', icon: <Home className="w-3.5 h-3.5" />, onClick: () => {} },
          { label: 'Estudio', onClick: () => {} },
          { label: 'Reportes KPI' }
        ]}
      />

      {/* Barra de ancho completo con borde inferior sutil */}
      <Breadcrumb
        className="w-full px-4 py-2.5 rounded-xl bg-[#120524] border border-[#FBBF24]/25"
        items={[
          { label: 'Clientes', onClick: () => {} },
          { label: 'Camila Rossi', onClick: () => {} },
          { label: 'Historial de Pagos' }
        ]}
      />
    </div>
  );
}`;

const codigoTipos = `import type {
  BreadcrumbProps,
  BreadcrumbItem
} from 'fireseed-ui';`;

const QUICK_NAV_ITEMS = [
  { id: 'bc-quickstart', label: 'Quick Start' },
  { id: 'bc-variantes', label: 'Variantes y Temas' },
  { id: 'bc-tailwind', label: 'Tailwind CSS' },
  { id: 'bc-a11y', label: 'Uso y Accesibilidad' },
  { id: 'bc-api', label: 'API y Tipos' }
] as const;

export function BreadcrumbDocs() {
  const [heroLevel, setHeroLevel] = useState<'inicio' | 'alumnos' | 'agenda'>('agenda');

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const heroItems = [
    {
      label: 'Inicio',
      icon: <Home className="w-3.5 h-3.5" />,
      onClick: () => setHeroLevel('inicio')
    },
    ...(heroLevel !== 'inicio'
      ? [{ label: 'Alumnos', onClick: () => setHeroLevel('alumnos') }]
      : []),
    ...(heroLevel === 'agenda'
      ? [{ label: 'Agenda & Clases', icon: <Calendar className="w-3.5 h-3.5" /> }]
      : [])
  ];

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA "EN ESTA PÁGINA" */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <Layers className="w-3.5 h-3.5" />
            MOLÉCULA • NAVEGACIÓN JERÁRQUICA
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Breadcrumb
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Rastro de navegación semántico WAI-ARIA (<code className="text-[#FBBF24]">&lt;nav&gt;</code> + <code className="text-[#FBBF24]">&lt;ol&gt;</code>) que orienta al usuario dentro de rutas profundas, soporta enlaces nativos o handlers SPA y destaca automáticamente el nivel activo con <code className="text-[#9EA2E2]">aria-current=&quot;page&quot;</code>.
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
        title="Vista Previa Principal — Navegación Interactiva"
        description="Hacé clic en 'Inicio' o 'Alumnos' para retroceder en la jerarquía y luego restaurá la ruta completa."
        code={codigoQuickStart}
        filename="RutaPanel.tsx"
        previewClassName="flex-col gap-5 p-8 sm:p-12 bg-[#0B0217]"
      >
        <div className="px-5 py-3 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 shadow-xl">
          <Breadcrumb items={heroItems} />
        </div>
        {heroLevel !== 'agenda' && (
          <button
            type="button"
            onClick={() => setHeroLevel('agenda')}
            className="text-xs font-mono text-[#FBBF24] hover:underline cursor-pointer"
          >
            Restaurar ruta completa (Agenda &amp; Clases)
          </button>
        )}
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="bc-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Si un ítem incluye <code className="text-[#FBBF24]">href</code> y <code className="text-[#FBBF24]">onClick</code> al mismo tiempo, <code className="text-[#9EA2E2]">Breadcrumb</code> intercepta con <code className="text-[#9EA2E2]">e.preventDefault()</code> para integrarse sin recargas con React Router o Next.js.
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
            Paso 2 — Importá los estilos globales y definí los eslabones
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="RutaPanel.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES Y MODO CLARO/OSCURO */}
      <section id="bc-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Separadores Personalizados y Contraste Claro/Oscuro
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Cambiá el separador por cualquier nodo React (<code className="text-[#9EA2E2]">&lt;Slash /&gt;</code>, texto o icono) y verificá la legibilidad en superficies oscuras y claras.
          </p>
        </div>

        <ComponentPlayground
          title="Separadores y Superficies"
          description="El último elemento siempre se marca en acento como página activa; los anteriores actúan como enlaces o botones."
          code={codigoVariantes}
          filename="VariantesBreadcrumb.tsx"
          previewClassName="p-5 sm:p-7 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#FBBF24]">
                <Moon className="w-3.5 h-3.5" /> Modo Oscuro
              </span>
              <div className="space-y-3.5">
                <Breadcrumb
                  items={[
                    { label: 'Inicio', icon: <Home className="w-3.5 h-3.5" />, onClick: () => {} },
                    { label: 'Gestión de Alumnos', onClick: () => {} },
                    { label: 'Ficha & Asistencias', icon: <Calendar className="w-3.5 h-3.5" /> }
                  ]}
                />
                <Breadcrumb
                  separator={<Slash className="w-3 h-3 text-[#9EA2E2]/50" />}
                  items={[
                    { label: 'Panel', onClick: () => {} },
                    { label: 'Finanzas', onClick: () => {} },
                    { label: 'Facturación Mensual' }
                  ]}
                />
                <Breadcrumb
                  separator={<span className="text-[#9EA2E2]/50">•</span>}
                  items={[
                    { label: 'Configuración', onClick: () => {} },
                    { label: 'Notificaciones', onClick: () => {} },
                    { label: 'WhatsApp Bot' }
                  ]}
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] p-5 border border-slate-200 space-y-4 [--color-muted:#475569] [--color-foreground:#0F172A] [--color-accent:#B45309]">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
                <Sun className="w-3.5 h-3.5" /> Modo Claro (tokens CSS)
              </span>
              <div className="space-y-3.5">
                <Breadcrumb
                  items={[
                    { label: 'Inicio', icon: <Home className="w-3.5 h-3.5" />, onClick: () => {} },
                    { label: 'Gestión de Alumnos', onClick: () => {} },
                    { label: 'Ficha & Asistencias', icon: <Calendar className="w-3.5 h-3.5" /> }
                  ]}
                />
                <Breadcrumb
                  separator={<Slash className="w-3 h-3 text-slate-400" />}
                  items={[
                    { label: 'Panel', onClick: () => {} },
                    { label: 'Finanzas', onClick: () => {} },
                    { label: 'Facturación Mensual' }
                  ]}
                />
                <Breadcrumb
                  separator={<span className="text-slate-400">•</span>}
                  items={[
                    { label: 'Configuración', onClick: () => {} },
                    { label: 'Notificaciones', onClick: () => {} },
                    { label: 'WhatsApp Bot' }
                  ]}
                />
              </div>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="bc-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            La prop <code className="text-[#9EA2E2]">className</code> se aplica al elemento <code className="text-[#FBBF24]">&lt;nav&gt;</code> raíz usando <code className="text-[#9EA2E2]">tailwind-merge</code>, permitiendo envolver la ruta en cápsulas, barras sticky o cabeceras con borde.
          </p>
        </div>

        <ComponentPlayground
          title="Recetas con className"
          description="Personalización directa como cápsula flotante o barra de sección."
          code={codigoTailwind}
          filename="BreadcrumbEstilizado.tsx"
          previewClassName="flex-col items-stretch gap-4 p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="flex justify-center">
            <Breadcrumb
              className="px-4 py-2 rounded-full bg-[#1A0B2E] border border-[#9EA2E2]/25 shadow-md"
              items={[
                { label: 'Inicio', icon: <Home className="w-3.5 h-3.5" />, onClick: () => {} },
                { label: 'Estudio', onClick: () => {} },
                { label: 'Reportes KPI' }
              ]}
            />
          </div>
          <Breadcrumb
            className="w-full px-4 py-2.5 rounded-xl bg-[#120524] border border-[#FBBF24]/25"
            items={[
              { label: 'Clientes', onClick: () => {} },
              { label: 'Camila Rossi', onClick: () => {} },
              { label: 'Historial de Pagos' }
            ]}
          />
        </ComponentPlayground>
      </section>

      {/* 6. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="bc-a11y" className="space-y-6 scroll-mt-24">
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
              <li>Aplicaciones y paneles con 2 o más niveles de profundidad (ej. Alumnos → Ficha → Pagos).</li>
              <li>Permitir el retorno rápido a categorías padre sin depender del botón Atrás del navegador.</li>
              <li>Mostrar contexto claro sobre la entidad actual arriba del encabezado principal.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Indicar progreso en pasos secuenciales de un formulario (usá <code className="text-rose-300">Stepper</code>).</li>
              <li>Reemplazar la navegación principal de la app (usá <code className="text-rose-300">Sidebar</code> o <code className="text-rose-300">Tabs</code>).</li>
              <li>Páginas planas de un único nivel donde la miga solo tendría un ítem.</li>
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
                  <th className="p-3">Tecla / Comportamiento</th>
                  <th className="p-3">Acción Automática</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Landmark WAI-ARIA</td>
                  <td className="p-3">Renderiza <code className="text-[#9EA2E2]">&lt;nav aria-label=&quot;Breadcrumb&quot;&gt;</code> con lista ordenada <code className="text-[#9EA2E2]">&lt;ol&gt;</code> y <code className="text-[#9EA2E2]">aria-current=&quot;page&quot;</code> en el último eslabón.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Tab</td>
                  <td className="p-3">Desplaza el foco entre los eslabones interactivos (<code className="text-[#9EA2E2]">&lt;a&gt;</code> o <code className="text-[#9EA2E2]">&lt;button type=&quot;button&quot;&gt;</code>) omitiendo el ítem actual.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Enter / Space</td>
                  <td className="p-3">Activa el enlace (<code className="text-[#9EA2E2]">Enter</code>) o botón (<code className="text-[#9EA2E2]">Enter</code> / <code className="text-[#9EA2E2]">Space</code>) del eslabón enfocado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                  <td className="p-3">No utiliza animaciones de desplazamiento ni resortes; solo aplica <code className="text-[#9EA2E2]">transition-colors</code> sutil al pasar el cursor.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="bc-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Breadcrumb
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
                  <td className="p-3 font-mono text-[#FBBF24]">items</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">BreadcrumbItem[]</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Arreglo ordenado de eslabones de la ruta. El último ítem se marca automáticamente como página actual.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">separator</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">&lt;ChevronRight /&gt;</td>
                  <td className="p-3">Elemento visual insertado entre cada par de ítems consecutivos.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales aplicadas al <code className="text-[#9EA2E2]">&lt;nav&gt;</code> raíz.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Estructura de BreadcrumbItem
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
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Texto o nodo renderizado dentro del eslabón.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">href</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Renderiza un enlace <code className="text-[#9EA2E2]">&lt;a&gt;</code> en ítems intermedios. Si se combina con <code className="text-[#9EA2E2]">onClick</code>, previene la navegación nativa.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">icon</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Icono decorativo opcional alineado a la izquierda del texto.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onClick</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">() =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Handler de clic. Si no hay <code className="text-[#9EA2E2]">href</code>, el ítem se renderiza como <code className="text-[#9EA2E2]">&lt;button type=&quot;button&quot;&gt;</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="BreadcrumbTypes.ts" />
        </div>
      </section>
    </div>
  );
}
