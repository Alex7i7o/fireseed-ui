/* Developed by FireSeed - Fueling Innovation */
import { useState, type ReactNode } from 'react';
import { Sidebar, SidebarMenu, SidebarLink } from '../components/Sidebar';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import type { MenuSection } from '../doc-router/docsMenu';
import {
  CheckCircle2,
  XCircle,
  Keyboard,
  Layers,
  Palette,
  PanelLeft,
  Rocket,
  ShieldAlert,
  Wand2
} from 'lucide-react';

// ==============================================================================
// CONSTANTES DE NAVEGACIÓN, DATOS MOCK Y SNIPPETS COPIABLES
// ==============================================================================

const QUICK_NAV_ITEMS = [
  { id: 'sb-quickstart', label: 'Quick Start' },
  { id: 'sb-anatomia', label: 'Anatomía' },
  { id: 'sb-variantes', label: 'Variantes y Tamaños' },
  { id: 'sb-tailwind', label: 'Tailwind CSS' },
  { id: 'sb-uso', label: 'Cuándo Usar' },
  { id: 'sb-a11y', label: 'Accesibilidad' },
  { id: 'sb-api', label: 'API y Tipos' }
] as const;

const mockMenuSections: MenuSection[] = [
  {
    title: 'Operaciones',
    items: [
      { label: 'Panel General', href: '/demo/dashboard' },
      { label: 'Agenda & Clases', href: '/demo/agenda' },
      { label: 'Alumnos Activos', href: '/demo/alumnos' }
    ]
  },
  {
    title: 'Administración',
    items: [
      { label: 'Planes & Tarifas', href: '/demo/planes' },
      { label: 'Instructores', href: '/demo/instructores' },
      { label: 'Liquidaciones', href: '/demo/finanzas' }
    ]
  },
  {
    title: 'Configuración',
    items: [
      { label: 'Seguridad & Roles', href: '/demo/seguridad' },
      { label: 'Preferencias UI', href: '/demo/ajustes' }
    ]
  }
];

const codigoInstalacion = `# Incluye peerDependencies requeridas por el acordeón y la pastilla activa:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Componé el layout principal con Sidebar + SidebarMenu:
import { useState } from 'react';
import { Sidebar, SidebarMenu } from 'fireseed-ui';

const menuSections = [
  {
    title: 'Operaciones',
    items: [
      { label: 'Panel General', href: '/dashboard' },
      { label: 'Agenda & Clases', href: '/agenda' },
      { label: 'Alumnos Activos', href: '/alumnos' }
    ]
  },
  {
    title: 'Administración',
    items: [
      { label: 'Planes & Tarifas', href: '/planes' },
      { label: 'Liquidaciones', href: '/finanzas' }
    ]
  }
];

export function LayoutApp() {
  const [currentPath, setCurrentPath] = useState('/dashboard');

  return (
    <div className="flex min-h-screen bg-[#120524] text-[#FFF6DF]">
      <Sidebar variant="solid" size="md">
        <SidebarMenu
          sections={menuSections}
          currentPath={currentPath}
          defaultCollapsed={false}
          onClick={() => setCurrentPath(window.location.pathname)}
        />
      </Sidebar>
      <main className="flex-1 p-6">Contenido principal ({currentPath})</main>
    </div>
  );
}`;

const codigoAnatomia = `import { Sidebar, SidebarMenu, SidebarLink } from 'fireseed-ui';

// Opción A — Menú gestionado con buscador y acordeones (recomendado):
<Sidebar variant="glow" size="md">
  <SidebarMenu
    sections={sections}
    currentPath={currentPath}
    linkComponent={Link}      // Opcional: Link de React Router (recibe prop 'to')
    defaultCollapsed={true}   // Abre automáticamente solo la sección activa
    autoScrollActive={true}   // Centra el ítem activo al abrir en mobile
  />
</Sidebar>

// Opción B — Composición manual con SidebarLink directo:
<Sidebar variant="inset" size="sm">
  <nav>
    <ul className="space-y-1">
      <SidebarLink href="/inicio" label="Inicio" isActive={true} />
      <SidebarLink href="/agenda" label="Agenda" isActive={false} />
    </ul>
  </nav>
</Sidebar>`;

const codigoVariantes = `import { Sidebar, SidebarMenu } from 'fireseed-ui';

// Variantes de superficie ('solid' | 'glow' | 'inset'):
<Sidebar variant="solid" size="md">...</Sidebar>
<Sidebar variant="glow" size="md">...</Sidebar>
<Sidebar variant="inset" size="sm">...</Sidebar>

// Tamaños estructurales ('sm': w-60 · 'md': w-68 · 'lg': w-76):
<Sidebar variant="solid" size="lg">
  <SidebarMenu sections={sections} currentPath="/agenda" defaultCollapsed={false} />
</Sidebar>`;

const codigoTailwind = `import { Sidebar, SidebarMenu } from 'fireseed-ui';

// Sidebar hereda HTMLMotionProps<'aside'> y fusiona className con cn():
// Por defecto es 'sticky top-16 h-[calc(100vh-4rem)]'.
// Para usarlo en layouts sin header fijo de 4rem o embebido en contenedores:
<Sidebar
  variant="glow"
  size="md"
  className="top-0 h-screen bg-[#120524]/95 border-[#FBBF24]/25"
>
  <SidebarMenu sections={sections} currentPath="/dashboard" />
</Sidebar>`;

const codigoTipos = `import type { ComponentProps } from 'react';
import { Sidebar, SidebarMenu, SidebarLink } from 'fireseed-ui';

// Derivación tipada segura desde los componentes exportados por fireseed-ui:
export type SidebarProps = ComponentProps<typeof Sidebar>;
export type SidebarMenuProps = ComponentProps<typeof SidebarMenu>;
export type SidebarLinkProps = ComponentProps<typeof SidebarLink>;
export type SidebarSection = SidebarMenuProps['sections'][number];
export type SidebarVariant = NonNullable<SidebarProps['variant']>; // 'solid' | 'glow' | 'inset'
export type SidebarSize = NonNullable<SidebarProps['size']>;       // 'sm' | 'md' | 'lg'`;

interface DemoLinkProps {
  to: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function SidebarDocs() {
  const [currentPath, setCurrentPath] = useState('/demo/dashboard');
  const [sidebarVariant, setSidebarVariant] = useState<'solid' | 'glow' | 'inset'>('solid');
  const [sidebarSize, setSidebarSize] = useState<'sm' | 'md' | 'lg'>('sm');
  const [manualActive, setManualActive] = useState('/manual/resumen');

  const DemoLink = ({ to, children, className, onClick }: DemoLinkProps) => (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        setCurrentPath(to);
        onClick?.();
      }}
      className={`${className || ''} w-full text-left cursor-pointer`}
    >
      {children}
    </button>
  );

  const ManualLink = ({ to, children, className, onClick }: DemoLinkProps) => (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        setManualActive(to);
        onClick?.();
      }}
      className={`${className || ''} w-full text-left cursor-pointer`}
    >
      {children}
    </button>
  );

  const activeItemLabel =
    mockMenuSections.flatMap((s) => s.items).find((i) => i.href === currentPath)?.label || 'Módulo';

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* ==================================================================== */}
      {/* 1. ENCABEZADO DE IDENTIDAD + ÍNDICE COMPACTO                         */}
      {/* ==================================================================== */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <PanelLeft className="w-3.5 h-3.5" />
            ORGANISMO • NAVEGACIÓN LATERAL
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Sidebar
        </h1>

        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Sistema modular de barra lateral en tres niveles (<code className="text-[#FBBF24]">Sidebar</code>, <code className="text-[#FBBF24]">SidebarMenu</code> y <code className="text-[#FBBF24]">SidebarLink</code>) con filtro instantáneo de módulos, secciones tipo acordeón sincronizadas con la ruta activa, compatibilidad directa con React Router y pastilla activa animada por <code className="text-[#9EA2E2]">layoutId</code>.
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

      {/* ==================================================================== */}
      {/* 2. HERO PLAYGROUND                                                   */}
      {/* ==================================================================== */}
      <div className="space-y-4">
        <ComponentPlayground
          title="Probalo ahora — Sidebar Integrado con Filtro y Acordeón"
          description="Filtrá módulos en el buscador, colapsá secciones y hacé clic en los ítems para ver el deslizamiento elástico de la pastilla activa:"
          code={codigoQuickStart}
          filename="LayoutApp.tsx"
          previewClassName="p-3 sm:p-5 bg-[#0B0217]"
        >
          <div className="w-full flex flex-col sm:flex-row min-h-[440px] sm:h-[460px] bg-[#0d041a] border border-[#9EA2E2]/20 rounded-xl overflow-hidden shadow-2xl">
            <Sidebar
              variant="solid"
              size="sm"
              className="static top-0 h-auto sm:h-full w-full sm:w-64 border-b sm:border-b-0 border-r-0 sm:border-r"
            >
              <div className="flex items-center gap-2 mb-4 px-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]" />
                <span className="font-['PosteramaCustom',sans-serif] font-bold text-sm text-[#FFF6DF] tracking-tight">
                  Studio Admin
                </span>
              </div>

              <SidebarMenu
                sections={mockMenuSections}
                currentPath={currentPath}
                linkComponent={DemoLink}
                defaultCollapsed={false}
              />
            </Sidebar>

            <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between bg-[#140628]/50 gap-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#9EA2E2]/15">
                  <div className="text-xs text-[#9EA2E2]/80 font-mono">
                    Ruta activa: <span className="text-[#FBBF24] font-bold">{currentPath}</span>
                  </div>
                  <Badge variant="success" size="sm" dot className="font-mono text-[10px]">
                    SINCRONIZADO
                  </Badge>
                </div>

                <h3 className="text-xl font-bold font-['PosteramaCustom',sans-serif] text-[#FFF6DF]">
                  {activeItemLabel}
                </h3>

                <p className="text-xs text-[#FFF6DF]/75 leading-relaxed">
                  Al buscar un término en el campo superior, <code className="text-[#FBBF24]">SidebarMenu</code> expande automáticamente todas las secciones con coincidencias. En móvil, combinalo dentro de un <code className="text-[#FBBF24]">Drawer</code> pasando <code className="text-[#9EA2E2]">onClick=&#123;closeDrawer&#125;</code> para cerrar el menú al elegir ruta.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#241142]/45 border border-[#9EA2E2]/15 text-xs text-[#9EA2E2] flex items-center justify-between">
                <span>Acordeón sincronizado por ruta</span>
                <span className="font-mono text-[11px] text-[#FBBF24]">layoutId=&quot;activeSidebarPill&quot;</span>
              </div>
            </div>
          </div>
        </ComponentPlayground>
      </div>

      {/* ==================================================================== */}
      {/* 3. INSTALACIÓN Y QUICK START (VISIBLE DIRECTO)                       */}
      {/* ==================================================================== */}
      <section id="sb-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Uso en 10 Segundos
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Instalá <code className="text-[#FBBF24]">fireseed-ui</code> con sus peer dependencies y armá tu shell administrativo en dos pasos:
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
            Paso 2 — Importá los estilos y montá Sidebar + SidebarMenu
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="LayoutApp.tsx" />
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4. ANATOMÍA DEL SISTEMA EN 3 NIVELES                                 */}
      {/* ==================================================================== */}
      <section id="sb-anatomia" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía: 3 Piezas Desacopladas
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Podés usar el árbol completo o reutilizar <code className="text-[#FBBF24]">SidebarMenu</code> dentro de un <code className="text-[#FBBF24]">Drawer</code> móvil, o componer enlaces sueltos con <code className="text-[#FBBF24]">SidebarLink</code>:
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="AnatomiaSidebar.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;Sidebar /&gt;</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Contenedor <code className="text-[#9EA2E2]">&lt;motion.aside&gt;</code> sticky con scroll independiente, desenfoque vítreo, 3 variantes de superficie y 3 anchos estructurales.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;SidebarMenu /&gt;</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Orquestador con buscador reactivo (&quot;Filtrar Legos...&quot;), secciones colapsables con contador numérico y auto-scroll al ítem activo.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;SidebarLink /&gt;</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Elemento de lista polimórfico (<code className="text-[#9EA2E2]">as=&quot;a&quot;</code> o <code className="text-[#9EA2E2]">as=&#123;Link&#125;</code>) con pastilla activa dorada animada por Framer Motion y háptica táctil.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 5. VARIANTES Y TAMAÑOS                                               */}
      {/* ==================================================================== */}
      <section id="sb-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Variantes de Superficie y Tamaños
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Combiná <code className="text-[#FBBF24]">variant</code> (<code className="text-[#9EA2E2]">solid</code>, <code className="text-[#9EA2E2]">glow</code>, <code className="text-[#9EA2E2]">inset</code>) y <code className="text-[#FBBF24]">size</code> (<code className="text-[#9EA2E2]">sm</code>, <code className="text-[#9EA2E2]">md</code>, <code className="text-[#9EA2E2]">lg</code>) según la densidad del panel:
          </p>
        </div>

        <ComponentPlayground
          title="Selector Interactivo de Variante y Ancho"
          description="Cambiá los controles para inspeccionar en vivo el borde luminoso (glow), el fondo profundo (inset) y el ancho real de Sidebar:"
          code={codigoVariantes}
          filename="SidebarVariantes.tsx"
          previewClassName="flex-col gap-5 p-5 sm:p-7 bg-[#0B0217]"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-1 bg-[#120524] p-1 rounded-xl border border-[#9EA2E2]/20">
              {(['solid', 'glow', 'inset'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setSidebarVariant(v)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    sidebarVariant === v
                      ? 'bg-[#FBBF24] text-[#120524]'
                      : 'text-[#9EA2E2] hover:text-[#FFF6DF]'
                  }`}
                >
                  variant=&quot;{v}&quot;
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 bg-[#120524] p-1 rounded-xl border border-[#9EA2E2]/20">
              {(['sm', 'md', 'lg'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSidebarSize(s)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    sidebarSize === s
                      ? 'bg-[#FBBF24] text-[#120524]'
                      : 'text-[#9EA2E2] hover:text-[#FFF6DF]'
                  }`}
                >
                  size=&quot;{s}&quot;
                </button>
              ))}
            </div>
          </div>

          <div className="w-full overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#0d041a] p-4 flex justify-center">
            <Sidebar
              variant={sidebarVariant}
              size={sidebarSize}
              className="static top-0 h-auto max-h-[260px] rounded-xl border"
            >
              <p className="text-[10px] font-mono uppercase tracking-wider text-[#9EA2E2]/70 px-3 mb-2">
                SidebarLink directo ({sidebarVariant} · {sidebarSize})
              </p>
              <ul className="space-y-1">
                {[
                  { href: '/manual/resumen', label: 'Resumen Ejecutivo' },
                  { href: '/manual/clases', label: 'Grilla de Reformer' },
                  { href: '/manual/pagos', label: 'Caja y Señas' }
                ].map((item) => (
                  <SidebarLink
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    isActive={manualActive === item.href}
                    as={ManualLink}
                  />
                ))}
              </ul>
            </Sidebar>
          </div>
        </ComponentPlayground>
      </section>

      {/* ==================================================================== */}
      {/* 6. ESTILIZADO CON TAILWIND CSS                                       */}
      {/* ==================================================================== */}
      <section id="sb-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS (<code className="text-[#FBBF24]">className</code>)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">Sidebar</code> aplica por defecto <code className="text-[#9EA2E2]">sticky top-16 h-[calc(100vh-4rem)]</code> pensado para convivir con una barra superior de 64px. Gracias a <code className="text-[#FBBF24]">cn()</code> podés sobreescribir posición, altura, bordes o colores directamente desde <code className="text-[#FBBF24]">className</code>.
          </p>
        </div>

        <CodeBlock code={codigoTailwind} language="tsx" filename="SidebarEstilizado.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Top Offset</span>
            <p className="text-[#FFF6DF]/75">
              Si tu app no tiene navbar superior, pasá <code className="text-[#9EA2E2]">className=&quot;top-0 h-screen&quot;</code> para anclar la barra al borde superior.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Integración Router</span>
            <p className="text-[#FFF6DF]/75">
              Al pasar <code className="text-[#9EA2E2]">linkComponent=&#123;Link&#125;</code>, <code className="text-[#9EA2E2]">SidebarLink</code> inyecta automáticamente <code className="text-[#9EA2E2]">to=&#123;href&#125;</code> en lugar de <code className="text-[#9EA2E2]">href</code>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Anchos Reales</span>
            <p className="text-[#FFF6DF]/75">
              <code className="text-[#9EA2E2]">sm</code> = <code className="text-[#9EA2E2]">w-60</code> (240px), <code className="text-[#9EA2E2]">md</code> = <code className="text-[#9EA2E2]">w-68</code> (272px), <code className="text-[#9EA2E2]">lg</code> = <code className="text-[#9EA2E2]">w-76</code> (304px).
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 7. CUÁNDO USAR / CUÁNDO NO USAR + ACCESIBILIDAD                      */}
      {/* ==================================================================== */}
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
              <li>Aplicaciones administrativas, paneles SaaS y portales de documentación con más de 6 rutas agrupadas en secciones.</li>
              <li>Arquitecturas multi-módulo donde un filtro instantáneo ahorra clics al operador.</li>
              <li>Navegación persistente en escritorio combinada con <code className="text-emerald-300">Drawer</code> en pantallas pequeñas.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Sitios marketing o landings simples con 3–5 enlaces (preferí una barra horizontal).</li>
              <li>Cambio de vista dentro de una misma tarjeta o ficha (usá <code className="text-rose-300">Tabs</code>).</li>
              <li>Paneles de detalle temporales o filtros flotantes (usá <code className="text-rose-300">Drawer</code>).</li>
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
                <th className="p-3">Tecla / Comportamiento</th>
                <th className="p-3">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Landmarks HTML</td>
                <td className="p-3"><code className="text-[#9EA2E2]">Sidebar</code> renderiza un elemento semántico <code className="text-[#9EA2E2]">&lt;aside&gt;</code> y <code className="text-[#9EA2E2]">SidebarMenu</code> envuelve los grupos en <code className="text-[#9EA2E2]">&lt;nav&gt;</code> con listas <code className="text-[#9EA2E2]">&lt;ul&gt;/&lt;li&gt;</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Tab / Shift + Tab</td>
                <td className="p-3">Recorre el campo de búsqueda, el botón de limpiar filtro, los encabezados de acordeón y cada enlace visible.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Enter / Space</td>
                <td className="p-3">Despliega o colapsa la sección enfocada y activa la navegación del enlace seleccionado.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">autoScrollActive</td>
                <td className="p-3">Cuando está activo, centra el enlace actual con <code className="text-[#9EA2E2]">scrollIntoView({'{ behavior: "smooth", block: "center" }'})</code> tras 250ms.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Con <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code>, Framer Motion sustituye el resorte de <code className="text-[#9EA2E2]">layoutId=&quot;activeSidebarPill&quot;</code> y el colapso animado de altura por cambios inmediatos sin mareo.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 8. REFERENCIA COMPLETA DE API (13 PROPS REALES EN 3 TABLAS + TIPOS)  */}
      {/* ==================================================================== */}
      <section id="sb-api" className="space-y-8 scroll-mt-24">
        {/* Tabla 1: Sidebar (2 props propias + HTMLMotionProps<'aside'>) */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Sidebar (2 props + <code className="text-[#FBBF24] text-lg">HTMLMotionProps&lt;&apos;aside&apos;&gt;</code>)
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
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;solid&apos; | &apos;glow&apos; | &apos;inset&apos;</td>
                  <td className="p-3 font-mono">&apos;solid&apos;</td>
                  <td className="p-3">Estilo visual de la superficie y borde derecho (<code className="text-[#9EA2E2]">glow</code> agrega borde y resplandor dorado; <code className="text-[#9EA2E2]">inset</code> intensifica la opacidad de fondo).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">size</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;sm&apos; | &apos;md&apos; | &apos;lg&apos;</td>
                  <td className="p-3 font-mono">&apos;md&apos;</td>
                  <td className="p-3">Ancho del contenedor lateral: <code className="text-[#9EA2E2]">sm</code> (<code className="text-[#9EA2E2]">w-60</code>), <code className="text-[#9EA2E2]">md</code> (<code className="text-[#9EA2E2]">w-68</code>) o <code className="text-[#9EA2E2]">lg</code> (<code className="text-[#9EA2E2]">w-76</code>).</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#9EA2E2]/80">
            Nota: <code className="text-[#FBBF24]">Sidebar</code> extiende <code className="text-[#9EA2E2]">HTMLMotionProps&lt;&apos;aside&apos;&gt;</code>, por lo que acepta nativamente <code className="text-[#9EA2E2]">children</code>, <code className="text-[#9EA2E2]">className</code>, <code className="text-[#9EA2E2]">aria-label</code> y props de animación.
          </p>
        </div>

        {/* Tabla 2: SidebarMenu (6 props) */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            SidebarMenu (6 props)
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
                  <td className="p-3 font-mono text-[#FBBF24]">sections</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">MenuSection[]</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Arreglo de grupos <code className="text-[#9EA2E2]">{'{ title: string; items: { label: string; href: string }[] }'}</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">currentPath</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Ruta actual usada para resaltar el <code className="text-[#9EA2E2]">SidebarLink</code> activo y mantener abierta su sección padre.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">linkComponent</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ElementType</td>
                  <td className="p-3 font-mono">&apos;a&apos;</td>
                  <td className="p-3">Componente de enrutamiento personalizado (ej. <code className="text-[#9EA2E2]">Link</code> de <code className="text-[#9EA2E2]">react-router-dom</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onClick</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">() =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Handler propagado a cada lista de enlaces; útil para cerrar un <code className="text-[#9EA2E2]">Drawer</code> móvil tras seleccionar una ruta.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">defaultCollapsed</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Cuando es <code className="text-[#9EA2E2]">true</code>, mantiene colapsadas todas las secciones excepto la que contiene <code className="text-[#9EA2E2]">currentPath</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">autoScrollActive</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Desplaza suavemente el contenedor para centrar el enlace activo al cambiar <code className="text-[#9EA2E2]">currentPath</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Tabla 3: SidebarLink (5 props) */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            SidebarLink (5 props)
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
                  <td className="p-3 font-mono text-[#FBBF24]">href</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Destino del enlace; se pasa como <code className="text-[#9EA2E2]">href</code> en <code className="text-[#9EA2E2]">&lt;a&gt;</code> o como <code className="text-[#9EA2E2]">to</code> en componentes personalizados.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Texto visible del enlace dentro del menú lateral.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">isActive</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Activa el color dorado y renderiza la pastilla animada con <code className="text-[#9EA2E2]">layoutId=&quot;activeSidebarPill&quot;</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">as</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ElementType</td>
                  <td className="p-3 font-mono">&apos;a&apos;</td>
                  <td className="p-3">Etiqueta HTML o componente de enlace personalizado (ej. <code className="text-[#9EA2E2]">Link</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">innerRef</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.Ref&lt;HTMLLIElement&gt;</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Referencia al <code className="text-[#9EA2E2]">&lt;li&gt;</code> interno utilizada por <code className="text-[#9EA2E2]">SidebarMenu</code> para el auto-scroll al ítem activo.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Tipos TypeScript Exportados */}
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript
          </h3>
          <p className="text-xs text-[#FFF6DF]/75">
            Usá <code className="text-[#FBBF24]">ComponentProps</code> de React para extraer con precisión las props exactas de los tres componentes sin acoplarte a rutas internas:
          </p>
          <CodeBlock code={codigoTipos} language="tsx" filename="TypesImport.ts" />
        </div>
      </section>
    </div>
  );
}
