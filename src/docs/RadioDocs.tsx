/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Radio, RadioGroup } from '../components/Radio';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  CircleDot,
  Keyboard,
  Layers,
  Moon,
  Palette,
  Rocket,
  ShieldAlert,
  Sun,
  Wind,
  XCircle
} from 'lucide-react';

const codigoInstalacion = `# Incluye peerDependencies requeridas por el resorte Framer Motion del indicador interno:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Agrupá las opciones excluyentes dentro de RadioGroup:
import { useState } from 'react';
import { RadioGroup, Radio } from 'fireseed-ui';

export function SelectorPlan() {
  const [plan, setPlan] = useState('pro');

  return (
    <RadioGroup
      value={plan}
      onChange={setPlan}
      label="Plan de Membresía"
    >
      <Radio
        value="basic"
        label="Pase Básico (8 clases/mes)"
        description="Ideal para 2 estímulos semanales de Reformer."
      />
      <Radio
        value="pro"
        label="Pase Ilimitado Pro"
        description="Acceso libre a Reformer, Yoga y Funcional."
      />
      <Radio
        value="vip"
        label="Sesiones Privadas VIP"
        description="Instructor exclusivo para rehabilitación postural."
      />
    </RadioGroup>
  );
}`;

const codigoAnatomia = `import { RadioGroup, Radio, useRadioGroup } from 'fireseed-ui';

// RadioGroup provee el contexto (value, onChange, disabled, enableHaptics) a todos sus hijos:
<RadioGroup defaultValue="mensual" orientation="horizontal" label="Facturación">
  <Radio value="mensual" label="Mensual" />
  <Radio value="anual" label="Anual (-20%)" />
</RadioGroup>

// Opcional: usá useRadioGroup() dentro de RadioGroup para crear opciones con layout custom:
function OpcionPersonalizada({ value, titulo }: { value: string; titulo: string }) {
  const group = useRadioGroup();
  const active = group?.value === value;
  return (
    <button type="button" onClick={() => group?.onChange?.(value)}>
      {active ? '● ' : '○ '}
      {titulo}
    </button>
  );
}`;

const codigoVariantes = `import { useState } from 'react';
import { RadioGroup, Radio } from 'fireseed-ui';

export function VariantesRadio() {
  const [frecuencia, setFrecuencia] = useState('mensual');
  const [metodo, setMetodo] = useState('mp');

  return (
    <div className="flex flex-col gap-6">
      {/* Orientación horizontal */}
      <RadioGroup
        value={frecuencia}
        onChange={setFrecuencia}
        orientation="horizontal"
        label="Frecuencia de cobro"
      >
        <Radio value="mensual" label="Mensual" />
        <Radio value="trimestral" label="Trimestral" />
        <Radio value="anual" label="Anual (-20%)" />
      </RadioGroup>

      {/* Opción deshabilitada individual */}
      <RadioGroup value={metodo} onChange={setMetodo} label="Medio de pago">
        <Radio value="mp" label="Mercado Pago" description="Acreditación inmediata." />
        <Radio value="transfer" label="Transferencia bancaria" description="Sin recargo." />
        <Radio value="efectivo" label="Efectivo en recepción" disabled />
      </RadioGroup>
    </div>
  );
}`;

const codigoTailwind = `import { useState } from 'react';
import { RadioGroup, Radio } from 'fireseed-ui';

export function RadioTarjetasTailwind() {
  const [turno, setTurno] = useState('tarde');

  return (
    <RadioGroup
      value={turno}
      onChange={setTurno}
      label="Franja horaria preferida"
      className="w-full"
    >
      <Radio
        value="manana"
        label="Turno Mañana (08:00 – 12:00)"
        description="Grupos reducidos de hasta 6 camillas."
        className="w-full p-3.5 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/25 hover:border-[#FBBF24]/50 transition-colors"
      />
      <Radio
        value="tarde"
        label="Turno Tarde (17:00 – 21:00)"
        description="Mayor variedad de horarios y niveles."
        className="w-full p-3.5 rounded-xl bg-[#1A0B2E] border border-[#FBBF24]/40 hover:border-[#FBBF24]/70 transition-colors"
      />
    </RadioGroup>
  );
}`;

const codigoTipos = `import type {
  RadioGroupProps,
  RadioProps
} from 'fireseed-ui';`;

const QUICK_NAV_ITEMS = [
  { id: 'rd-quickstart', label: 'Quick Start' },
  { id: 'rd-anatomia', label: 'Anatomía' },
  { id: 'rd-variantes', label: 'Orientación y Temas' },
  { id: 'rd-tailwind', label: 'Tailwind CSS' },
  { id: 'rd-a11y', label: 'Uso y Accesibilidad' },
  { id: 'rd-api', label: 'API y Tipos' }
] as const;

export function RadioDocs() {
  const [heroPlan, setHeroPlan] = useState('pro');
  const [frecuencia, setFrecuencia] = useState('mensual');
  const [metodo, setMetodo] = useState('mp');
  const [turno, setTurno] = useState('tarde');

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA "EN ESTA PÁGINA" */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <CircleDot className="w-3.5 h-3.5" />
            ÁTOMO • SELECCIÓN EXCLUYENTE
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Radio &amp; RadioGroup
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Botones de opción mutuamente excluyentes sincronizados por contexto (<code className="text-[#FBBF24]">RadioGroup</code>), con indicador interno animado por resorte de Framer Motion, orientación vertical u horizontal, modo controlado/no controlado y respuesta háptica móvil.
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
        title="Vista Previa Principal — RadioGroup Vertical"
        description="Seleccioná una opción con clic o navegando con Tab + Space / Enter."
        code={codigoQuickStart}
        filename="SelectorPlan.tsx"
        previewClassName="p-8 sm:p-10 bg-[#0B0217]"
      >
        <div className="p-6 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 shadow-xl w-full max-w-md">
          <RadioGroup value={heroPlan} onChange={setHeroPlan} label="Plan de Membresía">
            <Radio
              value="basic"
              label="Pase Básico (8 clases/mes)"
              description="Ideal para 2 estímulos semanales de Reformer."
            />
            <Radio
              value="pro"
              label="Pase Ilimitado Pro"
              description="Acceso libre a Reformer, Yoga y Funcional."
            />
            <Radio
              value="vip"
              label="Sesiones Privadas VIP"
              description="Instructor exclusivo para rehabilitación postural."
            />
          </RadioGroup>
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="rd-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Envolvé tus <code className="text-[#FBBF24]">&lt;Radio /&gt;</code> dentro de un <code className="text-[#FBBF24]">&lt;RadioGroup /&gt;</code>. Podés controlarlo con <code className="text-[#9EA2E2]">value</code> + <code className="text-[#9EA2E2]">onChange</code> o dejar estado interno con <code className="text-[#9EA2E2]">defaultValue</code>.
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
            Paso 2 — Importá los estilos globales y armá el grupo de opciones
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="SelectorPlan.tsx" />
        </div>
      </section>

      {/* 4. ANATOMÍA */}
      <section id="rd-anatomia" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía: RadioGroup, Radio y useRadioGroup()
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Cada <code className="text-[#FBBF24]">&lt;Radio /&gt;</code> lee automáticamente su estado activo y bloqueado desde el <code className="text-[#9EA2E2]">RadioGroupContext</code>; nunca hace falta repetir <code className="text-[#9EA2E2]">checked</code> ni <code className="text-[#9EA2E2]">onChange</code> en cada hijo.
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="AnatomiaRadio.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;RadioGroup /&gt;</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Contenedor <code className="text-[#9EA2E2]">role=&quot;radiogroup&quot;</code> que administra el valor activo, orientación, bloqueo grupal y háptica.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;Radio /&gt;</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Opción individual <code className="text-[#9EA2E2]">role=&quot;radio&quot;</code> identificada por <code className="text-[#9EA2E2]">value</code>, con punto animado, <code className="text-[#9EA2E2]">label</code> y <code className="text-[#9EA2E2]">description</code>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">useRadioGroup()</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Hook público que retorna el contexto activo (o <code className="text-[#9EA2E2]">null</code> fuera de un grupo) para construir controles radio propios.
            </p>
          </div>
        </div>
      </section>

      {/* 5. VARIANTES, ORIENTACIONES Y MODO CLARO/OSCURO */}
      <section id="rd-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Orientaciones, Estados Deshabilitados y Modo Claro/Oscuro
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Alterná entre <code className="text-[#FBBF24]">orientation=&quot;vertical&quot;</code> y <code className="text-[#FBBF24]">orientation=&quot;horizontal&quot;</code>, y deshabilitá opciones puntuales o el grupo completo.
          </p>
        </div>

        <ComponentPlayground
          title="Horizontal, Vertical, Deshabilitado y Superficies"
          description="Abrí la pestaña Código para copiar la configuración."
          code={codigoVariantes}
          filename="VariantesRadio.tsx"
          previewClassName="p-5 sm:p-7 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#FBBF24]">
                <Moon className="w-3.5 h-3.5" /> Modo Oscuro
              </span>
              <RadioGroup
                value={frecuencia}
                onChange={setFrecuencia}
                orientation="horizontal"
                label="Frecuencia de cobro"
              >
                <Radio value="mensual" label="Mensual" />
                <Radio value="trimestral" label="Trimestral" />
                <Radio value="anual" label="Anual (-20%)" />
              </RadioGroup>

              <RadioGroup value={metodo} onChange={setMetodo} label="Medio de pago">
                <Radio value="mp" label="Mercado Pago" description="Acreditación inmediata." />
                <Radio value="transfer" label="Transferencia bancaria" description="Sin recargo." />
                <Radio value="efectivo" label="Efectivo en recepción" disabled />
              </RadioGroup>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] p-5 border border-slate-200 space-y-5 [--color-primary:#F8FAFC] [--color-foreground:#0F172A] [--color-muted:#475569] [--color-accent:#D97706]">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
                <Sun className="w-3.5 h-3.5" /> Modo Claro (tokens CSS)
              </span>
              <RadioGroup defaultValue="si" orientation="horizontal" label="Confirmación">
                <Radio value="si" label="Sí, asistir" />
                <Radio value="no" label="Reprogramar" />
              </RadioGroup>
              <RadioGroup defaultValue="bloqueado" disabled label="Grupo bloqueado (disabled)">
                <Radio value="bloqueado" label="Plan Corporativo Activo" />
                <Radio value="otro" label="Cambio no disponible" />
              </RadioGroup>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. ESTILIZADO CON TAILWIND CSS */}
      <section id="rd-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Aplicá <code className="text-[#9EA2E2]">className</code> directamente en cada <code className="text-[#FBBF24]">&lt;Radio /&gt;</code> para convertirlo en una tarjeta seleccionable de ancho completo.
          </p>
        </div>

        <ComponentPlayground
          title="Opciones en Formato Tarjeta con className"
          description="El borde y fondo resaltan la opción activa sin perder accesibilidad nativa."
          code={codigoTailwind}
          filename="RadioTarjetasTailwind.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full max-w-lg">
            <RadioGroup
              value={turno}
              onChange={setTurno}
              label="Franja horaria preferida"
              className="w-full"
            >
              <Radio
                value="manana"
                label="Turno Mañana (08:00 – 12:00)"
                description="Grupos reducidos de hasta 6 camillas."
                className={`w-full p-3.5 rounded-xl bg-[#1A0B2E] border transition-colors ${
                  turno === 'manana' ? 'border-[#FBBF24]/60' : 'border-[#9EA2E2]/25 hover:border-[#FBBF24]/40'
                }`}
              />
              <Radio
                value="tarde"
                label="Turno Tarde (17:00 – 21:00)"
                description="Mayor variedad de horarios y niveles."
                className={`w-full p-3.5 rounded-xl bg-[#1A0B2E] border transition-colors ${
                  turno === 'tarde' ? 'border-[#FBBF24]/60' : 'border-[#9EA2E2]/25 hover:border-[#FBBF24]/40'
                }`}
              />
            </RadioGroup>
          </div>
        </ComponentPlayground>
      </section>

      {/* 7. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="rd-a11y" className="space-y-6 scroll-mt-24">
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
              <li>Elegir una sola opción entre 2 y 5 alternativas donde el usuario se beneficia de comparar todas a la vista.</li>
              <li>Planes de membresía, medios de pago o frecuencias de cobro con descripción breve por opción.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Selección múltiple o casillas independientes (usá <code className="text-rose-300">Checkbox</code>).</li>
              <li>Listas con más de 6 opciones (usá <code className="text-rose-300">SelectField</code> para ahorrar espacio vertical).</li>
              <li>Cambiar de vista o sección dentro de la misma pantalla (usá <code className="text-rose-300">Tabs</code>).</li>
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
                  <td className="p-3 font-mono text-[#FBBF24]">WAI-ARIA</td>
                  <td className="p-3"><code className="text-[#9EA2E2]">RadioGroup</code> aplica <code className="text-[#9EA2E2]">role=&quot;radiogroup&quot;</code> + <code className="text-[#9EA2E2]">aria-label</code>; cada <code className="text-[#9EA2E2]">Radio</code> aplica <code className="text-[#9EA2E2]">role=&quot;radio&quot;</code>, <code className="text-[#9EA2E2]">aria-checked</code> y <code className="text-[#9EA2E2]">aria-disabled</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Tab</td>
                  <td className="p-3">Enfoca cada opción habilitada (<code className="text-[#9EA2E2]">tabIndex=0</code>) con anillo <code className="text-[#9EA2E2]">focus-visible:ring-2</code> y omite las deshabilitadas (<code className="text-[#9EA2E2]">tabIndex=-1</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Space / Enter</td>
                  <td className="p-3">Selecciona la opción enfocada, actualiza el contexto del grupo y dispara <code className="text-[#9EA2E2]">onChange</code> + háptica ligera.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                  <td className="p-3">El punto dorado interno anima su escala con resorte Framer Motion; envolver la app en <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> desactiva la animación de escala.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="rd-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — RadioGroup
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
                  <td className="p-3 font-mono text-[#FBBF24]">children</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Elementos <code className="text-[#9EA2E2]">&lt;Radio /&gt;</code> hijos gestionados por el grupo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">value</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Valor seleccionado en modo controlado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">defaultValue</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Valor seleccionado inicialmente en modo no controlado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onChange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(val: string) =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Callback emitido al seleccionar una opción del grupo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">orientation</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;vertical&apos; | &apos;horizontal&apos;</td>
                  <td className="p-3 font-mono">&apos;vertical&apos;</td>
                  <td className="p-3">Disposición en columna (<code className="text-[#9EA2E2]">flex-col</code>) o fila con salto automático (<code className="text-[#9EA2E2]">flex-row flex-wrap</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Encabezado visual del grupo y valor automático de <code className="text-[#9EA2E2]">aria-label</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">name</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">React.useId()</td>
                  <td className="p-3">Nombre identificador compartido por el grupo en contexto.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabled</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Deshabilita todas las opciones <code className="text-[#9EA2E2]">&lt;Radio /&gt;</code> contenidas.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Activa microvibración háptica ligera al cambiar de selección.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales aplicadas al contenedor del grupo.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Radio &amp; useRadioGroup()
          </h3>
          <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
                <tr>
                  <th className="p-3">Prop / Hook</th>
                  <th className="p-3">Tipo</th>
                  <th className="p-3">Por Defecto</th>
                  <th className="p-3">Descripción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">value</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Identificador único de la opción comparado contra <code className="text-[#9EA2E2]">RadioGroup.value</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Etiqueta principal clicable de la opción.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">description</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Texto aclaratorio secundario debajo del <code className="text-[#9EA2E2]">label</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabled</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Bloquea esta opción individualmente (también hereda <code className="text-[#9EA2E2]">RadioGroup.disabled</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">id</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">React.useId()</td>
                  <td className="p-3">ID HTML para asociar el <code className="text-[#9EA2E2]">&lt;label&gt;</code> con el control <code className="text-[#9EA2E2]">role=&quot;radio&quot;</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales aplicadas al <code className="text-[#9EA2E2]">&lt;label&gt;</code> de la opción.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">useRadioGroup()</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">Context | null</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Hook que expone <code className="text-[#9EA2E2]">&#123; name, value, onChange, disabled, enableHaptics &#125;</code>; devuelve <code className="text-[#9EA2E2]">null</code> si se invoca fuera de <code className="text-[#9EA2E2]">&lt;RadioGroup /&gt;</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="RadioTypes.ts" />
        </div>
      </section>
    </div>
  );
}
