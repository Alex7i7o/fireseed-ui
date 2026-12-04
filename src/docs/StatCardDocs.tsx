/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { StatCard } from '../components/StatCard';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  Activity,
  BarChart3,
  CalendarCheck,
  CheckCircle2,
  DollarSign,
  Keyboard,
  Moon,
  Rocket,
  ShieldAlert,
  SlidersHorizontal,
  Sun,
  TrendingUp,
  Users,
  Wind,
  XCircle
} from 'lucide-react';

// ==============================================================================
// SNIPPETS COPIABLES DE INTEGRACIÓN (100% COMPATIBLES CON fireseed-ui)
// ==============================================================================

const codigoInstalacion = `# Incluye peerDependencies requeridas por Card (Framer Motion) y los íconos de tendencia:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Renderizá tus KPIs principales en cualquier dashboard:
import { StatCard } from 'fireseed-ui';
import { DollarSign } from 'lucide-react';

export function FacturacionKpi() {
  return (
    <StatCard
      title="Facturación Mensual"
      value="$ 2.180.000"
      change="+24.5%"
      trend="up"
      changePeriod="vs mes anterior"
      icon={<DollarSign className="w-5 h-5" />}
    />
  );
}`;

const codigoTendencias = `import { StatCard } from 'fireseed-ui';
import { DollarSign, Users, Activity } from 'lucide-react';

export function TendenciasKpi() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {/* Tendencia positiva (up) */}
      <StatCard
        title="Ingresos Netos"
        value="$ 1.450.000"
        change="+18.4%"
        trend="up"
        changePeriod="vs mes anterior"
        icon={<DollarSign className="w-5 h-5" />}
      />

      {/* Tendencia negativa (down) */}
      <StatCard
        title="Tasa de Cancelación"
        value="4.8%"
        change="-1.2%"
        trend="down"
        changePeriod="últimos 30 días"
        icon={<Activity className="w-5 h-5" />}
      />

      {/* Tendencia neutral (default) */}
      <StatCard
        title="Alumnas Activas"
        value={142}
        change="0.0%"
        trend="neutral"
        changePeriod="sin variación semanal"
        icon={<Users className="w-5 h-5" />}
      />
    </div>
  );
}`;

const codigoTailwind = `import { StatCard } from 'fireseed-ui';
import { DollarSign, Users } from 'lucide-react';

export function StatCardPersonalizado() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {/* Acento dorado y fondo editorial profundo */}
      <StatCard
        title="Plan VIP Activo"
        value="$ 3.920.000"
        change="+31.2%"
        trend="up"
        icon={<DollarSign className="w-5 h-5 text-[#FBBF24]" />}
        className="bg-[#1A0B2E] border-[#FBBF24]/35 shadow-xl rounded-3xl"
      />

      {/* Tarjeta compacta con ancho controlado y sin badge de variación */}
      <StatCard
        title="Cupos Disponibles Hoy"
        value={18}
        icon={<Users className="w-5 h-5 text-emerald-400" />}
        className="p-4 bg-[#120524] border-emerald-500/30"
      />
    </div>
  );
}`;

const codigoIntegracion = `import { useState } from 'react';
import { StatCard } from 'fireseed-ui';
import { DollarSign, Users, CalendarCheck } from 'lucide-react';

type Periodo = 'semana' | 'mes' | 'trimestre';

const METRICAS: Record<
  Periodo,
  {
    periodoLabel: string;
    ingresos: { value: string; change: string; trend: 'up' | 'down' | 'neutral' };
    activas: { value: number; change: string; trend: 'up' | 'down' | 'neutral' };
    asistencia: { value: string; change: string; trend: 'up' | 'down' | 'neutral' };
  }
> = {
  semana: {
    periodoLabel: 'vs semana anterior',
    ingresos: { value: '$ 540.000', change: '+9.2%', trend: 'up' },
    activas: { value: 138, change: '+4', trend: 'up' },
    asistencia: { value: '96.1%', change: '+1.8%', trend: 'up' }
  },
  mes: {
    periodoLabel: 'vs mes anterior',
    ingresos: { value: '$ 2.180.000', change: '+24.5%', trend: 'up' },
    activas: { value: 142, change: '+8', trend: 'up' },
    asistencia: { value: '94.2%', change: '-1.2%', trend: 'down' }
  },
  trimestre: {
    periodoLabel: 'vs trimestre anterior',
    ingresos: { value: '$ 6.310.000', change: '+15.0%', trend: 'up' },
    activas: { value: 156, change: '0%', trend: 'neutral' },
    asistencia: { value: '95.0%', change: '+0.6%', trend: 'up' }
  }
};

export function PanelMetricasControlado() {
  const [periodo, setPeriodo] = useState<Periodo>('mes');
  const data = METRICAS[periodo];

  return (
    <div className="space-y-4">
      <div className="inline-flex gap-1 p-1 rounded-xl bg-[#120524] border border-[#9EA2E2]/20">
        {(['semana', 'mes', 'trimestre'] as const).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPeriodo(p)}
            className={\`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer \${
              periodo === p ? 'bg-[#FBBF24] text-[#120524]' : 'text-[#9EA2E2]'
            }\`}
          >
            {p}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Facturación"
          value={data.ingresos.value}
          change={data.ingresos.change}
          trend={data.ingresos.trend}
          changePeriod={data.periodoLabel}
          icon={<DollarSign className="w-5 h-5" />}
        />
        <StatCard
          title="Alumnas Activas"
          value={data.activas.value}
          change={data.activas.change}
          trend={data.activas.trend}
          changePeriod={data.periodoLabel}
          icon={<Users className="w-5 h-5" />}
        />
        <StatCard
          title="Asistencia"
          value={data.asistencia.value}
          change={data.asistencia.change}
          trend={data.asistencia.trend}
          changePeriod={data.periodoLabel}
          icon={<CalendarCheck className="w-5 h-5" />}
        />
      </div>
    </div>
  );
}`;

const codigoTipos = `import type { StatCardProps } from 'fireseed-ui';

// Ejemplo de wrapper tipado para tus KPIs de dominio:
export type KpiCardConfig = Pick<StatCardProps, 'title' | 'value' | 'change' | 'trend' | 'changePeriod'>;`;

const QUICK_NAV_ITEMS = [
  { id: 'sc-quickstart', label: 'Quick Start' },
  { id: 'sc-variantes', label: 'Tendencias y Temas' },
  { id: 'sc-tailwind', label: 'Tailwind CSS' },
  { id: 'sc-integracion', label: 'Integración Real' },
  { id: 'sc-uso', label: 'Cuándo Usar' },
  { id: 'sc-a11y', label: 'Accesibilidad' },
  { id: 'sc-api', label: 'API y Tipos' }
] as const;

type PeriodoDemo = 'semana' | 'mes' | 'trimestre';

const DEMO_METRICS: Record<
  PeriodoDemo,
  {
    periodoLabel: string;
    ingresos: { value: string; change: string; trend: 'up' | 'down' | 'neutral' };
    activas: { value: number; change: string; trend: 'up' | 'down' | 'neutral' };
    asistencia: { value: string; change: string; trend: 'up' | 'down' | 'neutral' };
  }
> = {
  semana: {
    periodoLabel: 'vs semana anterior',
    ingresos: { value: '$ 540.000', change: '+9.2%', trend: 'up' },
    activas: { value: 138, change: '+4', trend: 'up' },
    asistencia: { value: '96.1%', change: '+1.8%', trend: 'up' }
  },
  mes: {
    periodoLabel: 'vs mes anterior',
    ingresos: { value: '$ 2.180.000', change: '+24.5%', trend: 'up' },
    activas: { value: 142, change: '+8', trend: 'up' },
    asistencia: { value: '94.2%', change: '-1.2%', trend: 'down' }
  },
  trimestre: {
    periodoLabel: 'vs trimestre anterior',
    ingresos: { value: '$ 6.310.000', change: '+15.0%', trend: 'up' },
    activas: { value: 156, change: '0%', trend: 'neutral' },
    asistencia: { value: '95.0%', change: '+0.6%', trend: 'up' }
  }
};

export function StatCardDocs() {
  const [periodo, setPeriodo] = useState<PeriodoDemo>('mes');
  const currentData = DEMO_METRICS[periodo];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO DE IDENTIDAD + BARRA EN ESTA PÁGINA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <BarChart3 className="w-3.5 h-3.5" />
            MOLÉCULA • MÉTRICAS KPI
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          StatCard
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Tarjeta analítica de indicadores clave (KPIs) construida sobre <code className="text-[#FBBF24]">Card</code> con elevación sutil al hover, ícono decorativo y píldora semántica de tendencia (<code className="text-[#9EA2E2]">up</code>, <code className="text-[#9EA2E2]">down</code>, <code className="text-[#9EA2E2]">neutral</code>).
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
        description="Pasá el cursor sobre la tarjeta para comprobar la elevación elástica heredada de Card."
        code={codigoQuickStart}
        filename="FacturacionKpi.tsx"
        previewClassName="p-8 sm:p-10 bg-[#0B0217]"
      >
        <div className="w-full max-w-xs">
          <StatCard
            title="Facturación Mensual"
            value="$ 2.180.000"
            change="+24.5%"
            trend="up"
            changePeriod="vs mes anterior"
            icon={<DollarSign className="w-5 h-5" />}
          />
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN & QUICK START */}
      <section id="sc-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Instalación del paquete junto a sus <code className="text-[#9EA2E2]">peerDependencies</code> y ejemplo mínimo listo para copiar y pegar.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 1 — Instalá fireseed-ui y dependencias
          </p>
          <CodeBlock code={codigoInstalacion} language="bash" filename="Terminal" />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 2 — Importá los estilos y renderizá StatCard
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="FacturacionKpi.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES Y ESTADOS (MODO OSCURO Y MODO CLARO) */}
      <section id="sc-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#FBBF24]" />
            Tendencias y Superficies (Oscuro / Claro)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Los tres estados de <code className="text-[#FBBF24]">trend</code> adaptan automáticamente el color del badge y el ícono direccional. En interfaces claras, aplicá un fondo oscuro contrastante vía <code className="text-[#9EA2E2]">className</code> para mantener la legibilidad del texto blanco nativo.
          </p>
        </div>

        <ComponentPlayground
          title="Estados de tendencia y contraste por tema"
          description="Comparativa de up, down y neutral sobre fondo oscuro FireSeed y tarjeta contrastada sobre superficie clara."
          code={codigoTendencias}
          filename="TendenciasKpi.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full space-y-5">
            <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-4">
              <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#FBBF24]">
                  <Moon className="w-3.5 h-3.5" /> Superficie Modo Oscuro
                </span>
                <span className="text-[10px] font-mono text-[#9EA2E2]/70">up · down · neutral</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <StatCard
                  title="Ingresos Netos"
                  value="$ 1.450.000"
                  change="+18.4%"
                  trend="up"
                  changePeriod="vs mes anterior"
                  icon={<DollarSign className="w-5 h-5" />}
                />
                <StatCard
                  title="Tasa de Cancelación"
                  value="4.8%"
                  change="-1.2%"
                  trend="down"
                  changePeriod="últimos 30 días"
                  icon={<Activity className="w-5 h-5" />}
                />
                <StatCard
                  title="Alumnas Activas"
                  value={142}
                  change="0.0%"
                  trend="neutral"
                  changePeriod="sin variación semanal"
                  icon={<Users className="w-5 h-5" />}
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFF6DF] p-5 border border-[#120524]/15 space-y-3">
              <div className="flex items-center justify-between border-b border-[#120524]/10 pb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#120524]">
                  <Sun className="w-3.5 h-3.5" /> Superficie Clara (Con className de Contraste)
                </span>
                <span className="text-[10px] font-mono text-[#120524]/60">bg-[#1A0B2E] shadow-lg</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <StatCard
                  title="Retención Trimestral"
                  value="92.4%"
                  change="+4.1%"
                  trend="up"
                  changePeriod="vs trimestre anterior"
                  icon={<TrendingUp className="w-5 h-5" />}
                  className="bg-[#1A0B2E] border-[#241142] shadow-lg"
                />
                <StatCard
                  title="Sin Variación"
                  value="32 clases"
                  icon={<CalendarCheck className="w-5 h-5" />}
                  className="bg-[#120524] border-[#241142] shadow-lg"
                />
              </div>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="sc-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            La prop <code className="text-[#9EA2E2]">className</code> se fusiona mediante <code className="text-[#9EA2E2]">cn()</code> (<code className="text-[#9EA2E2]">tailwind-merge</code>) directamente sobre el <code className="text-[#FBBF24]">Card</code> interno, permitiendo ajustar padding (<code className="text-[#9EA2E2]">p-4</code>), bordes, radios y fondos sin conflictos.
          </p>
        </div>

        <ComponentPlayground
          title="Personalización con className"
          description="Sobreescribí fondo, borde, redondeado o espaciado compacto con clases estándar de Tailwind."
          code={codigoTailwind}
          filename="StatCardPersonalizado.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            <StatCard
              title="Plan VIP Activo"
              value="$ 3.920.000"
              change="+31.2%"
              trend="up"
              icon={<DollarSign className="w-5 h-5 text-[#FBBF24]" />}
              className="bg-[#1A0B2E] border-[#FBBF24]/35 shadow-xl rounded-3xl"
            />
            <StatCard
              title="Cupos Disponibles Hoy"
              value={18}
              icon={<Users className="w-5 h-5 text-emerald-400" />}
              className="p-4 bg-[#120524] border-emerald-500/30"
            />
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. INTEGRACIÓN REAL */}
      <section id="sc-integracion" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-[#FBBF24]" />
            Integración Real: Dashboard con Filtro de Período
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Conectá múltiples instancias de <code className="text-[#FBBF24]">StatCard</code> a un estado de filtro temporal con <code className="text-[#9EA2E2]">useState</code> para actualizar cifras, tendencias y <code className="text-[#9EA2E2]">changePeriod</code> en tiempo real.
          </p>
        </div>

        <ComponentPlayground
          title="Selector de Período Interactivo"
          description="Alterná entre Semana, Mes y Trimestre para ver cómo se actualizan los 3 KPIs sincronizados."
          code={codigoIntegracion}
          filename="PanelMetricasControlado.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
                Resumen Ejecutivo
              </span>
              <div className="inline-flex gap-1 p-1 rounded-xl bg-[#120524] border border-[#9EA2E2]/20">
                {(['semana', 'mes', 'trimestre'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPeriodo(p)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                      periodo === p
                        ? 'bg-[#FBBF24] text-[#120524]'
                        : 'text-[#9EA2E2] hover:text-[#FFF6DF]'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard
                title="Facturación"
                value={currentData.ingresos.value}
                change={currentData.ingresos.change}
                trend={currentData.ingresos.trend}
                changePeriod={currentData.periodoLabel}
                icon={<DollarSign className="w-5 h-5" />}
              />
              <StatCard
                title="Alumnas Activas"
                value={currentData.activas.value}
                change={currentData.activas.change}
                trend={currentData.activas.trend}
                changePeriod={currentData.periodoLabel}
                icon={<Users className="w-5 h-5" />}
              />
              <StatCard
                title="Asistencia"
                value={currentData.asistencia.value}
                change={currentData.asistencia.change}
                trend={currentData.asistencia.trend}
                changePeriod={currentData.periodoLabel}
                icon={<CalendarCheck className="w-5 h-5" />}
              />
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 7. CUÁNDO USAR / CUÁNDO NO USAR + ACCESIBILIDAD */}
      <section id="sc-uso" className="space-y-4 scroll-mt-24">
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
              <li>Resúmenes ejecutivos de 2 a 4 KPIs clave en la cabecera de un dashboard.</li>
              <li>Cifras con comparación histórica clara (<code className="text-emerald-300">change</code> + <code className="text-emerald-300">changePeriod</code>).</li>
              <li>Contadores en tiempo real de usuarios, ingresos, cupos o tasas de asistencia.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Acciones interactivas o navegación principal (no es un botón; usá <code className="text-rose-300">Card</code> o <code className="text-rose-300">Button</code>).</li>
              <li>Tablas con decenas de métricas comparativas simultáneas (usá <code className="text-rose-300">Table</code>).</li>
              <li>Textos narrativos extensos: <code className="text-rose-300">value</code> está pensado para valores breves de 1 línea.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="sc-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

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
                <td className="p-3 font-mono text-[#FBBF24]">Jerarquía Semántica</td>
                <td className="p-3">Renderiza el valor KPI dentro de un <code className="text-[#9EA2E2]">&lt;h3&gt;</code> y la etiqueta comparativa en <code className="text-[#9EA2E2]">&lt;p&gt;</code>; no captura foco de teclado al ser puramente informativa.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Doble Codificación</td>
                <td className="p-3">La tendencia no depende solo del color: combina ícono (<code className="text-[#9EA2E2]">TrendingUp</code>, <code className="text-[#9EA2E2]">TrendingDown</code>, <code className="text-[#9EA2E2]">Minus</code>) + texto explícito (<code className="text-[#9EA2E2]">+24.5%</code>).</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">La elevación hover (<code className="text-[#9EA2E2]">y: -3</code>) usa Framer Motion; envolvé tu app en <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> para desactivar automáticamente el desplazamiento vertical.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 8. REFERENCIA COMPLETA DE API + TIPOS EXPORTADOS */}
      <section id="sc-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — StatCard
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
                  <td className="p-3 font-mono text-[#FBBF24]">title</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Nombre del KPI mostrado en la cabecera en mayúsculas.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">value</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string | number</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Cifra o dato principal destacado de la métrica.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">change</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string | number</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Delta o variación porcentual. Si es <code className="text-[#9EA2E2]">undefined</code>, oculta el bloque inferior completo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">trend</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;up&apos; | &apos;down&apos; | &apos;neutral&apos;</td>
                  <td className="p-3 font-mono">&apos;neutral&apos;</td>
                  <td className="p-3">Define color e ícono de la píldora de tendencia (esmeralda, rosa o neutro).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">changePeriod</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;vs mes anterior&apos;</td>
                  <td className="p-3">Etiqueta temporal debajo de la píldora de cambio (visible solo cuando existe <code className="text-[#9EA2E2]">change</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">icon</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Ícono opcional en la esquina superior derecha dentro de una cápsula <code className="text-[#9EA2E2]">bg-white/5</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases utilitarias de Tailwind combinadas con <code className="text-[#9EA2E2]">tailwind-merge</code> en la tarjeta raíz.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="StatCardTypes.ts" />
        </div>
      </section>
    </div>
  );
}
