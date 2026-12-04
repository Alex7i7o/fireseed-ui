/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { DatePicker } from '../components/DatePicker';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CalendarRange,
  CheckCircle2,
  Keyboard,
  Layers,
  Rocket,
  ShieldAlert,
  Wind,
  XCircle
} from 'lucide-react';

const QUICK_NAV_ITEMS = [
  { id: 'dp-quickstart', label: 'Quick Start' },
  { id: 'dp-estados', label: 'Estados y Receta' },
  { id: 'dp-tailwind', label: 'Tailwind CSS' },
  { id: 'dp-uso', label: 'Cuándo Usar' },
  { id: 'dp-a11y', label: 'Accesibilidad' },
  { id: 'dp-api', label: 'API & Tipos' }
];

const codigoInstalacion = `# Incluye peerDependencies requeridas por las animaciones y los iconos:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una vez:
import 'fireseed-ui/style.css';

// 2. Usá DatePicker en modo controlado o no controlado (defaultValue):
import { useState } from 'react';
import { DatePicker } from 'fireseed-ui';

export function SelectorTurno() {
  const [fecha, setFecha] = useState<Date | null>(new Date());

  return (
    <div className="w-full max-w-xs">
      <DatePicker
        label="Fecha de Reserva"
        value={fecha}
        onChange={setFecha}
        placeholder="Seleccionar fecha..."
      />
    </div>
  );
}`;

const codigoEstadosYReceta = `import { useState } from 'react';
import { DatePicker } from 'fireseed-ui';

export function FormularioReservaFecha() {
  const hoy = new Date();
  const limiteMax = new Date(hoy.getFullYear(), hoy.getMonth() + 1, hoy.getDate());
  const [fecha, setFecha] = useState<Date | null>(null);
  const [error, setError] = useState<string | undefined>(undefined);

  const handleSelect = (nuevaFecha: Date) => {
    setFecha(nuevaFecha);
    setError(undefined);
  };

  return (
    <div className="space-y-4 w-full max-w-xs">
      {/* Controlado con rango minDate / maxDate y validación */}
      <DatePicker
        label="Turno Disponible (próximos 30 días)"
        value={fecha}
        onChange={handleSelect}
        minDate={hoy}
        maxDate={limiteMax}
        error={error}
        placeholder="Elegí un día habilitado..."
      />

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => (!fecha ? setError('Debés seleccionar una fecha.') : setError(undefined))}
          className="px-3 py-1.5 rounded-lg bg-[#FBBF24] text-[#120524] text-xs font-bold cursor-pointer"
        >
          Validar
        </button>
        {fecha && (
          <button
            type="button"
            onClick={() => setFecha(null)}
            className="px-3 py-1.5 rounded-lg bg-[#241142] text-[#9EA2E2] text-xs font-medium cursor-pointer"
          >
            Limpiar
          </button>
        )}
      </div>

      {/* Estado deshabilitado */}
      <DatePicker
        label="Fecha Bloqueada"
        defaultValue={hoy}
        disabled
      />
    </div>
  );
}`;

const codigoTailwind = `import { DatePicker } from 'fireseed-ui';

export function DatePickerConTailwind() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
      {/* Ancho acotado y espaciado custom en el contenedor */}
      <DatePicker
        label="Inicio de Contrato"
        placeholder="dd/mm/aaaa"
        className="max-w-xs"
      />

      {/* Integración full-width dentro de una tarjeta */}
      <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#FBBF24]/25">
        <DatePicker
          label="Vencimiento"
          defaultValue={new Date()}
          enableHaptics={false}
          className="w-full"
        />
      </div>
    </div>
  );
}`;

const codigoTipos = `import type { DatePickerProps } from 'fireseed-ui';

// Ejemplo de wrapper tipado para formularios:
export type CampoFechaProps = Pick<
  DatePickerProps,
  'value' | 'onChange' | 'minDate' | 'maxDate' | 'error' | 'disabled'
> & {
  titulo: string;
};`;

export function DatePickerDocs() {
  const [heroFecha, setHeroFecha] = useState<Date | null>(new Date());

  const hoy = new Date();
  const limiteMax = new Date(hoy.getFullYear(), hoy.getMonth() + 1, hoy.getDate());
  const [recetaFecha, setRecetaFecha] = useState<Date | null>(null);
  const [recetaError, setRecetaError] = useState<string | undefined>(undefined);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA COMPACTA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <CalendarRange className="w-3.5 h-3.5" />
            MOLÉCULA • SELECTOR DESPLEGABLE DE FECHAS
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          DatePicker
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Campo de formulario con popover flotante que compone internamente <code className="text-[#FBBF24]">Calendar</code> en modo simple. Formatea la fecha en formato localizado <code className="text-[#9EA2E2]">dd/mm/aaaa</code> (<code className="text-[#9EA2E2]">es-AR</code>), soporta restricciones de rango, validación visual y cierre automático al hacer clic afuera.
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
        title="Probalo ahora — Selector de Fecha por Defecto"
        description="Hacé clic en el campo para desplegar el calendario animado, elegir una fecha o cerrarlo tocando fuera."
        code={codigoQuickStart}
        filename="SelectorTurno.tsx"
        previewClassName="p-8 min-h-[440px] items-start justify-center bg-[#0B0217]"
      >
        <div className="w-full max-w-xs space-y-2">
          <DatePicker
            label="Fecha de Reserva"
            value={heroFecha}
            onChange={setHeroFecha}
            placeholder="Seleccionar fecha..."
          />
          <p className="text-[11px] font-mono text-[#9EA2E2]/75">
            Seleccionada: {heroFecha ? heroFecha.toLocaleDateString('es-AR') : 'Ninguna'}
          </p>
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN & QUICK START */}
      <section id="dp-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Instalación de dependencias y configuración mínima para integrar <code className="text-[#FBBF24]">DatePicker</code> en tu formulario React.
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
            Paso 2 — Importá los estilos globales y montá el selector
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="SelectorTurno.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES / ESTADOS + RECETA CONTROLADA */}
      <section id="dp-estados" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Estados y Receta Controlada con Validación
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Combiná <code className="text-[#FBBF24]">value</code>, <code className="text-[#FBBF24]">minDate</code>, <code className="text-[#FBBF24]">maxDate</code> y <code className="text-[#FBBF24]">error</code> para acotar turnos válidos y mostrar retroalimentación inmediata. En modo controlado, incluí tu propio botón de limpieza si necesitás volver a <code className="text-[#9EA2E2]">null</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Rango Acotado, Error y Estado Deshabilitado"
          description="Probá pulsar Validar sin elegir fecha, seleccioná un día dentro de los próximos 30 días o comprobá el bloqueo de disabled."
          code={codigoEstadosYReceta}
          filename="FormularioReservaFecha.tsx"
          previewClassName="p-6 sm:p-8 min-h-[460px] items-start justify-center bg-[#0B0217]"
        >
          <div className="w-full max-w-xs space-y-5">
            <DatePicker
              label="Turno Disponible (próximos 30 días)"
              value={recetaFecha}
              onChange={(nueva) => {
                setRecetaFecha(nueva);
                setRecetaError(undefined);
              }}
              minDate={hoy}
              maxDate={limiteMax}
              error={recetaError}
              placeholder="Elegí un día habilitado..."
            />

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  !recetaFecha
                    ? setRecetaError('Debés seleccionar una fecha.')
                    : setRecetaError(undefined)
                }
                className="px-3 py-1.5 rounded-lg bg-[#FBBF24] text-[#120524] text-xs font-bold hover:brightness-105 transition cursor-pointer"
              >
                Validar
              </button>
              {recetaFecha && (
                <button
                  type="button"
                  onClick={() => setRecetaFecha(null)}
                  className="px-3 py-1.5 rounded-lg bg-[#241142] border border-[#9EA2E2]/25 text-[#9EA2E2] hover:text-[#FFF6DF] text-xs font-medium transition cursor-pointer"
                >
                  Limpiar estado
                </button>
              )}
            </div>

            <DatePicker
              label="Fecha Bloqueada (disabled)"
              defaultValue={hoy}
              disabled
            />
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="dp-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            La prop <code className="text-[#9EA2E2]">className</code> se fusiona mediante <code className="text-[#9EA2E2]">cn()</code> (<code className="text-[#9EA2E2]">tailwind-merge</code>) en el contenedor raíz <code className="text-[#9EA2E2]">relative flex flex-col w-full</code>, permitiéndote ajustar ancho (<code className="text-[#FBBF24]">max-w-xs</code>, <code className="text-[#FBBF24]">w-64</code>), márgenes o disposición en grids sin romper el posicionamiento del popover (<code className="text-[#9EA2E2]">z-50</code>).
          </p>
        </div>

        <ComponentPlayground
          title="Layout Responsivo con Clases Tailwind"
          description="El selector hereda tokens del tema activo (bg-primary, text-accent, text-foreground) y se adapta al ancho de su columna."
          code={codigoTailwind}
          filename="DatePickerConTailwind.tsx"
          previewClassName="p-6 sm:p-8 min-h-[420px] items-start justify-center bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg">
            <DatePicker
              label="Inicio de Contrato"
              placeholder="dd/mm/aaaa"
              className="max-w-xs"
            />
            <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#FBBF24]/25">
              <DatePicker
                label="Vencimiento"
                defaultValue={hoy}
                enableHaptics={false}
                className="w-full"
              />
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="dp-uso" className="space-y-4 scroll-mt-24">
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
              <li>Agendar turnos, vencimientos, fechas de entrega o filtros de reportes dentro de formularios compactos.</li>
              <li>Casos donde necesitás acotar días habilitados con <code className="text-emerald-300">minDate</code> y <code className="text-emerald-300">maxDate</code>.</li>
              <li>Mantener la misma experiencia visual y háptica del componente <code className="text-emerald-300">Calendar</code> sin ocupar altura fija.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Selección de rangos de fechas (inicio + fin) o múltiples días: usá <code className="text-rose-300">Calendar</code> directamente en modo rango.</li>
              <li>Fechas de nacimiento muy lejanas (ej. 1965), donde navegar mes a mes es más lento que un input numérico segmentado.</li>
              <li>Contenedores con <code className="text-rose-300">overflow-hidden</code> estricto que recorten el popover flotante desplegado hacia abajo.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="dp-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Interacción / Comportamiento</th>
                <th className="p-3">Detalle en DatePicker</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Clic exterior (mousedown)</td>
                <td className="p-3">Cierra automáticamente el popover flotante al detectar interacción fuera de <code className="text-[#9EA2E2]">containerRef</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Botón limpiar (X)</td>
                <td className="p-3">Renderizado como <code className="text-[#9EA2E2]">&lt;button type=&quot;button&quot;&gt;</code> con <code className="text-[#9EA2E2]">stopPropagation()</code> para evitar enviar formularios ni reabrir el popover.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Navegación en Calendar</td>
                <td className="p-3">Los botones de mes y cada día del calendario interno son botones nativos enfocables vía <code className="text-[#9EA2E2]">Tab</code> y activables con <code className="text-[#9EA2E2]">Enter</code> / <code className="text-[#9EA2E2]">Space</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">El popover usa <code className="text-[#9EA2E2]">framer-motion</code> (transición corta de 160ms). Al envolver tu app con <code className="text-[#9EA2E2]">MotionConfig reducedMotion=&quot;user&quot;</code>, las traslaciones se suprimen automáticamente.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS TYPESCRIPT */}
      <section id="dp-api" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — DatePicker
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
                  <td className="p-3 font-mono text-[#FBBF24]">value</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">Date | null</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Fecha seleccionada en modo controlado. Al omitirla, el componente administra su propio estado interno.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">defaultValue</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">Date | null</td>
                  <td className="p-3 font-mono">null</td>
                  <td className="p-3">Valor inicial en modo no controlado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onChange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(date: Date) =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Callback disparado al confirmar una fecha en el calendario (el popover se cierra automáticamente). Nota: el botón interno X limpia solo estado no controlado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Etiqueta superior en mayúsculas mostrada sobre el campo gatillador.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">placeholder</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;Seleccionar fecha...&apos;</td>
                  <td className="p-3">Texto guía mostrado cuando no hay ninguna fecha seleccionada.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">minDate</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">Date</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Fecha mínima habilitada para selección dentro del calendario desplegable.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">maxDate</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">Date</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Fecha máxima habilitada para selección dentro del calendario desplegable.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabled</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Deshabilita la apertura del popover, atenúa el campo y oculta el botón de limpieza.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">error</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Resalta el borde del campo en rojo (<code className="text-[#9EA2E2]">border-rose-500</code>) y muestra el mensaje de validación debajo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases utilitarias adicionales de Tailwind aplicadas al contenedor raíz.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Activa vibración háptica ligera en dispositivos compatibles al abrir, elegir o limpiar fecha.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="DatePickerTypes.ts" />
        </div>
      </section>
    </div>
  );
}
