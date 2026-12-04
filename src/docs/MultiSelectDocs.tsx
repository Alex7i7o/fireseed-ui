/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { MultiSelect, type MultiSelectOption } from '../components/MultiSelect';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  Keyboard,
  Layers,
  ListFilter,
  Moon,
  Rocket,
  ShieldAlert,
  SlidersHorizontal,
  Sun,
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

// 2. Usá MultiSelect con opciones estándar { value, label }:
import { useState } from 'react';
import { MultiSelect, type MultiSelectOption } from 'fireseed-ui';

const disciplinas: MultiSelectOption[] = [
  { value: 'reformer', label: 'Pilates Reformer' },
  { value: 'postural', label: 'Reeducación Postural' },
  { value: 'flexibilidad', label: 'Flexibilidad & Elongación' },
  { value: 'funcional', label: 'Entrenamiento Funcional' }
];

export function SelectorDisciplinas() {
  const [selected, setSelected] = useState<string[]>(['reformer']);

  return (
    <MultiSelect
      label="Disciplinas habilitadas"
      items={disciplinas}
      selectedValues={selected}
      onChange={setSelected}
      placeholder="Buscar disciplina..."
    />
  );
}`;

const codigoEstados = `import { useState } from 'react';
import { MultiSelect } from 'fireseed-ui';

interface Instructora {
  id: string;
  nombre: string;
  especialidad: string;
}

const equipo: Instructora[] = [
  { id: '1', nombre: 'Débora Silvestri', especialidad: 'Reformer' },
  { id: '2', nombre: 'Micaela Gómez', especialidad: 'Postural' },
  { id: '3', nombre: 'Carla Benítez', especialidad: 'Flexibilidad' }
];

export function EstadosMultiSelect() {
  const [activas, setActivas] = useState<string[]>(['1', '2']);
  const [requeridas, setRequeridas] = useState<string[]>([]);

  return (
    <div className="space-y-4">
      {/* Con tipo genérico <Instructora> y extractores getValue / getLabel */}
      <MultiSelect<Instructora>
        label="Equipo asignado"
        items={equipo}
        selectedValues={activas}
        onChange={setActivas}
        getValue={(item) => item.id}
        getLabel={(item) => \`\${item.nombre} — \${item.especialidad}\`}
      />

      {/* Estado con validación de error */}
      <MultiSelect<Instructora>
        label="Instructora titular (obligatorio)"
        items={equipo}
        selectedValues={requeridas}
        onChange={setRequeridas}
        getValue={(item) => item.id}
        getLabel={(item) => item.nombre}
        error={requeridas.length === 0 ? 'Seleccioná al menos una instructora.' : undefined}
      />
    </div>
  );
}`;

const codigoTailwind = `import { useState } from 'react';
import { MultiSelect, type MultiSelectOption } from 'fireseed-ui';

const tags: MultiSelectOption[] = [
  { value: 'vip', label: 'Abono VIP' },
  { value: 'mañana', label: 'Turno Mañana' },
  { value: 'lista-espera', label: 'Lista de Espera' }
];

export function MultiSelectTailwind() {
  const [selected, setSelected] = useState<string[]>(['vip']);

  return (
    <MultiSelect
      label="Etiquetas de CRM"
      items={tags}
      selectedValues={selected}
      onChange={setSelected}
      className="max-w-md p-4 rounded-2xl bg-[#1A0B2E] border border-[#FBBF24]/30"
    />
  );
}`;

const codigoFormulario = `import { useState } from 'react';
import { MultiSelect, Button } from 'fireseed-ui';

interface Servicio {
  slug: string;
  titulo: string;
  precio: string;
}

const servicios: Servicio[] = [
  { slug: 'pack-8', titulo: 'Pack 8 Clases', precio: '$ 68.000' },
  { slug: 'pack-12', titulo: 'Pack 12 Clases', precio: '$ 92.000' },
  { slug: 'evaluacion', titulo: 'Evaluación Postural', precio: '$ 24.000' },
  { slug: 'mat', titulo: 'Pilates Mat Grupal', precio: '$ 45.000' }
];

export function FormularioServicios() {
  const [selected, setSelected] = useState<string[]>(['pack-8']);
  const [submitted, setSubmitted] = useState(false);

  const error =
    submitted && selected.length === 0
      ? 'Elegí al menos un servicio antes de guardar.'
      : undefined;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="space-y-4"
    >
      <MultiSelect<Servicio>
        label="Servicios incluidos en el plan"
        items={servicios}
        selectedValues={selected}
        onChange={(vals) => {
          setSelected(vals);
          if (vals.length > 0) setSubmitted(false);
        }}
        getValue={(s) => s.slug}
        getLabel={(s) => \`\${s.titulo} (\${s.precio})\`}
        error={error}
      />

      <div className="flex items-center justify-between gap-3">
        <Button type="button" variant="ghost" size="sm" onClick={() => setSelected([])}>
          Limpiar ({selected.length})
        </Button>
        <Button type="submit" variant="solid" size="sm">
          Guardar Plan
        </Button>
      </div>
    </form>
  );
}`;

const codigoTipos = `import type {
  MultiSelectProps,  // Propiedades genéricas <T = MultiSelectOption>
  MultiSelectOption  // { value: string; label: string; description?: string }
} from 'fireseed-ui';`;

const QUICK_NAV_ITEMS = [
  { id: 'ms-quickstart', label: 'Quick Start' },
  { id: 'ms-variantes', label: 'Estados y Genéricos' },
  { id: 'ms-tailwind', label: 'Tailwind CSS' },
  { id: 'ms-integracion', label: 'Formulario Real' },
  { id: 'ms-uso', label: 'Cuándo Usar' },
  { id: 'ms-a11y', label: 'Accesibilidad' },
  { id: 'ms-api', label: 'API y Tipos' }
] as const;

const DISCIPLINAS: MultiSelectOption[] = [
  { value: 'reformer', label: 'Pilates Reformer' },
  { value: 'postural', label: 'Reeducación Postural' },
  { value: 'flexibilidad', label: 'Flexibilidad & Elongación' },
  { value: 'funcional', label: 'Entrenamiento Funcional' }
];

interface Instructora {
  id: string;
  nombre: string;
  especialidad: string;
}

const EQUIPO: Instructora[] = [
  { id: '1', nombre: 'Débora Silvestri', especialidad: 'Reformer' },
  { id: '2', nombre: 'Micaela Gómez', especialidad: 'Postural' },
  { id: '3', nombre: 'Carla Benítez', especialidad: 'Flexibilidad' },
  { id: '4', nombre: 'Agustín Rivas', especialidad: 'Funcional' }
];

const TAGS_CRM: MultiSelectOption[] = [
  { value: 'vip', label: 'Abono VIP' },
  { value: 'manana', label: 'Turno Mañana' },
  { value: 'espera', label: 'Lista de Espera' },
  { value: 'nuevo', label: 'Nuevo Ingreso' }
];

interface Servicio {
  slug: string;
  titulo: string;
  precio: string;
}

const SERVICIOS: Servicio[] = [
  { slug: 'pack-8', titulo: 'Pack 8 Clases', precio: '$ 68.000' },
  { slug: 'pack-12', titulo: 'Pack 12 Clases', precio: '$ 92.000' },
  { slug: 'evaluacion', titulo: 'Evaluación Postural', precio: '$ 24.000' },
  { slug: 'mat', titulo: 'Pilates Mat Grupal', precio: '$ 45.000' }
];

export function MultiSelectDocs() {
  const [heroSelected, setHeroSelected] = useState<string[]>(['reformer']);
  const [teamSelected, setTeamSelected] = useState<string[]>(['1', '2']);
  const [errorSelected, setErrorSelected] = useState<string[]>([]);
  const [lightSelected, setLightSelected] = useState<string[]>(['reformer', 'postural']);
  const [twSelected, setTwSelected] = useState<string[]>(['vip']);
  const [formSelected, setFormSelected] = useState<string[]>(['pack-8']);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const formError =
    formSubmitted && formSelected.length === 0
      ? 'Elegí al menos un servicio antes de guardar.'
      : undefined;

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA EN ESTA PÁGINA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <ListFilter className="w-3.5 h-3.5" />
            MOLÉCULA • SELECTOR MÚLTIPLE
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          MultiSelect
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Combobox de selección múltiple genérico (<code className="text-[#FBBF24]">&lt;T&gt;</code>) con búsqueda instantánea en cliente, chips descartables, cierre automático al hacer clic fuera y feedback háptico opcional.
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
        description="Escribí para filtrar las disciplinas, seleccioná varias opciones o eliminá chips con la cruz."
        code={codigoQuickStart}
        filename="SelectorDisciplinas.tsx"
        previewClassName="p-8 sm:p-10 bg-[#0B0217] min-h-[260px] items-start"
      >
        <div className="w-full max-w-md">
          <MultiSelect
            label="Disciplinas habilitadas"
            items={DISCIPLINAS}
            selectedValues={heroSelected}
            onChange={setHeroSelected}
            placeholder="Buscar disciplina..."
          />
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN & QUICK START */}
      <section id="ms-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Totalmente controlado vía <code className="text-[#FBBF24]">selectedValues</code> y <code className="text-[#FBBF24]">onChange</code>; funciona directamente con objetos <code className="text-[#9EA2E2]">{'{ value, label }'}</code> o con modelos propios usando <code className="text-[#9EA2E2]">getValue</code> / <code className="text-[#9EA2E2]">getLabel</code>.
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
            Paso 2 — Importá los estilos y conectá el estado
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="SelectorDisciplinas.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES, GENÉRICOS Y CONTRASTE */}
      <section id="ms-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Genéricos, Validación y Superficies
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Usá tipos propios sin transformar arrays previamente, activá bordes de validación con <code className="text-[#FBBF24]">error</code> y encapsulá el control en un contenedor oscuro si tu layout base es claro.
          </p>
        </div>

        <ComponentPlayground
          title="Modelo Genérico <T>, Estado de Error y Contraste"
          description="El campo de la izquierda adapta objetos Instructora; el derecho muestra validación activa y encapsulado en superficie clara."
          code={codigoEstados}
          filename="EstadosMultiSelect.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217] min-h-[280px] items-start"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-4">
              <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#FBBF24]">
                  <Moon className="w-3.5 h-3.5" /> Modo Oscuro
                </span>
                <span className="text-[10px] font-mono text-[#9EA2E2]/70">Genérico + Error</span>
              </div>
              <MultiSelect<Instructora>
                label="Equipo asignado"
                items={EQUIPO}
                selectedValues={teamSelected}
                onChange={setTeamSelected}
                getValue={(item) => item.id}
                getLabel={(item) => `${item.nombre} — ${item.especialidad}`}
              />
              <MultiSelect<Instructora>
                label="Instructora titular (obligatorio)"
                items={EQUIPO}
                selectedValues={errorSelected}
                onChange={setErrorSelected}
                getValue={(item) => item.id}
                getLabel={(item) => item.nombre}
                error={errorSelected.length === 0 ? 'Seleccioná al menos una instructora.' : undefined}
              />
            </div>

            <div className="rounded-2xl bg-[#FFF6DF] p-5 border border-[#120524]/15 space-y-4">
              <div className="flex items-center justify-between border-b border-[#120524]/10 pb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#120524]">
                  <Sun className="w-3.5 h-3.5" /> Superficie Clara
                </span>
                <span className="text-[10px] font-mono text-[#120524]/60">Panel oscuro aislado</span>
              </div>
              <div className="p-4 rounded-xl bg-[#120524] shadow-lg">
                <MultiSelect
                  label="Especialidades visibles"
                  items={DISCIPLINAS}
                  selectedValues={lightSelected}
                  onChange={setLightSelected}
                />
              </div>
              <p className="text-[11px] text-[#120524]/70 leading-relaxed">
                El dropdown flotante usa <code className="font-mono text-[#1A0B2E]">bg-[#180a2b]</code> y texto claro; en pantallas de tema claro, alojalo dentro de una tarjeta oscura para preservar contraste AA.
              </p>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="ms-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Pasá <code className="text-[#9EA2E2]">className</code> para controlar ancho máximo (<code className="text-[#9EA2E2]">max-w-md</code>), tarjeta contenedora o espaciado vertical; las clases se fusionan con <code className="text-[#9EA2E2]">cn()</code> sin perder posicionamiento <code className="text-[#9EA2E2]">relative</code> para el menú desplegable.
          </p>
        </div>

        <ComponentPlayground
          title="Contenedor estilizado con Tailwind"
          description="Envuelve el selector en una superficie editorial con borde dorado usando solo className."
          code={codigoTailwind}
          filename="MultiSelectTailwind.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217] min-h-[240px] items-start"
        >
          <MultiSelect
            label="Etiquetas de CRM"
            items={TAGS_CRM}
            selectedValues={twSelected}
            onChange={setTwSelected}
            className="max-w-md p-4 rounded-2xl bg-[#1A0B2E] border border-[#FBBF24]/30"
          />
        </ComponentPlayground>
      </section>

      {/* 6. INTEGRACIÓN REAL */}
      <section id="ms-integracion" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-[#FBBF24]" />
            Integración Real: Formulario con Validación
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Limpiá la selección y presioná <strong>Guardar Plan</strong> para validar el estado <code className="text-[#FBBF24]">error</code> en vivo dentro de un formulario controlado.
          </p>
        </div>

        <ComponentPlayground
          title="Formulario Controlado con Reset y Validación"
          description="Muestra el resumen de slugs seleccionados y dispara validación si intentás enviar vacío."
          code={codigoFormulario}
          filename="FormularioServicios.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217] min-h-[280px] items-start"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setFormSubmitted(true);
            }}
            className="w-full max-w-lg space-y-4 p-5 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20"
          >
            <MultiSelect<Servicio>
              label="Servicios incluidos en el plan"
              items={SERVICIOS}
              selectedValues={formSelected}
              onChange={(vals) => {
                setFormSelected(vals);
                if (vals.length > 0) setFormSubmitted(false);
              }}
              getValue={(s) => s.slug}
              getLabel={(s) => `${s.titulo} (${s.precio})`}
              error={formError}
            />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#9EA2E2]/15">
              <span className="text-xs font-mono text-[#9EA2E2]">
                IDs activos: {formSelected.length > 0 ? formSelected.join(', ') : 'ninguno'}
              </span>
              <div className="flex items-center gap-2">
                <Button type="button" variant="ghost" size="sm" onClick={() => setFormSelected([])}>
                  Limpiar ({formSelected.length})
                </Button>
                <Button type="submit" variant="solid" size="sm">
                  Guardar Plan
                </Button>
              </div>
            </div>

            {formSubmitted && formSelected.length > 0 && (
              <p className="text-xs text-emerald-400 font-medium">
                Plan guardado con {formSelected.length} servicio(s) seleccionado(s).
              </p>
            )}
          </form>
        </ComponentPlayground>
      </section>

      {/* 7. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="ms-uso" className="space-y-4 scroll-mt-24">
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
              <li>Asignar múltiples etiquetas, instructoras, roles o servicios en un mismo campo.</li>
              <li>Listas de 5 a 150 elementos donde el buscador acelera la selección.</li>
              <li>Datos con estructuras arbitrarias usando <code className="text-emerald-300">getValue</code> y <code className="text-emerald-300">getLabel</code>.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Selección única obligatoria (usá <code className="text-rose-300">SelectField</code> o <code className="text-rose-300">Radio</code>).</li>
              <li>Menos de 4 opciones siempre visibles (una lista de <code className="text-rose-300">Checkbox</code> ahorra clics).</li>
              <li>Catálogos remotos de miles de registros con paginación en servidor (el filtrado es 100% en memoria sobre <code className="text-rose-300">items</code>).</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="ms-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Tecla / Comportamiento</th>
                <th className="p-3">Detalle en Implementación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Tab / Focus</td>
                <td className="p-3">Enfocar el input abre automáticamente la lista desplegable y activa el anillo <code className="text-[#9EA2E2]">focus-within:ring-2</code>; cada chip expone un <code className="text-[#9EA2E2]">&lt;button type=&quot;button&quot;&gt;</code> para eliminarse.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Click Outside</td>
                <td className="p-3">Un listener global de <code className="text-[#9EA2E2]">mousedown</code> cierra el menú automáticamente al hacer clic fuera del componente.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Área Táctil y Scroll</td>
                <td className="p-3">Altura mínima táctil de <code className="text-[#9EA2E2]">44px</code> y <code className="text-[#9EA2E2]">overscroll-contain</code> en el menú para evitar que el scroll se propague a la página.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Sin animaciones de desplazamiento brusco: el dropdown aparece instantáneamente y solo aplica transiciones CSS sutiles de color y borde.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 8. REFERENCIA COMPLETA DE API + TIPOS EXPORTADOS */}
      <section id="ms-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — MultiSelect&lt;T&gt;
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
                  <td className="p-3 font-mono text-[#9EA2E2]">T[]</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Arreglo completo de elementos disponibles para filtrar y seleccionar.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">selectedValues</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string[]</td>
                  <td className="p-3 font-mono">[]</td>
                  <td className="p-3">IDs seleccionados actualmente (controlado por el componente padre).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onChange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(values: string[]) =&gt; void</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Callback disparado al marcar, desmarcar o quitar un chip.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">getValue</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(item: T) =&gt; string</td>
                  <td className="p-3 font-mono">(item) =&gt; item.value</td>
                  <td className="p-3">Extractor de clave única cuando <code className="text-[#9EA2E2]">T</code> difiere de <code className="text-[#9EA2E2]">MultiSelectOption</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">getLabel</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(item: T) =&gt; string</td>
                  <td className="p-3 font-mono">(item) =&gt; item.label</td>
                  <td className="p-3">Extractor del texto visible en chips, opciones y filtro de búsqueda.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">placeholder</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;Buscar y seleccionar...&apos;</td>
                  <td className="p-3">Placeholder mostrado en el input cuando no hay chips seleccionados.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Etiqueta superior en mayúsculas asociada al campo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">error</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Mensaje de error mostrado al pie y borde rojo en el contenedor.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales sobre el wrapper raíz (<code className="text-[#9EA2E2]">tailwind-merge</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Habilita microvibración háptica ligera en dispositivos móviles compatibles.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Interfaz — MultiSelectOption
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
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Valor único almacenado en <code className="text-[#9EA2E2]">selectedValues</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Texto visible en la lista desplegable y chips seleccionados.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">description</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Campo descriptivo opcional disponible en el contrato de datos base.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="MultiSelectTypes.ts" />
        </div>
      </section>
    </div>
  );
}
