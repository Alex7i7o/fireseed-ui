/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Checkbox } from '../components/Checkbox';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  CheckSquare,
  Keyboard,
  Moon,
  Palette,
  Rocket,
  ShieldAlert,
  Sun,
  Wind,
  XCircle
} from 'lucide-react';

const codigoInstalacion = `# Incluye peerDependencies requeridas por las animaciones spring y los iconos Check/Minus:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Conectá Checkbox en modo controlado con useState (o usá defaultChecked para no controlado):
import { useState } from 'react';
import { Checkbox } from 'fireseed-ui';

export function PreferenciaRecordatorio() {
  const [activo, setActivo] = useState(true);

  return (
    <Checkbox
      checked={activo}
      onChange={setActivo}
      label="Recordatorio de clases por WhatsApp"
      description="Recibirás un aviso 2 horas antes de cada sesión agendada."
    />
  );
}`;

const codigoVariantes = `import { useState } from 'react';
import { Checkbox } from 'fireseed-ui';

export function EstadosCheckbox() {
  const [seleccionados, setSeleccionados] = useState([true, false, true]);
  const todos = seleccionados.every(Boolean);
  const alguno = seleccionados.some(Boolean) && !todos;

  const toggleTodos = (checked: boolean) => {
    setSeleccionados([checked, checked, checked]);
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Selección masiva real con estado indeterminado */}
      <div className="space-y-2.5">
        <Checkbox
          checked={todos}
          indeterminate={alguno}
          onChange={toggleTodos}
          label="Seleccionar todos los turnos"
        />
        <div className="pl-7 space-y-2">
          {['Reformer 09:00 hs', 'Reformer 11:00 hs', 'Funcional 18:00 hs'].map((turno, i) => (
            <Checkbox
              key={turno}
              size="sm"
              checked={seleccionados[i]}
              onChange={(val) =>
                setSeleccionados((prev) => prev.map((v, idx) => (idx === i ? val : v)))
              }
              label={turno}
            />
          ))}
        </div>
      </div>

      {/* Escala de tamaños y estados especiales */}
      <div className="flex flex-wrap gap-5">
        <Checkbox size="sm" defaultChecked label="Small (16px)" />
        <Checkbox size="md" defaultChecked label="Medium (20px)" />
        <Checkbox size="lg" defaultChecked label="Large (24px)" />
      </div>

      <Checkbox
        defaultChecked={false}
        label="Acepto el reglamento del estudio"
        error="Debés aceptar el reglamento para continuar."
      />
      <Checkbox disabled defaultChecked label="Opción bloqueada por el administrador" />
    </div>
  );
}`;

const codigoTailwind = `import { useState } from 'react';
import { Checkbox } from 'fireseed-ui';

export function CheckboxTarjetaTailwind() {
  const [extras, setExtras] = useState({ toalla: true, evaluacion: false });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
      <Checkbox
        checked={extras.toalla}
        onChange={(toalla) => setExtras((prev) => ({ ...prev, toalla }))}
        label="Kit de hidratación y toalla"
        description="Disponible en recepción antes de cada clase."
        className="w-full p-4 rounded-xl bg-[#1A0B2E] border border-[#FBBF24]/30 hover:border-[#FBBF24]/60 transition-colors"
      />
      <Checkbox
        checked={extras.evaluacion}
        onChange={(evaluacion) => setExtras((prev) => ({ ...prev, evaluacion }))}
        label="Evaluación postural inicial"
        description="Sesión diagnóstica de 30 min con instructor."
        className="w-full p-4 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/25 hover:border-[#9EA2E2]/50 transition-colors"
      />
    </div>
  );
}`;

const codigoTipos = `import type { CheckboxProps } from 'fireseed-ui';`;

const QUICK_NAV_ITEMS = [
  { id: 'cb-quickstart', label: 'Quick Start' },
  { id: 'cb-variantes', label: 'Estados y Temas' },
  { id: 'cb-tailwind', label: 'Tailwind CSS' },
  { id: 'cb-a11y', label: 'Uso y Accesibilidad' },
  { id: 'cb-api', label: 'API y Tipos' }
] as const;

export function CheckboxDocs() {
  const [heroChecked, setHeroChecked] = useState(true);
  const [turnos, setTurnos] = useState([true, false, true]);
  const [extras, setExtras] = useState({ toalla: true, evaluacion: false });

  const todosTurnos = turnos.every(Boolean);
  const algunTurno = turnos.some(Boolean) && !todosTurnos;

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA "EN ESTA PÁGINA" */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <CheckSquare className="w-3.5 h-3.5" />
            ÁTOMO • SELECCIÓN BOOLEANA
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Checkbox
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Casilla de verificación accesible WAI-ARIA con modo controlado o no controlado, tilde animada por resortes de Framer Motion, estado indeterminado (<code className="text-[#9EA2E2]">aria-checked=&quot;mixed&quot;</code>), validación con <code className="text-[#FBBF24]">error</code> y respuesta háptica móvil.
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
        title="Vista Previa Principal — Checkbox por Defecto"
        description="Hacé clic en la casilla o en el texto, o probá enfocarla con Tab y pulsar Space / Enter."
        code={codigoQuickStart}
        filename="PreferenciaRecordatorio.tsx"
        previewClassName="p-8 sm:p-12 bg-[#0B0217]"
      >
        <div className="px-6 py-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 shadow-xl">
          <Checkbox
            checked={heroChecked}
            onChange={setHeroChecked}
            label="Recordatorio de clases por WhatsApp"
            description="Recibirás un aviso 2 horas antes de cada sesión agendada."
          />
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="cb-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Usá <code className="text-[#FBBF24]">checked</code> + <code className="text-[#FBBF24]">onChange</code> para formularios controlados, o solo <code className="text-[#9EA2E2]">defaultChecked</code> si preferís estado interno automático.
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
            Paso 2 — Importá los estilos globales y conectá el Checkbox
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="PreferenciaRecordatorio.tsx" />
        </div>
      </section>

      {/* 4. ESTADOS, TAMAÑOS Y MODO CLARO/OSCURO */}
      <section id="cb-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Estados, Tamaños y Contraste Claro/Oscuro
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Probá el patrón real de selección masiva (<code className="text-[#FBBF24]">indeterminate</code>), las tres escalas (<code className="text-[#9EA2E2]">sm</code>, <code className="text-[#9EA2E2]">md</code>, <code className="text-[#9EA2E2]">lg</code>), el estado de error y deshabilitado.
          </p>
        </div>

        <ComponentPlayground
          title="Indeterminado Conectado, Tamaños y Temas"
          description="Marcá o desmarcá turnos individuales para ver alternar automáticamente la casilla padre."
          code={codigoVariantes}
          filename="EstadosCheckbox.tsx"
          previewClassName="flex-col items-stretch gap-5 p-5 sm:p-7 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#FBBF24]">
                <Moon className="w-3.5 h-3.5" /> Modo Oscuro
              </span>
              <div className="space-y-2.5">
                <Checkbox
                  checked={todosTurnos}
                  indeterminate={algunTurno}
                  onChange={(next) => setTurnos([next, next, next])}
                  label="Seleccionar todos los turnos"
                />
                <div className="pl-7 space-y-2 border-l border-[#9EA2E2]/15 ml-2">
                  {['Reformer 09:00 hs', 'Reformer 11:00 hs', 'Funcional 18:00 hs'].map((turno, i) => (
                    <Checkbox
                      key={turno}
                      size="sm"
                      checked={turnos[i]}
                      onChange={(val) =>
                        setTurnos((prev) => prev.map((v, idx) => (idx === i ? val : v)))
                      }
                      label={turno}
                    />
                  ))}
                </div>
              </div>
              <div className="pt-3 border-t border-[#9EA2E2]/15 space-y-3">
                <Checkbox
                  defaultChecked={false}
                  label="Acepto el reglamento del estudio"
                  error="Debés aceptar el reglamento para continuar."
                />
                <Checkbox disabled defaultChecked label="Opción bloqueada" />
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] p-5 border border-slate-200 space-y-4 [--color-primary:#F8FAFC] [--color-foreground:#0F172A] [--color-muted:#475569] [--color-accent:#D97706]">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
                <Sun className="w-3.5 h-3.5" /> Modo Claro (tokens CSS)
              </span>
              <div className="space-y-3">
                <Checkbox size="sm" defaultChecked label="Tamaño sm (16px)" />
                <Checkbox size="md" defaultChecked label="Tamaño md (20px — default)" />
                <Checkbox size="lg" defaultChecked label="Tamaño lg (24px)" />
                <Checkbox
                  defaultChecked
                  label="Notificaciones por email"
                  description="Resumen semanal de asistencias y vencimientos."
                />
              </div>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="cb-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Usá <code className="text-[#9EA2E2]">className</code> sobre el contenedor externo de <code className="text-[#FBBF24]">Checkbox</code> para transformarlo en tarjetas interactivas de ancho completo (<code className="text-[#9EA2E2]">w-full p-4 rounded-xl border</code>).
          </p>
        </div>

        <ComponentPlayground
          title="Checkbox en Formato Tarjeta con className"
          description="Ideal para extras opcionales en checkouts o pantallas de configuración."
          code={codigoTailwind}
          filename="CheckboxTarjetaTailwind.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
            <Checkbox
              checked={extras.toalla}
              onChange={(toalla) => setExtras((prev) => ({ ...prev, toalla }))}
              label="Kit de hidratación y toalla"
              description="Disponible en recepción antes de cada clase."
              className="w-full p-4 rounded-xl bg-[#1A0B2E] border border-[#FBBF24]/30 hover:border-[#FBBF24]/60 transition-colors"
            />
            <Checkbox
              checked={extras.evaluacion}
              onChange={(evaluacion) => setExtras((prev) => ({ ...prev, evaluacion }))}
              label="Evaluación postural inicial"
              description="Sesión diagnóstica de 30 min con instructor."
              className="w-full p-4 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/25 hover:border-[#9EA2E2]/50 transition-colors"
            />
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="cb-a11y" className="space-y-6 scroll-mt-24">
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
              <li>Selecciones múltiples independientes en filtros, permisos o formularios con botón Guardar.</li>
              <li>Consentimientos obligatorios (términos y condiciones) acompañados de <code className="text-emerald-300">error</code>.</li>
              <li>Selección parcial/total en tablas mediante <code className="text-emerald-300">indeterminate</code>.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Activar o desactivar una preferencia con efecto inmediato en vivo (usá <code className="text-rose-300">Switch</code>).</li>
              <li>Elegir una única opción mutuamente excluyente entre varias (usá <code className="text-rose-300">RadioGroup</code>).</li>
              <li>Listas muy largas de etiquetas con búsqueda (usá <code className="text-rose-300">MultiSelect</code>).</li>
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
                  <td className="p-3 font-mono text-[#FBBF24]">Tab</td>
                  <td className="p-3">Enfoca cada casilla habilitada (<code className="text-[#9EA2E2]">tabIndex=0</code>) con anillo <code className="text-[#9EA2E2]">focus-visible:ring-2</code>; salta casillas con <code className="text-[#9EA2E2]">disabled</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Space / Enter</td>
                  <td className="p-3">Alterna el estado marcado/desmarcado y dispara <code className="text-[#9EA2E2]">onChange</code> + háptica ligera.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">WAI-ARIA</td>
                  <td className="p-3">Expone <code className="text-[#9EA2E2]">role=&quot;checkbox&quot;</code>, <code className="text-[#9EA2E2]">aria-checked</code> (<code className="text-[#9EA2E2]">true</code> / <code className="text-[#9EA2E2]">false</code> / <code className="text-[#9EA2E2]">&quot;mixed&quot;</code>) y <code className="text-[#9EA2E2]">aria-disabled</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                  <td className="p-3">El icono interno usa resorte de Framer Motion; envolver la app en <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> elimina la escala/rotación automáticamente.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="cb-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Checkbox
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
                  <td className="p-3 font-mono text-[#FBBF24]">checked</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Control externo del estado marcado. Si se omite, el componente maneja su propio estado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">defaultChecked</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Valor inicial cuando se utiliza en modo no controlado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">indeterminate</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Muestra guion <code className="text-[#9EA2E2]">&lt;Minus /&gt;</code> y expone <code className="text-[#9EA2E2]">aria-checked=&quot;mixed&quot;</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onChange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(checked: boolean) =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Callback emitido con el nuevo valor booleano al hacer clic o pulsar Space/Enter.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Etiqueta principal clicable asociada al control.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">description</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Subtítulo descriptivo debajo del <code className="text-[#9EA2E2]">label</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">error</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Mensaje de error de validación en rojo debajo de la casilla.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabled</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Bloquea interacción y foco (<code className="text-[#9EA2E2]">tabIndex=-1</code>, <code className="text-[#9EA2E2]">opacity-40</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">size</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;sm&apos; | &apos;md&apos; | &apos;lg&apos;</td>
                  <td className="p-3 font-mono">&apos;md&apos;</td>
                  <td className="p-3">Tamaño de la caja (16px, 20px o 24px) y del icono interno.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Activa microvibración háptica ligera en dispositivos móviles compatibles.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">id</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">React.useId()</td>
                  <td className="p-3">Identificador HTML que vincula el <code className="text-[#9EA2E2]">&lt;label&gt;</code> con el control.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales aplicadas al contenedor raíz.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="CheckboxTypes.ts" />
        </div>
      </section>
    </div>
  );
}
