/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { LayoutGroup } from 'framer-motion';
import { Tabs, type TabItem } from '../components/Tabs';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  Activity,
  Bell,
  CheckCircle2,
  FolderKanban,
  Keyboard,
  Layers,
  Moon,
  Palette,
  Rocket,
  Settings,
  ShieldAlert,
  Sun,
  Users,
  XCircle
} from 'lucide-react';

const QUICK_NAV = [
  { id: 'tab-quickstart', label: 'Quick Start' },
  { id: 'tab-anatomia', label: 'Anatomía' },
  { id: 'tab-variantes', label: 'Composiciones y Temas' },
  { id: 'tab-tailwind', label: 'Tailwind CSS' },
  { id: 'tab-recetas', label: 'Integración' },
  { id: 'tab-a11y', label: 'Uso y A11y' },
  { id: 'tab-api', label: 'API y Tipos' }
] as const;

const HERO_TABS: TabItem[] = [
  { id: 'resumen', label: 'Resumen', icon: <Activity className="w-3.5 h-3.5" /> },
  { id: 'alumnas', label: 'Alumnas', icon: <Users className="w-3.5 h-3.5" />, badge: 24 },
  { id: 'ajustes', label: 'Ajustes', icon: <Settings className="w-3.5 h-3.5" /> }
];

const SIMPLE_TABS: TabItem[] = [
  { id: 'dia', label: 'Día' },
  { id: 'semana', label: 'Semana' },
  { id: 'mes', label: 'Mes' }
];

const PANEL_TABS: TabItem[] = [
  { id: 'turnos', label: 'Turnos', badge: 6 },
  { id: 'alertas', label: 'Alertas', icon: <Bell className="w-3.5 h-3.5" />, badge: 'Nuevo' },
  { id: 'config', label: 'Configuración', icon: <Settings className="w-3.5 h-3.5" /> }
];

const codigoInstalacion = `# Incluye peerDependencies requeridas por la píldora deslizante Framer Motion e íconos:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya las tiene instaladas:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. Importá los estilos globales una sola vez (main.tsx / App.tsx):
import 'fireseed-ui/style.css';

// 2. Definí tus pestañas y controlá activeId con useState:
import { useState } from 'react';
import { Tabs, type TabItem } from 'fireseed-ui';
import { Activity, Users, Settings } from 'lucide-react';

const ITEMS: TabItem[] = [
  { id: 'resumen', label: 'Resumen', icon: <Activity className="w-3.5 h-3.5" /> },
  { id: 'alumnas', label: 'Alumnas', icon: <Users className="w-3.5 h-3.5" />, badge: 24 },
  { id: 'ajustes', label: 'Ajustes', icon: <Settings className="w-3.5 h-3.5" /> }
];

export function NavegacionSecciones() {
  const [activeId, setActiveId] = useState('resumen');

  return <Tabs items={ITEMS} activeId={activeId} onChange={setActiveId} />;
}`;

const codigoAnatomia = `import { useState } from 'react';
import { LayoutGroup } from 'framer-motion';
import { Tabs, type TabItem } from 'fireseed-ui';

const TABS: TabItem[] = [
  { id: 'general', label: 'General' },
  { id: 'notificaciones', label: 'Alertas', badge: 3 } // badge acepta string | number
];

export function TabsAislados() {
  const [tab, setTab] = useState('general');

  // Si montás dos <Tabs /> a la vez en pantalla, envolvé cada uno en <LayoutGroup id="...">
  // porque la píldora activa usa layoutId="active-tab-pill".
  return (
    <LayoutGroup id="mi-barra-tabs">
      <Tabs items={TABS} activeId={tab} onChange={setTab} enableHaptics />
    </LayoutGroup>
  );
}`;

const codigoComposiciones = `import { useState } from 'react';
import { Tabs, type TabItem } from 'fireseed-ui';

const PERIODO: TabItem[] = [
  { id: 'dia', label: 'Día' },
  { id: 'semana', label: 'Semana' },
  { id: 'mes', label: 'Mes' }
];

export function SelectorPeriodo() {
  const [periodo, setPeriodo] = useState('semana');
  return <Tabs items={PERIODO} activeId={periodo} onChange={setPeriodo} />;
}`;

const codigoTailwind = `import { useState } from 'react';
import { Tabs } from 'fireseed-ui';

export function TabsTailwind() {
  const [vista, setVista] = useState('dia');

  return (
    <Tabs
      items={[
        { id: 'dia', label: 'Día' },
        { id: 'semana', label: 'Semana' },
        { id: 'mes', label: 'Mes' }
      ]}
      activeId={vista}
      onChange={setVista}
      className="w-full justify-between rounded-full bg-[#1A0B2E] border-[#FBBF24]/25 [&>button]:flex-1"
    />
  );
}`;

const codigoReceta = `import { useState } from 'react';
import { Tabs, type TabItem } from 'fireseed-ui';
import { Bell, Settings } from 'lucide-react';

const ITEMS: TabItem[] = [
  { id: 'turnos', label: 'Turnos', badge: 6 },
  { id: 'alertas', label: 'Alertas', icon: <Bell className="w-3.5 h-3.5" />, badge: 'Nuevo' },
  { id: 'config', label: 'Configuración', icon: <Settings className="w-3.5 h-3.5" /> }
];

export function PanelConContenido() {
  const [activeId, setActiveId] = useState('turnos');

  return (
    <div className="space-y-4 w-full max-w-lg">
      <Tabs items={ITEMS} activeId={activeId} onChange={setActiveId} />

      <div role="tabpanel" className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 text-xs text-[#FFF6DF]/85">
        {activeId === 'turnos' && 'Hoy tenés 6 turnos confirmados en sala Reformer.'}
        {activeId === 'alertas' && '2 alumnas ingresaron a la lista de espera de las 18:00.'}
        {activeId === 'config' && 'Recordatorios automáticos activos con 24 h de anticipación.'}
      </div>
    </div>
  );
}`;

const codigoTipos = `import type { TabsProps, TabItem } from 'fireseed-ui';

const tabs: TabItem[] = [
  { id: 'inicio', label: 'Inicio', badge: 4 }
];

type BarraTabsProps = Pick<TabsProps, 'items' | 'activeId' | 'onChange'>;`;

export function TabsDocs() {
  const [heroTab, setHeroTab] = useState('resumen');
  const [darkTab, setDarkTab] = useState('semana');
  const [lightTab, setLightTab] = useState('dia');
  const [twTab, setTwTab] = useState('semana');
  const [panelTab, setPanelTab] = useState('turnos');

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA EN ESTA PÁGINA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <FolderKanban className="w-3.5 h-3.5" />
            MOLÉCULA • NAVEGACIÓN POR PESTAÑAS
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Tabs
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Barra segmentada de pestañas controlada con píldora activa deslizante por Framer Motion (<code className="text-[#FBBF24]">layoutId</code>), soporte para íconos, contadores <code className="text-[#FBBF24]">badge</code>, scroll horizontal automático y feedback háptico.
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
        title="Vista Previa Principal — Pestañas con Ícono y Badge"
        description="Cambiá de pestaña para ver cómo la píldora dorada se desliza con física spring."
        code={codigoQuickStart}
        filename="NavegacionSecciones.tsx"
        previewClassName="p-8 sm:p-12 flex flex-col items-center justify-center gap-3 bg-[#0B0217]"
      >
        <LayoutGroup id="tabs-docs-hero">
          <Tabs items={HERO_TABS} activeId={heroTab} onChange={setHeroTab} />
        </LayoutGroup>
        <span className="text-xs font-mono text-[#9EA2E2]/75">
          Pestaña activa: <strong className="text-[#FBBF24]">{heroTab}</strong>
        </span>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="tab-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Pasá un arreglo de <code className="text-[#FBBF24]">TabItem</code>, el <code className="text-[#FBBF24]">activeId</code> actual y el callback <code className="text-[#FBBF24]">onChange</code>.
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
            Paso 2 — Importá los estilos globales y montá Tabs
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="NavegacionSecciones.tsx" />
        </div>
      </section>

      {/* 4. ANATOMÍA */}
      <section id="tab-anatomia" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía y Múltiples Instancias (<code className="text-[#FBBF24]">LayoutGroup</code>)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Internamente cada botón activo comparte <code className="text-[#9EA2E2]">layoutId=&quot;active-tab-pill&quot;</code>. Si renderizás más de un <code className="text-[#FBBF24]">&lt;Tabs /&gt;</code> simultáneamente en la misma vista, envolvé cada uno en <code className="text-[#FBBF24]">&lt;LayoutGroup id=&quot;...&quot;&gt;</code> de <code className="text-[#9EA2E2]">framer-motion</code> para aislar sus animaciones.
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="TabsAislados.tsx" />
      </section>

      {/* 5. COMPOSICIONES Y MODO OSCURO / CLARO */}
      <section id="tab-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Composiciones y Comparativa de Superficies
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Combiná solo texto, íconos o contadores <code className="text-[#FBBF24]">badge</code>, y adaptá la cápsula a fondos oscuros o claros.
          </p>
        </div>

        <ComponentPlayground
          title="Modo Oscuro y Modo Claro Lado a Lado"
          code={codigoComposiciones}
          filename="SelectorPeriodo.tsx"
          previewClassName="p-5 sm:p-7 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-4">
              <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#FBBF24]">
                  <Moon className="w-3.5 h-3.5" /> Modo Oscuro
                </span>
              </div>
              <LayoutGroup id="tabs-docs-dark">
                <Tabs items={SIMPLE_TABS} activeId={darkTab} onChange={setDarkTab} />
              </LayoutGroup>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] text-slate-900 p-5 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-slate-800">
                  <Sun className="w-3.5 h-3.5" /> Modo Claro (vía className)
                </span>
              </div>
              <LayoutGroup id="tabs-docs-light">
                <Tabs
                  items={SIMPLE_TABS}
                  activeId={lightTab}
                  onChange={setLightTab}
                  className="bg-slate-100 border-slate-200 [&>button[aria-selected=false]]:text-slate-600 [&>button[aria-selected=false]:hover]:text-slate-900"
                />
              </LayoutGroup>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. ESTILIZADO CON TAILWIND CSS */}
      <section id="tab-tailwind" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Estilizado con Tailwind CSS (<code className="text-[#FBBF24]">className</code>)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Usá <code className="text-[#FBBF24]">w-full</code> y <code className="text-[#9EA2E2]">[&amp;&gt;button]:flex-1</code> para crear barras de pestañas distribuidas a lo ancho completo.
          </p>
        </div>

        <ComponentPlayground
          title="Barra Full-Width con Bordes Redondeados"
          code={codigoTailwind}
          filename="TabsTailwind.tsx"
          previewClassName="p-6 bg-[#0B0217]"
        >
          <div className="w-full max-w-md">
            <LayoutGroup id="tabs-docs-tw">
              <Tabs
                items={SIMPLE_TABS}
                activeId={twTab}
                onChange={setTwTab}
                className="w-full justify-between rounded-full bg-[#1A0B2E] border-[#FBBF24]/25 [&>button]:flex-1"
              />
            </LayoutGroup>
          </div>
        </ComponentPlayground>
      </section>

      {/* 7. INTEGRACIÓN REAL */}
      <section id="tab-recetas" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Integración Real: Cambio de Paneles Controlado
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">Tabs</code> maneja exclusivamente la cabecera <code className="text-[#9EA2E2]">role=&quot;tablist&quot;</code>, dejando total libertad para renderizar tu panel <code className="text-[#9EA2E2]">role=&quot;tabpanel&quot;</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Tabs + Panel Condicional"
          code={codigoReceta}
          filename="PanelConContenido.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="space-y-4 w-full max-w-lg">
            <LayoutGroup id="tabs-docs-panel">
              <Tabs items={PANEL_TABS} activeId={panelTab} onChange={setPanelTab} />
            </LayoutGroup>

            <div
              role="tabpanel"
              className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 text-xs text-[#FFF6DF]/85 leading-relaxed"
            >
              {panelTab === 'turnos' && 'Hoy tenés 6 turnos confirmados en sala Reformer.'}
              {panelTab === 'alertas' && '2 alumnas ingresaron a la lista de espera de las 18:00.'}
              {panelTab === 'config' && 'Recordatorios automáticos activos con 24 h de anticipación.'}
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 8. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="tab-a11y" className="space-y-6 scroll-mt-24">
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
                <li>Alternar entre 2 y 5 vistas hermanas dentro de la misma pantalla sin cambiar de ruta.</li>
                <li>Filtros rápidos con contadores (<code className="text-emerald-300">badge</code>) en dashboards y bandejas.</li>
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
              <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
                <XCircle className="w-4 h-4" /> No usar para
              </h3>
              <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
                <li>Flujos paso a paso secuenciales (usá <code className="text-rose-300">Stepper</code>).</li>
                <li>Listas con más de 6 categorías extensas (preferí <code className="text-rose-300">Sidebar</code> o <code className="text-rose-300">SelectField</code>).</li>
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
                  <td className="p-3 font-mono text-[#FBBF24]">Roles ARIA</td>
                  <td className="p-3">El contenedor expone <code className="text-[#9EA2E2]">role=&quot;tablist&quot;</code> y cada botón usa <code className="text-[#9EA2E2]">role=&quot;tab&quot;</code> con <code className="text-[#9EA2E2]">aria-selected</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Tab / Enter / Space</td>
                  <td className="p-3">Cada pestaña es un <code className="text-[#9EA2E2]">&lt;button&gt;</code> enfocable por <code className="text-[#9EA2E2]">Tab</code> y activable con <code className="text-[#9EA2E2]">Enter</code> o <code className="text-[#9EA2E2]">Space</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                  <td className="p-3">Con <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code>, la transición spring de la píldora activa pasa a cambio instantáneo.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. REFERENCIA COMPLETA DE API Y TIPOS */}
      <section id="tab-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Tabs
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
                  <td className="p-3 font-mono text-[#9EA2E2]">TabItem[]</td>
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Lista ordenada de pestañas a renderizar.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">activeId</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Identificador de la pestaña actualmente seleccionada.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onChange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(id: string) =&gt; void</td>
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Callback disparado con el <code className="text-[#9EA2E2]">id</code> al hacer clic en una pestaña.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Dispara <code className="text-[#9EA2E2]">haptics.light()</code> al cambiar a una pestaña distinta de la actual.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind aplicadas al contenedor <code className="text-[#9EA2E2]">role=&quot;tablist&quot;</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Interfaz — TabItem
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
                  <td className="p-3 font-mono text-[#FBBF24]">id</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Clave única comparada contra <code className="text-[#9EA2E2]">activeId</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Texto visible de la pestaña.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">icon</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Ícono opcional renderizado a la izquierda de <code className="text-[#9EA2E2]">label</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">badge</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string | number</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Contador o micro-etiqueta en cápsula al final de la pestaña.</td>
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
