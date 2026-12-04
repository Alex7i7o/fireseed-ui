/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { SelectField, type SelectOption } from '../components/SelectField';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  ChevronDownSquare,
  Keyboard,
  Layers,
  Moon,
  Palette,
  Rocket,
  ShieldAlert,
  Sun,
  XCircle
} from 'lucide-react';

const QUICK_NAV = [
  { id: 'sf-quickstart', label: 'Quick Start' },
  { id: 'sf-anatomia', label: 'Anatomía' },
  { id: 'sf-variantes', label: 'Estados y Temas' },
  { id: 'sf-tailwind', label: 'Tailwind CSS' },
  { id: 'sf-recetas', label: 'Integración' },
  { id: 'sf-a11y', label: 'Uso y A11y' },
  { id: 'sf-api', label: 'API y Tipos' }
] as const;

const PLANES: SelectOption[] = [
  { value: 'starter', label: 'Plan Starter — 4 clases/mes' },
  { value: 'pro', label: 'Plan Pro — 8 clases/mes' },
  { value: 'unlimited', label: 'Membresía Full Reformer' },
  { value: 'vip', label: 'VIP Privado (Sin cupo)', disabled: true }
];

const SUCURSALES: SelectOption[] = [
  { value: 'palermo', label: 'Sede Palermo' },
  { value: 'belgrano', label: 'Sede Belgrano' },
  { value: 'recoleta', label: 'Sede Recoleta' }
];

const codigoInstalacion = `# Incluye peerDependencies requeridas por el menú animado y los íconos:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya las tiene instaladas:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. Importá los estilos globales una sola vez (main.tsx / App.tsx):
import 'fireseed-ui/style.css';

// 2. Definí tus opciones y pasalas a SelectField:
import { useState } from 'react';
import { SelectField, type SelectOption } from 'fireseed-ui';

const PLANES: SelectOption[] = [
  { value: 'starter', label: 'Plan Starter — 4 clases/mes' },
  { value: 'pro', label: 'Plan Pro — 8 clases/mes' },
  { value: 'unlimited', label: 'Membresía Full Reformer' }
];

export function SelectorPlan() {
  const [plan, setPlan] = useState('pro');

  return (
    <SelectField
      label="Plan de suscripción"
      options={PLANES}
      value={plan}
      onChange={setPlan}
      helperText="Podés cambiar de plan en cualquier momento."
    />
  );
}`;

const codigoAnatomia = `import { SelectField } from 'fireseed-ui';

{/* Árbol interno administrado automáticamente por SelectField */}
<SelectField
  id="sede-turno"            // Vincula <label htmlFor> con el trigger role="combobox"
  name="sede"                // Inserta <input type="hidden" name="sede" value={selectedValue} />
  label="Sede de atención"   // Etiqueta superior opcional
  options={[
    { value: 'palermo', label: 'Sede Palermo' },
    { value: 'vip', label: 'Sede Norte (Cerrada)', disabled: true }
  ]}
  defaultValue="palermo"     // Modo no controlado (o usá value + onChange para controlado)
  placeholder="Seleccionar..."
  enableHaptics={true}       // Feedback táctil al abrir y elegir
/>`;

const codigoEstados = `import { SelectField, type SelectOption } from 'fireseed-ui';

const OPCIONES: SelectOption[] = [
  { value: 'palermo', label: 'Sede Palermo' },
  { value: 'belgrano', label: 'Sede Belgrano' },
  { value: 'cerrada', label: 'Sede Centro (Completa)', disabled: true }
];

export function EstadosSelect() {
  return (
    <div className="space-y-4 w-full max-w-sm">
      <SelectField
        label="Con opción deshabilitada"
        options={OPCIONES}
        placeholder="Elegí una sede..."
        helperText="Las opciones con disabled: true no son seleccionables."
      />
      <SelectField
        label="Estado de error"
        options={OPCIONES}
        error="Debés seleccionar una sede antes de continuar."
      />
      <SelectField
        label="Select deshabilitado"
        options={OPCIONES}
        defaultValue="palermo"
        disabled
      />
    </div>
  );
}`;

const codigoTailwind = `import { SelectField } from 'fireseed-ui';

export function SelectTailwind() {
  return (
    <SelectField
      label="Sede destacada"
      options={[
        { value: 'palermo', label: 'Sede Palermo' },
        { value: 'belgrano', label: 'Sede Belgrano' }
      ]}
      defaultValue="palermo"
      containerClassName="max-w-xs"
      className="rounded-full border-[#FBBF24]/40 bg-[#1A0B2E] text-[#FFF6DF]"
    />
  );
}`;

const codigoReceta = `import { useState } from 'react';
import { SelectField, type SelectOption } from 'fireseed-ui';

const SEDES: SelectOption[] = [
  { value: 'palermo', label: 'Sede Palermo' },
  { value: 'belgrano', label: 'Sede Belgrano' },
  { value: 'recoleta', label: 'Sede Recoleta' }
];

export function FiltroControlado() {
  const [sede, setSede] = useState('palermo');

  return (
    <div className="space-y-3 w-full max-w-sm">
      <SelectField
        label="Filtrar agenda por sede"
        name="sede_id"
        options={SEDES}
        value={sede}
        onChange={setSede}
      />
      <p className="text-xs font-mono text-[#9EA2E2]">
        Valor sincronizado: <strong className="text-[#FBBF24]">{sede}</strong>
      </p>
    </div>
  );
}`;

const codigoTipos = `import type { SelectFieldProps, SelectOption } from 'fireseed-ui';

const opciones: SelectOption[] = [
  { value: 'reformer', label: 'Pilates Reformer' },
  { value: 'mat', label: 'Pilates Mat', disabled: false }
];

type SelectorProps = Pick<SelectFieldProps, 'options' | 'value' | 'onChange' | 'error'>;`;

export function SelectFieldDocs() {
  const [heroPlan, setHeroPlan] = useState('pro');
  const [sede, setSede] = useState('palermo');

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA EN ESTA PÁGINA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <ChevronDownSquare className="w-3.5 h-3.5" />
            ÁTOMO • SELECTOR DESPLEGABLE
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          SelectField
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Selector desplegable personalizado con menú flotante animado por Framer Motion, cierre automático con clic externo o tecla <code className="text-[#FBBF24]">Escape</code>, soporte controlado/no controlado e <code className="text-[#FBBF24]">&lt;input type=&quot;hidden&quot;&gt;</code> nativo para formularios HTML.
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
        title="Vista Previa Principal — Selector de Plan"
        description="Hacé clic o usá Enter/Space para desplegar el listbox; incluimos una opción deshabilitada para probar su bloqueo."
        code={codigoQuickStart}
        filename="SelectorPlan.tsx"
        previewClassName="p-8 sm:p-12 pb-28 flex items-start justify-center bg-[#0B0217]"
      >
        <div className="w-full max-w-sm">
          <SelectField
            label="Plan de suscripción"
            options={PLANES}
            value={heroPlan}
            onChange={setHeroPlan}
            helperText="Podés cambiar de plan en cualquier momento."
          />
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="sf-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Configurá un arreglo de <code className="text-[#FBBF24]">SelectOption</code> y pasalo a <code className="text-[#FBBF24]">SelectField</code>.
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
            Paso 2 — Importá los estilos y renderizá el selector
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="SelectorPlan.tsx" />
        </div>
      </section>

      {/* 4. ANATOMÍA */}
      <section id="sf-anatomia" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía del Componente
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">SelectField</code> coordina un disparador <code className="text-[#9EA2E2]">role=&quot;combobox&quot;</code>, un panel flotante <code className="text-[#9EA2E2]">role=&quot;listbox&quot;</code> con <code className="text-[#9EA2E2]">AnimatePresence</code> y un campo oculto opcional para envíos <code className="text-[#9EA2E2]">FormData</code>.
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="AnatomiaSelectField.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Controlado o Libre</code>
            <p className="text-[#FFF6DF]/75">Si pasás <code className="text-[#9EA2E2]">value</code> funciona en modo controlado; si solo pasás <code className="text-[#9EA2E2]">defaultValue</code> gestiona su propio estado interno.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Soporte FormData</code>
            <p className="text-[#FFF6DF]/75">Cuando definís <code className="text-[#9EA2E2]">name</code>, renderiza un <code className="text-[#9EA2E2]">&lt;input type=&quot;hidden&quot;&gt;</code> sincronizado con el valor actual.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Opciones disabled</code>
            <p className="text-[#FFF6DF]/75">Cada ítem de <code className="text-[#9EA2E2]">options</code> puede incluir <code className="text-[#9EA2E2]">disabled: true</code> para mostrarse atenuado e ignorar clics.</p>
          </div>
        </div>
      </section>

      {/* 5. ESTADOS Y MODO OSCURO / CLARO */}
      <section id="sf-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Estados y Comparativa de Superficies
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Estados normal, con error, deshabilitado y personalización del disparador sobre superficie clara.
          </p>
        </div>

        <ComponentPlayground
          title="Estados del Selector en Modo Oscuro y Modo Claro"
          description="El panel desplegable conserva vidrio oscuro con alto contraste; el disparador se adapta libremente con className."
          code={codigoEstados}
          filename="EstadosSelect.tsx"
          previewClassName="p-5 sm:p-7 pb-24 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-4">
              <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#FBBF24]">
                  <Moon className="w-3.5 h-3.5" /> Modo Oscuro
                </span>
              </div>
              <SelectField
                label="Con error"
                options={SUCURSALES}
                placeholder="Elegí una sede..."
                error="Debés seleccionar una sede antes de continuar."
              />
              <SelectField
                label="Deshabilitado"
                options={SUCURSALES}
                defaultValue="palermo"
                disabled
              />
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] text-slate-900 p-5 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-slate-800">
                  <Sun className="w-3.5 h-3.5" /> Modo Claro (vía className)
                </span>
              </div>
              <SelectField
                label="Sede disponible"
                options={SUCURSALES}
                defaultValue="belgrano"
                containerClassName="[&_label]:text-slate-700 [&_p]:text-slate-500"
                className="bg-slate-50 text-slate-900 border-slate-300 [&>span]:text-slate-900 [&_svg]:text-slate-500"
                helperText="Trigger estilizado para temas claros."
              />
              <SelectField
                label="Deshabilitado"
                options={SUCURSALES}
                defaultValue="recoleta"
                containerClassName="[&_label]:text-slate-700"
                className="bg-slate-100 text-slate-500 border-slate-200 [&>span]:text-slate-500"
                disabled
              />
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. ESTILIZADO CON TAILWIND CSS */}
      <section id="sf-tailwind" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Estilizado con Tailwind CSS (<code className="text-[#FBBF24]">className</code> y <code className="text-[#FBBF24]">containerClassName</code>)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Combiná <code className="text-[#FBBF24]">containerClassName</code> para controlar ancho o márgenes externos y <code className="text-[#FBBF24]">className</code> para personalizar bordes, radio y fondo del botón disparador.
          </p>
        </div>

        <ComponentPlayground
          title="Personalización del Disparador"
          code={codigoTailwind}
          filename="SelectTailwind.tsx"
          previewClassName="p-8 pb-24 bg-[#0B0217]"
        >
          <SelectField
            label="Sede destacada"
            options={SUCURSALES}
            defaultValue="palermo"
            containerClassName="max-w-xs"
            className="rounded-full border-[#FBBF24]/40 bg-[#1A0B2E] text-[#FFF6DF]"
          />
        </ComponentPlayground>
      </section>

      {/* 7. INTEGRACIÓN REAL */}
      <section id="sf-recetas" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Integración Real: Estado Controlado + Formulario Nativo
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            A diferencia de un <code className="text-[#9EA2E2]">&lt;select&gt;</code> nativo, <code className="text-[#FBBF24]">onChange</code> recibe directamente el <code className="text-[#9EA2E2]">value: string</code> elegido (no un evento sintético).
          </p>
        </div>

        <ComponentPlayground
          title="Sincronización Directa con useState"
          code={codigoReceta}
          filename="FiltroControlado.tsx"
          previewClassName="p-8 pb-24 bg-[#0B0217]"
        >
          <div className="space-y-3 w-full max-w-sm">
            <SelectField
              label="Filtrar agenda por sede"
              name="sede_id"
              options={SUCURSALES}
              value={sede}
              onChange={setSede}
            />
            <div className="flex items-center justify-between px-3.5 py-2 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/20 text-xs font-mono">
              <span className="text-[#9EA2E2]">Valor activo:</span>
              <span className="text-[#FBBF24] font-bold">{sede}</span>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 8. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="sf-a11y" className="space-y-6 scroll-mt-24">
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
                <li>Listas de 4 a 20 opciones mutuamente excluyentes donde buscás estética consistente entre navegadores.</li>
                <li>Formularios que envían datos por <code className="text-emerald-300">FormData</code> usando la prop <code className="text-emerald-300">name</code>.</li>
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
              <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
                <XCircle className="w-4 h-4" /> No usar para
              </h3>
              <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
                <li>Selección múltiple o listas con buscador (usá <code className="text-rose-300">MultiSelect</code>).</li>
                <li>Solo 2 o 3 opciones muy cortas visibles a la vez (preferí <code className="text-rose-300">RadioGroup</code> o <code className="text-rose-300">Tabs</code>).</li>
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
                  <th className="p-3">Tecla / Atributo</th>
                  <th className="p-3">Comportamiento Real</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Tab</td>
                  <td className="p-3">Enfoca el disparador (<code className="text-[#9EA2E2]">tabIndex=0</code>; <code className="text-[#9EA2E2]">-1</code> si está deshabilitado).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Enter / Space</td>
                  <td className="p-3">Abre o cierra el desplegable desde el disparador enfocado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Escape / Clic externo</td>
                  <td className="p-3">Cierra inmediatamente el menú abierto.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Roles ARIA</td>
                  <td className="p-3">Aplica <code className="text-[#9EA2E2]">role=&quot;combobox&quot;</code>, <code className="text-[#9EA2E2]">aria-expanded</code>, <code className="text-[#9EA2E2]">aria-haspopup=&quot;listbox&quot;</code>, <code className="text-[#9EA2E2]">role=&quot;listbox&quot;</code> y <code className="text-[#9EA2E2]">role=&quot;option&quot;</code> con <code className="text-[#9EA2E2]">aria-selected</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                  <td className="p-3">Bajo <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code>, la apertura del listbox y rotación del chevron omiten el desplazamiento spring.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. REFERENCIA COMPLETA DE API Y TIPOS */}
      <section id="sf-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — SelectField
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
                  <td className="p-3 font-mono text-[#FBBF24]">options</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">SelectOption[]</td>
                  <td className="p-3 font-mono">[]</td>
                  <td className="p-3">Lista obligatoria de opciones mostradas en el menú desplegable.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Etiqueta superior vinculada al combobox.</td>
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
                  <td className="p-3 font-mono">&apos;&apos;</td>
                  <td className="p-3">Valor inicial cuando se usa en modo no controlado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onChange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(value: string) =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Callback disparado al seleccionar una opción habilitada.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">placeholder</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;Seleccionar...&apos;</td>
                  <td className="p-3">Texto mostrado cuando no existe ninguna opción seleccionada.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">error</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Mensaje de error en rosa; reemplaza <code className="text-[#9EA2E2]">helperText</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">helperText</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Texto auxiliar inferior visible cuando no hay error.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabled</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Impide abrir el desplegable o modificar la selección.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">name</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Renderiza un <code className="text-[#9EA2E2]">&lt;input type=&quot;hidden&quot;&gt;</code> con el valor actual para formularios HTML.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">id</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">slug(label)</td>
                  <td className="p-3">Identificador explícito del combobox y su etiqueta.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Activa vibración táctil ligera al abrir y elegir opción.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">containerClassName</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind aplicadas al contenedor externo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind aplicadas al gatillador combobox.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Interfaz — SelectOption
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
                  <td className="p-3 font-mono text-[#FBBF24]">value</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Identificador único de la opción devuelto por <code className="text-[#9EA2E2]">onChange</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Texto visible dentro de la lista y en el disparador seleccionado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabled</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Si es <code className="text-[#9EA2E2]">true</code>, bloquea la selección de esa opción individual.</td>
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
