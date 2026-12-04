/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Stepper } from '../components/Stepper';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  CreditCard,
  Keyboard,
  Layers,
  ListOrdered,
  Palette,
  Rocket,
  ShieldAlert,
  UserCheck,
  XCircle
} from 'lucide-react';

const QUICK_NAV = [
  { id: 'stp-quickstart', label: 'Quick Start' },
  { id: 'stp-variantes', label: 'Orientaciones & Receta' },
  { id: 'stp-tailwind', label: 'Tailwind CSS' },
  { id: 'stp-uso', label: 'Cuándo Usar' },
  { id: 'stp-a11y', label: 'Accesibilidad' },
  { id: 'stp-api', label: 'API & Tipos' }
] as const;

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const codigoInstalacion = `# Incluye peerDependencies requeridas por los íconos y botones:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Definí los pasos y conectá currentStep a tu estado:
import { useState } from 'react';
import { Stepper, Button } from 'fireseed-ui';

const PASOS = [
  { title: 'Disciplina', description: 'Pilates o Funcional' },
  { title: 'Horario', description: 'Día y camilla' },
  { title: 'Confirmación', description: 'Seña y reserva' }
];

export function FlujoReserva() {
  const [paso, setPaso] = useState(1);

  return (
    <div className="w-full space-y-6">
      <Stepper steps={PASOS} currentStep={paso} onStepClick={setPaso} />
      <div className="flex justify-between">
        <Button variant="outline" size="sm" disabled={paso === 0} onClick={() => setPaso((p) => p - 1)}>
          Anterior
        </Button>
        <Button variant="glow" size="sm" disabled={paso === PASOS.length - 1} onClick={() => setPaso((p) => p + 1)}>
          Siguiente
        </Button>
      </div>
    </div>
  );
}`;

const codigoVertical = `import { useState } from 'react';
import { Stepper } from 'fireseed-ui';
import { UserCheck, CalendarCheck, CreditCard } from 'lucide-react';

export function TimelineOnboarding() {
  const [etapa, setEtapa] = useState(1);

  return (
    <Stepper
      orientation="vertical"
      currentStep={etapa}
      onStepClick={setEtapa}
      steps={[
        {
          title: 'Evaluación Inicial',
          description: 'Ficha médica y objetivos',
          icon: <UserCheck className="w-4 h-4" />
        },
        {
          title: 'Agenda de Turnos',
          description: 'Selección de días fijos',
          icon: <CalendarCheck className="w-4 h-4" />
        },
        {
          title: 'Activación de Abono',
          description: 'Confirmación de membresía',
          icon: <CreditCard className="w-4 h-4" />
        }
      ]}
    />
  );
}`;

const codigoTailwind = `import { Stepper } from 'fireseed-ui';

{/* Contenedor vertical compacto dentro de un sidebar o tarjeta */}
<Stepper
  orientation="vertical"
  currentStep={1}
  className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 max-w-sm"
  steps={[
    { title: 'Cuenta creada' },
    { title: 'Verificación pendiente' },
    { title: 'Listo para operar' }
  ]}
/>`;

const codigoTipos = `import { Stepper, type StepperProps, type StepItem } from 'fireseed-ui';

export const PASOS_ALTA: StepItem[] = [
  { title: 'Datos Personales', description: 'Nombre y WhatsApp' },
  { title: 'Plan', description: 'Pack mensual' }
];

export function StepperControlado(props: Omit<StepperProps, 'steps'>) {
  return <Stepper steps={PASOS_ALTA} {...props} />;
}`;

const HERO_STEPS = [
  { title: 'Disciplina', description: 'Pilates o Funcional' },
  { title: 'Horario', description: 'Día y camilla' },
  { title: 'Confirmación', description: 'Seña y reserva' }
];

export function StepperDocs() {
  const [heroStep, setHeroStep] = useState(1);
  const [verticalStep, setVerticalStep] = useState(1);

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA COMPACTA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <ListOrdered className="w-3.5 h-3.5" />
            MOLÉCULA • SEGUIMIENTO SECUENCIAL
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Stepper &amp; Timeline
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Indicador de progreso secuencial para wizards de onboarding, checkout y reservas. Marca etapas completadas con tilde automática, ilumina el paso activo con barras conectoras animadas y soporta navegación por clic en modo horizontal o vertical.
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

      {/* 2. HERO PLAYGROUND (VARIANTE DEFAULT HORIZONTAL) */}
      <ComponentPlayground
        title="Probalo ahora — Wizard interactivo (horizontal)"
        description="Hacé clic directo en cualquier paso o navegá con los botones inferiores."
        code={codigoQuickStart}
        filename="FlujoReserva.tsx"
        previewClassName="p-6 sm:p-10 bg-[#0B0217] flex-col gap-6"
      >
        <div className="w-full max-w-2xl p-6 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 space-y-6 shadow-xl">
          <Stepper steps={HERO_STEPS} currentStep={heroStep} onStepClick={setHeroStep} />

          <div className="flex items-center justify-between pt-4 border-t border-[#9EA2E2]/15">
            <Button
              variant="outline"
              size="sm"
              disabled={heroStep === 0}
              onClick={() => setHeroStep((p) => Math.max(0, p - 1))}
            >
              Anterior
            </Button>

            <span className="text-xs font-mono text-[#9EA2E2]">
              Paso {heroStep + 1} de {HERO_STEPS.length}
            </span>

            <Button
              variant="glow"
              size="sm"
              disabled={heroStep === HERO_STEPS.length - 1}
              onClick={() => setHeroStep((p) => Math.min(HERO_STEPS.length - 1, p + 1))}
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            >
              Siguiente
            </Button>
          </div>
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="stp-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Pasá un arreglo <code className="text-[#FBBF24]">steps</code> y el índice base 0 en <code className="text-[#FBBF24]">currentStep</code>. Todos los pasos con índice menor se marcan como completados automáticamente.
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
            Paso 2 — Importá estilos globales y conectá tus etapas
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="FlujoReserva.tsx" />
        </div>
      </section>

      {/* 4. ORIENTACIÓN VERTICAL + ÍCONOS PERSONALIZADOS */}
      <section id="stp-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Orientación Vertical e Íconos Personalizados
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Con <code className="text-[#FBBF24]">orientation=&quot;vertical&quot;</code> e íconos en cada <code className="text-[#9EA2E2]">StepItem</code>, el componente funciona como timeline lateral. Al completar una etapa, el ícono es reemplazado automáticamente por un <code className="text-[#9EA2E2]">Check</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Receta: Timeline Vertical de Onboarding"
          description="Tocá cualquier paso para ver la transición entre ícono personalizado, estado activo y completado."
          code={codigoVertical}
          filename="TimelineOnboarding.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full max-w-sm p-5 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20">
            <Stepper
              orientation="vertical"
              currentStep={verticalStep}
              onStepClick={setVerticalStep}
              steps={[
                {
                  title: 'Evaluación Inicial',
                  description: 'Ficha médica y objetivos',
                  icon: <UserCheck className="w-4 h-4" />
                },
                {
                  title: 'Agenda de Turnos',
                  description: 'Selección de días fijos',
                  icon: <CalendarCheck className="w-4 h-4" />
                },
                {
                  title: 'Activación de Abono',
                  description: 'Confirmación de membresía',
                  icon: <CreditCard className="w-4 h-4" />
                }
              ]}
            />
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="stp-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS (className)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            La prop <code className="text-[#FBBF24]">className</code> personaliza el contenedor flex principal (<code className="text-[#9EA2E2]">w-full select-none</code>) para añadir fondos, bordes, padding o controlar separación (<code className="text-[#9EA2E2]">gap-*</code>).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Responsive Mobile</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Con más de 3 pasos en pantallas angostas, combiná <code className="text-[#9EA2E2]">overflow-x-auto</code> o cambiá a <code className="text-[#9EA2E2]">orientation=&quot;vertical&quot;</code> en mobile.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Solo Lectura vs Interactivo</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Si omitís <code className="text-[#9EA2E2]">onStepClick</code>, los pasos no muestran cursor de clic ni disparan háptica, funcionando como indicador puro de progreso.
            </p>
          </div>
        </div>

        <CodeBlock code={codigoTailwind} language="tsx" filename="StepperTailwind.tsx" />
      </section>

      {/* 6. CUÁNDO USAR + ACCESIBILIDAD */}
      <section id="stp-uso" className="space-y-4 scroll-mt-24">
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
              <li>Procesos lineales de 3 a 5 pasos (altas, reservas, checkout, configuración guiada).</li>
              <li>Timelines verticales de estados de pedido o hitos de onboarding.</li>
              <li>Flujos donde el usuario necesita saber cuántas etapas faltan antes de confirmar.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Vistas independientes sin orden obligatorio: usá <code className="text-rose-300">Tabs</code>.</li>
              <li>Rutas jerárquicas de navegación: usá <code className="text-rose-300">Breadcrumb</code>.</li>
              <li>Más de 5 pasos en orientación horizontal (saturaría el ancho disponible y truncaría títulos).</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="stp-a11y" className="space-y-4 scroll-mt-24">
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
                <td className="p-3 font-mono text-[#FBBF24]">Navegación por teclado</td>
                <td className="p-3">Los nodos internos usan <code className="text-[#9EA2E2]">div</code> clicables; acompañá siempre el flujo con botones nativos (<code className="text-[#9EA2E2]">Anterior / Siguiente</code>) para garantizar navegación completa con <code className="text-[#9EA2E2]">Tab</code> y <code className="text-[#9EA2E2]">Enter</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Estado visual claro</td>
                <td className="p-3">Diferencia pasos completados (<code className="text-[#9EA2E2]">Check</code> + barra rellena), actual (anillo dorado) y pendientes sin depender solo del color.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">El paso activo usa <code className="text-[#9EA2E2]">animate-pulse</code> y la barra conectora <code className="text-[#9EA2E2]">duration-300</code>; los navegadores modernos respetan preferencias de sistema y podés añadir <code className="text-[#9EA2E2]">[&amp;_*]:motion-reduce:animate-none</code> en <code className="text-[#9EA2E2]">className</code> si requerís pausa estricta.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="stp-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — StepperProps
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
                  <td className="p-3 font-mono text-[#FBBF24]">steps</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">StepItem[]</td>
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Arreglo ordenado de etapas a renderizar.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">currentStep</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Índice base 0 del paso actual. Los índices menores se marcan completados.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onStepClick</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(stepIndex: number) =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Callback opcional que habilita hacer clic directamente en cualquier etapa.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">orientation</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;horizontal&apos; | &apos;vertical&apos;</td>
                  <td className="p-3 font-mono">&apos;horizontal&apos;</td>
                  <td className="p-3">Distribución en fila con conectores (<code className="text-[#9EA2E2]">horizontal</code>) o lista apilada (<code className="text-[#9EA2E2]">vertical</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Emite <code className="text-[#9EA2E2]">haptics.light()</code> al seleccionar una etapa mediante <code className="text-[#9EA2E2]">onStepClick</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales aplicadas al contenedor principal.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — StepItem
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
                  <td className="p-3 font-mono text-[#FBBF24]">title</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Título visible de la etapa.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">description</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Descripción breve opcional debajo del título.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">icon</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">Índice (1..N)</td>
                  <td className="p-3">Ícono opcional en el indicador; al completarse el paso se muestra <code className="text-[#9EA2E2]">&lt;Check /&gt;</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="StepperTypes.ts" />
        </div>
      </section>
    </div>
  );
}
