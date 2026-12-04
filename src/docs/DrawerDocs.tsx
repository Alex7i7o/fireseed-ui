/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Drawer } from '../components/Drawer';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  XCircle,
  Keyboard,
  Layers,
  Palette,
  PanelRightClose,
  Rocket,
  ShieldAlert,
  Wand2
} from 'lucide-react';

// ==============================================================================
// CONSTANTES DE NAVEGACIÓN Y SNIPPETS COPIABLES (100% COMPILABLES)
// ==============================================================================

const QUICK_NAV_ITEMS = [
  { id: 'drw-quickstart', label: 'Quick Start' },
  { id: 'drw-anatomia', label: 'Anatomía' },
  { id: 'drw-variantes', label: 'Posición y Tamaños' },
  { id: 'drw-tailwind', label: 'Tailwind CSS' },
  { id: 'drw-uso', label: 'Cuándo Usar' },
  { id: 'drw-a11y', label: 'Accesibilidad' },
  { id: 'drw-api', label: 'API y Tipos' }
] as const;

const codigoInstalacion = `# Incluye peerDependencies requeridas por el resorte lateral y botón cerrar:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Montá el panel lateral controlado por estado React:
import { useState } from 'react';
import { Drawer, Button } from 'fireseed-ui';

export function FichaAlumnoDrawer() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="solid" onClick={() => setIsOpen(true)}>
        Abrir Panel Lateral
      </Button>

      <Drawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Ficha del Alumno"
        description="Detalle de suscripción y clases pendientes"
        position="right"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-xs text-[#FFF6DF]/75">
            Contenido complementario que se desliza desde el borde sin sacar al usuario de su vista actual.
          </p>
          <Button variant="glow" className="w-full" onClick={() => setIsOpen(false)}>
            Cerrar Panel
          </Button>
        </div>
      </Drawer>
    </>
  );
}`;

const codigoAnatomia = `import { Drawer } from 'fireseed-ui';

// Árbol que Drawer monta vía createPortal(..., document.body):
// <AnimatePresence>
//   <div className="fixed inset-0 z-50 flex">       // Contenedor de Portal
//     <motion.div onClick={onClose} />              // Backdrop (bg-black/60 backdrop-blur-sm)
//     <motion.div role="dialog" aria-modal="true">  // Panel deslizante (left | right, sm..xl)
//       {/* Cabecera fija (bg-card) si hay title o showCloseButton */}
//       {/* Área scrolleable interna (p-6 overflow-y-auto): {children} */}
//     </motion.div>
//   </div>
// </AnimatePresence>

<Drawer
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Filtros Avanzados"
  description="Combiná horarios, sede e instructora"
  position="right"
  size="md"
  showCloseButton={true}
  enableHaptics={true}
>
  {/* Contenido scrolleable */}
</Drawer>`;

const codigoVariantes = `import { useState } from 'react';
import { Drawer, Button } from 'fireseed-ui';

export function DrawerPosicionesYTamanos() {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<'left' | 'right'>('right');
  const [size, setSize] = useState<'sm' | 'md' | 'lg' | 'xl'>('md');

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>
        Abrir Drawer ({position} · {size})
      </Button>

      <Drawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Panel Configurable"
        description={\`Posición: \${position} · Tamaño: \${size}\`}
        position={position}
        size={size}
      >
        <p className="text-xs text-[#FFF6DF]/80">
          sm = max-w-xs · md = max-w-md · lg = max-w-lg · xl = max-w-2xl
        </p>
      </Drawer>
    </>
  );
}`;

const codigoTailwind = `import { useState } from 'react';
import { Drawer, Button } from 'fireseed-ui';

export function DrawerEstilizado() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setIsOpen(true)}>
        Abrir Drawer Personalizado
      </Button>

      <Drawer
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Resumen de Caja"
        position="right"
        size="lg"
        className="bg-[#120524] border-l-[#FBBF24]/35 shadow-[-10px_0_45px_rgba(251,191,36,0.12)]"
      >
        <p className="text-sm text-[#FFF6DF]/80">
          cn() permite sobreescribir fondo, borde lateral, sombra o incluso un max-w personalizado.
        </p>
      </Drawer>
    </>
  );
}`;

const codigoTipos = `import type { DrawerProps } from 'fireseed-ui';`;

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function DrawerDocs() {
  const [heroOpen, setHeroOpen] = useState(false);
  const [variantOpen, setVariantOpen] = useState(false);
  const [position, setPosition] = useState<'left' | 'right'>('right');
  const [size, setSize] = useState<'sm' | 'md' | 'lg' | 'xl'>('md');

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* ==================================================================== */}
      {/* 1. ENCABEZADO DE IDENTIDAD + ÍNDICE COMPACTO                         */}
      {/* ==================================================================== */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <PanelRightClose className="w-3.5 h-3.5" />
            ORGANISMO • PANEL LATERAL DESLIZABLE
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Drawer
        </h1>

        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Panel superpuesto deslizable desde el lateral izquierdo o derecho con física de resortes (<code className="text-[#FBBF24]">stiffness: 350, damping: 30</code>), montaje vía <code className="text-[#9EA2E2]">createPortal</code>, bloqueo de scroll con compensación de scrollbar, trampa de foco WAI-ARIA, cierre con <code className="text-[#9EA2E2]">Escape</code> y respuesta háptica móvil.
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
          title="Probalo ahora — Drawer Lateral por Defecto (right · md)"
          description="Abrí la ficha lateral para inspeccionar la entrada elástica, el backdrop desenfocado y el cierre con Escape o clic fuera:"
          code={codigoQuickStart}
          filename="FichaAlumnoDrawer.tsx"
          previewClassName="py-12 bg-[#0B0217] flex-col gap-3"
        >
          <Button variant="solid" onClick={() => setHeroOpen(true)}>
            Abrir Ficha del Alumno
          </Button>
          <span className="text-[11px] font-mono text-[#9EA2E2]/70">
            position=&quot;right&quot; · size=&quot;md&quot; (max-w-md)
          </span>

          <Drawer
            isOpen={heroOpen}
            onClose={() => setHeroOpen(false)}
            title="Detalles de Asistencia"
            description="Historial clínico y clases de Pilates"
            position="right"
            size="md"
          >
            <div className="space-y-6">
              <div className="p-4 rounded-xl bg-[#241142]/50 border border-[#9EA2E2]/20 space-y-1.5">
                <span className="text-[10px] uppercase font-mono font-bold text-[#FBBF24]">
                  Alumno Titular
                </span>
                <h4 className="text-base font-bold text-[#FFF6DF]">Débora Silvestri</h4>
                <p className="text-xs text-[#9EA2E2]">Plan Ilimitado Reformer • Cuota al Día</p>
              </div>

              <div className="space-y-2">
                <h5 className="text-xs font-semibold uppercase tracking-wider text-[#9EA2E2]">
                  Próximos Turnos Agendados
                </h5>
                <div className="p-3 rounded-lg bg-[#1A0B2E] border border-[#9EA2E2]/15 text-xs">
                  <p className="font-semibold text-[#FFF6DF]">Lunes 18:00hs — Camilla 03</p>
                  <p className="text-[11px] text-[#9EA2E2]/70">Prof. Débora Silvestri</p>
                </div>
                <div className="p-3 rounded-lg bg-[#1A0B2E] border border-[#9EA2E2]/15 text-xs">
                  <p className="font-semibold text-[#FFF6DF]">Miércoles 18:00hs — Camilla 03</p>
                  <p className="text-[11px] text-[#9EA2E2]/70">Prof. Débora Silvestri</p>
                </div>
              </div>

              <Button variant="glow" className="w-full" onClick={() => setHeroOpen(false)}>
                Cerrar Panel
              </Button>
            </div>
          </Drawer>
        </ComponentPlayground>
      </div>

      {/* ==================================================================== */}
      {/* 3. INSTALACIÓN Y QUICK START (VISIBLE DIRECTO)                       */}
      {/* ==================================================================== */}
      <section id="drw-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Uso en 10 Segundos
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Instalá <code className="text-[#FBBF24]">fireseed-ui</code> con sus peer dependencies, importá los estilos globales una vez y controlá <code className="text-[#FBBF24]">Drawer</code> con <code className="text-[#9EA2E2]">isOpen</code> y <code className="text-[#9EA2E2]">onClose</code>:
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
            Paso 2 — Importá los estilos y montá tu Drawer
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="FichaAlumnoDrawer.tsx" />
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4. ANATOMÍA DEL COMPONENTE                                           */}
      {/* ==================================================================== */}
      <section id="drw-anatomia" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía: Portal, Backdrop, Cabecera Fija y Cuerpo Scrolleable
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">Drawer</code> renderiza un layout vertical de altura completa (<code className="text-[#9EA2E2]">h-full flex-col</code>) donde la cabecera permanece fija arriba mientras tu contenido se desplaza de forma independiente:
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="AnatomiaDrawer.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">1. Portal + Bloqueo de Scroll</span>
            <p className="text-[#FFF6DF]/75">
              Monta en <code className="text-[#9EA2E2]">document.body</code> con <code className="text-[#9EA2E2]">z-50</code> y compensa <code className="text-[#9EA2E2]">paddingRight</code> para que la pantalla de fondo no salte horizontalmente.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">2. Backdrop Desenfocado</span>
            <p className="text-[#FFF6DF]/75">
              Capa <code className="text-[#9EA2E2]">bg-black/60 backdrop-blur-sm</code> con <code className="text-[#9EA2E2]">aria-hidden=&quot;true&quot;</code> que dispara <code className="text-[#9EA2E2]">onClose</code> al hacer clic.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">3. Cabecera Fija Condicional</span>
            <p className="text-[#FFF6DF]/75">
              Se renderiza si existe <code className="text-[#9EA2E2]">title</code> o <code className="text-[#9EA2E2]">showCloseButton=&#123;true&#125;</code>; vincula <code className="text-[#9EA2E2]">title</code> y <code className="text-[#9EA2E2]">description</code> vía <code className="text-[#9EA2E2]">useId()</code>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">4. Cuerpo con Scroll Propio</span>
            <p className="text-[#FFF6DF]/75">
              <code className="text-[#9EA2E2]">flex-1 min-h-0 overflow-y-auto p-6 custom-scrollbar</code> ideal para formularios largos, filtros o menús móviles con <code className="text-[#9EA2E2]">SidebarMenu</code>.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 5. POSICIÓN Y TAMAÑOS                                                */}
      {/* ==================================================================== */}
      <section id="drw-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Posiciones (<code className="text-[#FBBF24]">left / right</code>) y 4 Tamaños
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Combiná <code className="text-[#FBBF24]">position</code> (<code className="text-[#9EA2E2]">&apos;left&apos;</code> para menús de navegación, <code className="text-[#9EA2E2]">&apos;right&apos;</code> para inspectores y filtros) con 4 anchos predefinidos (<code className="text-[#9EA2E2]">sm</code>, <code className="text-[#9EA2E2]">md</code>, <code className="text-[#9EA2E2]">lg</code>, <code className="text-[#9EA2E2]">xl</code>):
          </p>
        </div>

        <ComponentPlayground
          title="Selector Interactivo de Posición y Tamaño"
          description="Elegí lateral y ancho máximo, luego pulsá el botón para probar el resorte de entrada:"
          code={codigoVariantes}
          filename="DrawerPosicionesYTamanos.tsx"
          previewClassName="py-10 gap-5 flex-col bg-[#0B0217]"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex items-center gap-1 bg-[#120524] p-1 rounded-xl border border-[#9EA2E2]/20">
              {(['left', 'right'] as const).map((pos) => (
                <button
                  key={pos}
                  type="button"
                  onClick={() => setPosition(pos)}
                  className={`px-3 py-1 text-xs font-mono font-semibold rounded-lg transition-colors cursor-pointer ${
                    position === pos
                      ? 'bg-[#FBBF24] text-[#120524]'
                      : 'text-[#9EA2E2] hover:text-[#FFF6DF]'
                  }`}
                >
                  {pos === 'left' ? 'Izquierda (left)' : 'Derecha (right)'}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 bg-[#120524] p-1 rounded-xl border border-[#9EA2E2]/20">
              {(['sm', 'md', 'lg', 'xl'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSize(sz)}
                  className={`px-3 py-1 text-xs font-mono font-semibold rounded-lg transition-colors cursor-pointer ${
                    size === sz
                      ? 'bg-[#FBBF24] text-[#120524]'
                      : 'text-[#9EA2E2] hover:text-[#FFF6DF]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <Button variant="glow" onClick={() => setVariantOpen(true)}>
            Abrir Drawer ({position} · size=&quot;{size}&quot;)
          </Button>

          <Drawer
            isOpen={variantOpen}
            onClose={() => setVariantOpen(false)}
            title={`Drawer ${position === 'left' ? 'Izquierdo' : 'Derecho'} (${size.toUpperCase()})`}
            description="Ajuste de ancho responsivo con tope por breakpoint"
            position={position}
            size={size}
          >
            <div className="space-y-4 text-xs text-[#FFF6DF]/80">
              <div className="p-4 rounded-xl bg-[#241142]/50 border border-[#9EA2E2]/20 space-y-2 font-mono">
                <div>sm → max-w-xs (320px)</div>
                <div>md → max-w-md (448px)</div>
                <div>lg → max-w-lg (512px)</div>
                <div>xl → max-w-2xl (672px)</div>
              </div>
              <p className="leading-relaxed">
                En pantallas móviles angostas el panel ocupa <code className="text-[#FBBF24]">w-full</code> respetando el tope de la clase <code className="text-[#9EA2E2]">max-w-*</code> seleccionada.
              </p>
              <Button variant="solid" className="w-full" onClick={() => setVariantOpen(false)}>
                Cerrar
              </Button>
            </div>
          </Drawer>
        </ComponentPlayground>
      </section>

      {/* ==================================================================== */}
      {/* 6. ESTILIZADO CON TAILWIND CSS                                       */}
      {/* ==================================================================== */}
      <section id="drw-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS (<code className="text-[#FBBF24]">className</code>)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">className</code> se fusiona mediante <code className="text-[#9EA2E2]">cn()</code> directamente sobre el panel lateral deslizante, permitiendo personalizar colores de fondo, borde divisorio o anchos específicos más allá de los presets <code className="text-[#9EA2E2]">sm..xl</code>.
          </p>
        </div>

        <CodeBlock code={codigoTailwind} language="tsx" filename="DrawerEstilizado.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Borde Dinámico</span>
            <p className="text-[#FFF6DF]/75">
              Aplica automáticamente <code className="text-[#9EA2E2]">border-l</code> en <code className="text-[#9EA2E2]">right</code> y <code className="text-[#9EA2E2]">border-r</code> en <code className="text-[#9EA2E2]">left</code>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Ancho Custom</span>
            <p className="text-[#FFF6DF]/75">
              Si necesitás un ancho distinto (ej. <code className="text-[#9EA2E2]">max-w-3xl</code>), <code className="text-[#9EA2E2]">tailwind-merge</code> reemplaza limpiamente el preset de <code className="text-[#9EA2E2]">size</code>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Menú Móvil + Sidebar</span>
            <p className="text-[#FFF6DF]/75">
              Combiná <code className="text-[#9EA2E2]">position=&quot;left&quot; size=&quot;sm&quot;</code> con <code className="text-[#9EA2E2]">SidebarMenu</code> para navegación responsive en teléfonos.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 7. CUÁNDO USAR / CUÁNDO NO USAR + ACCESIBILIDAD                      */}
      {/* ==================================================================== */}
      <section id="drw-uso" className="space-y-4 scroll-mt-24">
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
              <li>Inspectores de detalle (ficha de alumno, historial de turnos, carrito) que permiten volver instantáneamente a una tabla o calendario.</li>
              <li>Paneles de filtros avanzados con múltiples selectores y rangos de fecha.</li>
              <li>Menú hamburguesa lateral izquierdo en dispositivos móviles envolviendo <code className="text-emerald-300">SidebarMenu</code>.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Confirmaciones destructivas críticas que deben interrumpir al centro de la vista (usá <code className="text-rose-300">ConfirmModal</code>).</li>
              <li>Alertas muy breves de 2 líneas donde un panel de altura completa deja demasiado espacio vacío (usá <code className="text-rose-300">Modal</code>).</li>
              <li>Navegación fija permanente en escritorio (usá <code className="text-rose-300">Sidebar</code>).</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="drw-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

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
                <td className="p-3 font-mono text-[#FBBF24]">Escape</td>
                <td className="p-3">Cierra inmediatamente el panel invocando <code className="text-[#9EA2E2]">onClose()</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Tab / Shift + Tab</td>
                <td className="p-3">Aplica <strong>trampa de foco (Focus Trap)</strong> circular dentro del panel para evitar que el teclado escape al contenido detrás del backdrop.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Gestión de Foco</td>
                <td className="p-3">Mueve el foco al primer elemento interactivo al abrir (50ms) y lo devuelve al elemento que abrió el drawer al cerrarse.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">WAI-ARIA Dialog</td>
                <td className="p-3">Declara <code className="text-[#9EA2E2]">role=&quot;dialog&quot;</code>, <code className="text-[#9EA2E2]">aria-modal=&quot;true&quot;</code>, <code className="text-[#9EA2E2]">aria-labelledby</code>, <code className="text-[#9EA2E2]">aria-describedby</code> y <code className="text-[#9EA2E2]">aria-label=&quot;Cerrar panel&quot;</code> en el botón <code className="text-[#9EA2E2]">X</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Con <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> de Framer Motion se elimina el deslizamiento lateral (<code className="text-[#9EA2E2]">x: ±100%</code>) manteniendo apertura inmediata accesible.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 8. REFERENCIA COMPLETA DE API (10 PROPS REALES + TIPOS)              */}
      {/* ==================================================================== */}
      <section id="drw-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Drawer (10 props)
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
                  <td className="p-3 font-mono text-[#FBBF24]">isOpen</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Controla la apertura del panel, el bloqueo de scroll del body y la trampa de foco.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onClose</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">() =&gt; void</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Callback invocado al pulsar el backdrop, el botón cerrar o la tecla Escape.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">title</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Título en la cabecera fija conectado automáticamente a <code className="text-[#9EA2E2]">aria-labelledby</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">description</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Subtítulo descriptivo debajo de <code className="text-[#9EA2E2]">title</code> conectado a <code className="text-[#9EA2E2]">aria-describedby</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">position</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;left&apos; | &apos;right&apos;</td>
                  <td className="p-3 font-mono">&apos;right&apos;</td>
                  <td className="p-3">Borde lateral desde el cual se desliza el panel (<code className="text-[#9EA2E2]">left</code> o <code className="text-[#9EA2E2]">right</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">size</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;sm&apos; | &apos;md&apos; | &apos;lg&apos; | &apos;xl&apos;</td>
                  <td className="p-3 font-mono">&apos;md&apos;</td>
                  <td className="p-3">Ancho máximo del panel: <code className="text-[#9EA2E2]">sm</code> (<code className="text-[#9EA2E2]">max-w-xs</code>), <code className="text-[#9EA2E2]">md</code> (<code className="text-[#9EA2E2]">max-w-md</code>), <code className="text-[#9EA2E2]">lg</code> (<code className="text-[#9EA2E2]">max-w-lg</code>), <code className="text-[#9EA2E2]">xl</code> (<code className="text-[#9EA2E2]">max-w-2xl</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">children</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">ReactNode</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Contenido interior montado en el cuerpo scrolleable del panel.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">showCloseButton</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Muestra u oculta el botón <code className="text-[#9EA2E2]">X</code> en la esquina superior derecha de la cabecera.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales fusionadas con <code className="text-[#9EA2E2]">cn()</code> en el panel lateral.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Dispara <code className="text-[#9EA2E2]">haptics.light()</code> al abrir el panel en dispositivos táctiles compatibles.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Tipos TypeScript Exportados */}
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <p className="text-xs text-[#FFF6DF]/75">
            Importá <code className="text-[#FBBF24]">DrawerProps</code> directamente desde <code className="text-[#FBBF24]">fireseed-ui</code> para tipar tus wrappers de filtros o inspectores laterales:
          </p>
          <CodeBlock code={codigoTipos} language="tsx" filename="TypesImport.ts" />
        </div>
      </section>
    </div>
  );
}
