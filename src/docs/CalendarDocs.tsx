/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Calendar } from '../components/Calendar';
import type { CalendarEvent, DateRange } from '../components/Calendar';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  XCircle,
  Flame,
  Keyboard,
  Layers,
  Rocket,
  ShieldAlert,
  Sparkles,
  Wand2
} from 'lucide-react';

// ==============================================================================
// CONSTANTES DE NAVEGACIÓN Y SNIPPETS COPIABLES (100% COMPILABLES)
// ==============================================================================

const QUICK_NAV_ITEMS = [
  { id: 'cal-quickstart', label: 'Quick Start' },
  { id: 'cal-anatomia', label: 'Anatomía' },
  { id: 'cal-modos', label: 'Modos de Selección' },
  { id: 'cal-eventos', label: 'Eventos y Límites' },
  { id: 'cal-tailwind', label: 'Tailwind CSS' },
  { id: 'cal-uso', label: 'Cuándo Usar' },
  { id: 'cal-a11y', label: 'Accesibilidad' },
  { id: 'cal-api', label: 'API y Tipos' }
] as const;

const codigoInstalacion = `# Incluye peerDependencies requeridas por transiciones y controles:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Renderizá un calendario controlado en modo selección individual:
import { useState } from 'react';
import { Calendar } from 'fireseed-ui';

export function SelectorTurno() {
  const [fecha, setFecha] = useState<Date | null>(new Date());

  return (
    <div className="flex flex-col items-center gap-4">
      <Calendar
        mode="single"
        selected={fecha}
        onSelect={setFecha}
        locale="es"
      />
      <p className="text-xs text-[#FFF6DF]/80">
        Fecha elegida:{' '}
        <strong className="text-[#FBBF24]">
          {fecha ? fecha.toLocaleDateString('es-AR') : 'Ninguna'}
        </strong>
      </p>
    </div>
  );
}`;

const codigoAnatomia = `import { Calendar } from 'fireseed-ui';
import type { CalendarEvent, DateRange } from 'fireseed-ui';

// Calendar es un componente autocontenido compuesto por 3 zonas internas:
// 1. Cabecera: Mes/Año localizados + botón opcional "Hoy" (showTodayButton) + flechas de mes
// 2. Cabecera semanal: 7 columnas comenzando en Lunes (Lu..Do o Mo..Su según locale)
// 3. Grilla animada (35 o 42 celdas): celdas táctiles >= 36px/40px + bandas de rango + hasta 3 dots de eventos

<Calendar
  mode="single"             // 'single' | 'range' | 'multiple'
  selected={fecha}
  onSelect={setFecha}
  events={eventosAgenda}    // Puntos de color por fecha (máx. 3 dots visibles por celda)
  minDate={new Date()}      // Bloquea fechas anteriores con tachado y cursor-not-allowed
  showTodayButton={true}
  enableHaptics={true}
/>`;

const codigoRange = `import { useState } from 'react';
import { Calendar } from 'fireseed-ui';
import type { DateRange } from 'fireseed-ui';

export function DemoRango() {
  const hoy = new Date();
  const [rango, setRango] = useState<DateRange>({
    start: new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + 2),
    end: new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + 7)
  });

  return (
    <Calendar
      mode="range"
      selectedRange={rango}
      onSelectRange={setRango}
      locale="es"
    />
  );
}`;

const codigoMultiple = `import { useState } from 'react';
import { Calendar } from 'fireseed-ui';

export function DemoMultiple() {
  const hoy = new Date();
  const [fechas, setFechas] = useState<Date[]>([
    new Date(hoy.getFullYear(), hoy.getMonth(), 5),
    new Date(hoy.getFullYear(), hoy.getMonth(), 12),
    new Date(hoy.getFullYear(), hoy.getMonth(), 19)
  ]);

  return (
    <Calendar
      mode="multiple"
      selectedDates={fechas}
      onSelectMultiple={setFechas}
      locale="es"
    />
  );
}`;

const codigoEventos = `import { useState } from 'react';
import { Calendar } from 'fireseed-ui';
import type { CalendarEvent } from 'fireseed-ui';

const EVENTOS_AGENDA: CalendarEvent[] = [
  { date: '2026-11-10', title: 'Pilates Reformer — 18:00hs', color: '#FBBF24' },
  { date: '2026-11-15', title: 'Reeducación Postural — 10:00hs', color: '#10B981' },
  { date: '2026-11-15', title: 'Entrenamiento Funcional — 19:30hs', color: '#EC4899' },
  { date: '2026-11-22', title: 'Sesión Privada — 16:00hs', color: '#8B5CF6' }
];

export function DemoEventosYRestricciones() {
  const [selected, setSelected] = useState<Date | null>(new Date(2026, 10, 15));

  return (
    <Calendar
      mode="single"
      selected={selected}
      onSelect={setSelected}
      events={EVENTOS_AGENDA}
      disabledDates={(date) => date.getDay() === 0} // Deshabilita domingos
      locale="es"
    />
  );
}`;

const codigoTailwind = `import { useState } from 'react';
import { Calendar } from 'fireseed-ui';

export function CalendarioEstilizado() {
  const [fecha, setFecha] = useState<Date | null>(new Date());

  return (
    <Calendar
      mode="single"
      selected={fecha}
      onSelect={setFecha}
      className="max-w-md bg-[#1A0B2E] border-[#FBBF24]/35 shadow-[0_0_35px_rgba(251,191,36,0.12)] rounded-3xl p-6"
    />
  );
}`;

const codigoTipos = `import type {
  CalendarProps,
  CalendarSelectionMode, // 'single' | 'range' | 'multiple'
  CalendarEvent,         // { date: Date | string; title?: string; color?: string }
  DateRange              // { start?: Date | null; end?: Date | null }
} from 'fireseed-ui';`;

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function CalendarDocs() {
  const today = new Date();

  // Demo 1: Single (Hero)
  const [singleDate, setSingleDate] = useState<Date | null>(today);

  // Demo 2: Range
  const [range, setRange] = useState<DateRange>({
    start: new Date(today.getFullYear(), today.getMonth(), Math.min(today.getDate() + 2, 26)),
    end: new Date(today.getFullYear(), today.getMonth(), Math.min(today.getDate() + 7, 28))
  });

  // Demo 3: Multiple
  const [multipleDates, setMultipleDates] = useState<Date[]>([
    new Date(today.getFullYear(), today.getMonth(), 5),
    new Date(today.getFullYear(), today.getMonth(), 12),
    new Date(today.getFullYear(), today.getMonth(), 19)
  ]);

  // Demo 4: Events + Locale + Disabled Sundays
  const [eventDate, setEventDate] = useState<Date | null>(
    new Date(today.getFullYear(), today.getMonth(), 15)
  );
  const [demoLocale, setDemoLocale] = useState<'es' | 'en'>('es');
  const [blockSundays, setBlockSundays] = useState(true);

  const sampleEvents: CalendarEvent[] = [
    {
      date: new Date(today.getFullYear(), today.getMonth(), 10),
      title: 'Pilates Reformer — 18:00hs',
      color: '#FBBF24'
    },
    {
      date: new Date(today.getFullYear(), today.getMonth(), 15),
      title: 'Reeducación Postural (RPG) — 10:00hs',
      color: '#10B981'
    },
    {
      date: new Date(today.getFullYear(), today.getMonth(), 15),
      title: 'Entrenamiento Funcional — 19:30hs',
      color: '#EC4899'
    },
    {
      date: new Date(today.getFullYear(), today.getMonth(), 22),
      title: 'Sesión Privada de Instructor — 16:00hs',
      color: '#8B5CF6'
    }
  ];

  const activeDayEvents = sampleEvents.filter((ev) => {
    const d = ev.date instanceof Date ? ev.date : new Date(ev.date);
    return (
      eventDate &&
      d.getFullYear() === eventDate.getFullYear() &&
      d.getMonth() === eventDate.getMonth() &&
      d.getDate() === eventDate.getDate()
    );
  });

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* ==================================================================== */}
      {/* 1. ENCABEZADO DE IDENTIDAD + ÍNDICE COMPACTO                         */}
      {/* ==================================================================== */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <CalendarIcon className="w-3.5 h-3.5" />
            MOLÉCULA • SELECTOR DE FECHAS &amp; AGENDA
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Calendar
        </h1>

        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Cuadrícula mensual interactiva construida sobre la API nativa <code className="text-[#FBBF24]">Date</code> (0 dependencias pesadas de fechas). Soporta selección <strong>individual</strong>, <strong>rango continuo</strong> y <strong>múltiple</strong>, marcadores de eventos con puntos de color, límites <code className="text-[#9EA2E2]">minDate / maxDate / disabledDates</code>, localización <code className="text-[#9EA2E2]">es / en</code> y feedback háptico móvil.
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
      {/* 2. HERO PLAYGROUND (MODO SINGLE POR DEFECTO)                         */}
      {/* ==================================================================== */}
      <div className="space-y-4">
        <ComponentPlayground
          title="Probalo ahora — Selección Individual (mode='single')"
          description="Navegá entre meses con transición animada, volvé a hoy con un clic o elegí cualquier día de la cuadrícula:"
          code={codigoQuickStart}
          filename="SelectorTurno.tsx"
          previewClassName="flex-col gap-4 py-8 bg-[#0B0217]"
        >
          <Calendar
            mode="single"
            selected={singleDate}
            onSelect={setSingleDate}
            locale="es"
          />
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#241142]/80 border border-[#9EA2E2]/20 text-xs">
            <span className="text-[#9EA2E2]">Fecha seleccionada:</span>
            <span className="font-mono font-bold text-[#FBBF24]">
              {singleDate
                ? singleDate.toLocaleDateString('es-AR', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })
                : 'Ninguna'}
            </span>
          </div>
        </ComponentPlayground>
      </div>

      {/* ==================================================================== */}
      {/* 3. INSTALACIÓN Y QUICK START (VISIBLE DIRECTO)                       */}
      {/* ==================================================================== */}
      <section id="cal-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Uso en 10 Segundos
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            No requiere <code className="text-[#9EA2E2]">date-fns</code>, <code className="text-[#9EA2E2]">dayjs</code> ni <code className="text-[#9EA2E2]">moment</code>. Solo instalá el paquete con sus peer dependencies e importá los estilos:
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
            Paso 2 — Importá los estilos globales y conectá tu estado Date
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="SelectorTurno.tsx" />
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4. ANATOMÍA INTERNA                                                  */}
      {/* ==================================================================== */}
      <section id="cal-anatomia" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía y Control de Mes
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">Calendar</code> gestiona internamente el mes visible (o podés controlarlo externamente con <code className="text-[#9EA2E2]">currentMonth</code> + <code className="text-[#9EA2E2]">onMonthChange</code> para sincronizar llamadas a tu API mensual).
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="AnatomiaCalendar.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Cabecera de Navegación</span>
            <p className="text-[#FFF6DF]/75">
              Muestra mes/año localizados, botón rápido <code className="text-[#9EA2E2]">Hoy</code> opcional y flechas anterior/siguiente con dirección de deslizamiento.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Semana Lunes → Domingo</span>
            <p className="text-[#FFF6DF]/75">
              Grilla fija de 7 columnas empezando en Lunes, con fin de semana destacado en acento dorado sutil y días de relleno navegables al clic.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Celdas Touch-First</span>
            <p className="text-[#FFF6DF]/75">
              Cada día garantiza <code className="text-[#9EA2E2]">min-w-[36px] sm:min-w-[40px]</code>, resalta el día actual con borde dorado y dibuja hasta 3 indicadores de eventos.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 5. MODOS DE SELECCIÓN: RANGE Y MULTIPLE                              */}
      {/* ==================================================================== */}
      <section id="cal-modos" className="space-y-6 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#FBBF24]" />
            Modos de Selección: Rango y Múltiple
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Además del modo <code className="text-[#FBBF24]">single</code> del Hero, alterná <code className="text-[#FBBF24]">mode</code> a <code className="text-[#9EA2E2]">&apos;range&apos;</code> para intervalos continuos o <code className="text-[#9EA2E2]">&apos;multiple&apos;</code> para fechas discontinuas (ej. días sueltos de clases o feriados).
          </p>
        </div>

        {/* Modo Rango */}
        <ComponentPlayground
          title="Modo Rango Continuo (mode='range')"
          description="El primer clic define el inicio y el segundo cierra el intervalo (si elegís una fecha anterior, ordena start/end automáticamente):"
          code={codigoRange}
          filename="DateRangeDemo.tsx"
          previewClassName="flex-col gap-4 py-8 bg-[#0B0217]"
        >
          <Calendar
            mode="range"
            selectedRange={range}
            onSelectRange={setRange}
            locale="es"
          />
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs bg-[#241142]/80 px-4 py-2 rounded-xl border border-[#9EA2E2]/20">
            <div>
              <span className="text-[#9EA2E2]">Desde: </span>
              <span className="font-mono font-bold text-[#FBBF24]">
                {range.start ? range.start.toLocaleDateString('es-AR') : '—'}
              </span>
            </div>
            <span className="text-[#9EA2E2] font-mono">→</span>
            <div>
              <span className="text-[#9EA2E2]">Hasta: </span>
              <span className="font-mono font-bold text-[#FBBF24]">
                {range.end ? range.end.toLocaleDateString('es-AR') : '—'}
              </span>
            </div>
          </div>
        </ComponentPlayground>

        {/* Modo Múltiple */}
        <ComponentPlayground
          title="Modo Selección Múltiple (mode='multiple')"
          description="Hacé clic en varios días para agregarlos o quitarlos del arreglo selectedDates (ideal para packs de clases o disponibilidad):"
          code={codigoMultiple}
          filename="MultipleDatesDemo.tsx"
          previewClassName="flex-col gap-4 py-8 bg-[#0B0217]"
        >
          <Calendar
            mode="multiple"
            selectedDates={multipleDates}
            onSelectMultiple={setMultipleDates}
            locale="es"
          />
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-md text-xs bg-[#241142]/80 px-4 py-2.5 rounded-xl border border-[#9EA2E2]/20">
            <span className="text-[#9EA2E2]">
              {multipleDates.length} {multipleDates.length === 1 ? 'día elegido' : 'días elegidos'}:
            </span>
            {multipleDates.length === 0 ? (
              <span className="font-mono text-[#FFF6DF]/60">Ninguno</span>
            ) : (
              multipleDates
                .slice()
                .sort((a, b) => a.getTime() - b.getTime())
                .map((d) => (
                  <span
                    key={d.toISOString()}
                    className="px-2 py-0.5 rounded-md bg-[#120524] border border-[#FBBF24]/30 font-mono text-[11px] text-[#FBBF24]"
                  >
                    {d.toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit' })}
                  </span>
                ))
            )}
          </div>
        </ComponentPlayground>
      </section>

      {/* ==================================================================== */}
      {/* 5B. EVENTOS, LOCALE Y RESTRICCIONES                                  */}
      {/* ==================================================================== */}
      <section id="cal-eventos" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Flame className="w-5 h-5 text-[#FBBF24]" />
            Eventos en Agenda, Restricciones e Idioma
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Inyectá <code className="text-[#FBBF24]">events</code> con fecha en formato <code className="text-[#9EA2E2]">Date</code> o <code className="text-[#9EA2E2]">&apos;YYYY-MM-DD&apos;</code>, bloqueá días no laborables con <code className="text-[#FBBF24]">disabledDates</code> y cambiá <code className="text-[#FBBF24]">locale</code> en vivo.
          </p>
        </div>

        <ComponentPlayground
          title="Calendario con Eventos y Bloqueo de Domingos"
          description="Tocá el día 10, 15 o 22 para inspeccionar las clases agendadas. Probá alternar el idioma y el bloqueo de domingos:"
          code={codigoEventos}
          filename="EventsCalendarDemo.tsx"
          previewClassName="flex-col gap-5 py-8 bg-[#0B0217]"
        >
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs">
            <div className="flex items-center gap-1 bg-[#120524] p-1 rounded-xl border border-[#9EA2E2]/20">
              {(['es', 'en'] as const).map((loc) => (
                <button
                  key={loc}
                  type="button"
                  onClick={() => setDemoLocale(loc)}
                  className={`px-2.5 py-1 rounded-lg font-mono font-semibold uppercase transition-colors cursor-pointer ${
                    demoLocale === loc
                      ? 'bg-[#FBBF24] text-[#120524]'
                      : 'text-[#9EA2E2] hover:text-[#FFF6DF]'
                  }`}
                >
                  {loc}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setBlockSundays((v) => !v)}
              className={`px-3 py-1.5 rounded-xl font-mono text-[11px] border transition-colors cursor-pointer ${
                blockSundays
                  ? 'bg-[#FBBF24]/15 text-[#FBBF24] border-[#FBBF24]/40'
                  : 'bg-[#120524] text-[#9EA2E2] border-[#9EA2E2]/20'
              }`}
            >
              Domingos: {blockSundays ? 'Bloqueados' : 'Habilitados'}
            </button>
          </div>

          <Calendar
            mode="single"
            selected={eventDate}
            onSelect={setEventDate}
            events={sampleEvents}
            disabledDates={blockSundays ? (d) => d.getDay() === 0 : undefined}
            locale={demoLocale}
          />

          <div className="w-full max-w-sm rounded-xl p-4 bg-[#1A0B2E] border border-[#9EA2E2]/20 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#FFF6DF] flex items-center gap-1.5">
                <CalendarIcon className="w-3.5 h-3.5 text-[#FBBF24]" />
                Citas para el {eventDate?.toLocaleDateString('es-AR')}:
              </span>
              <Badge variant="solid" size="sm">
                {activeDayEvents.length} eventos
              </Badge>
            </div>

            {activeDayEvents.length === 0 ? (
              <p className="text-xs text-[#9EA2E2]/65 italic">
                No hay clases programadas para esta fecha.
              </p>
            ) : (
              <div className="space-y-2">
                {activeDayEvents.map((ev, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-2 rounded-lg bg-[#120524]/80 border border-[#9EA2E2]/15 text-xs"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: ev.color || '#FBBF24' }}
                    />
                    <span className="text-[#FFF6DF] font-medium">{ev.title}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </ComponentPlayground>
      </section>

      {/* ==================================================================== */}
      {/* 6. ESTILIZADO CON TAILWIND CSS                                       */}
      {/* ==================================================================== */}
      <section id="cal-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS (<code className="text-[#FBBF24]">className</code>)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            El contenedor raíz fusiona clases con <code className="text-[#FBBF24]">cn()</code> (<code className="text-[#9EA2E2]">tailwind-merge</code>), permitiendo ajustar ancho máximo, padding, fondo y sombras sin conflictos de especificidad.
          </p>
        </div>

        <CodeBlock code={codigoTailwind} language="tsx" filename="CalendarioEstilizado.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Tokens Semánticos</span>
            <p className="text-[#FFF6DF]/75">
              Consume automáticamente <code className="text-[#9EA2E2]">bg-primary</code>, <code className="text-[#9EA2E2]">text-accent</code> y <code className="text-[#9EA2E2]">text-foreground</code> del tema multi-empresa activo.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Ancho Flexible</span>
            <p className="text-[#FFF6DF]/75">
              Por defecto usa <code className="text-[#9EA2E2]">max-w-[350px] sm:max-w-[370px]</code>; pasá <code className="text-[#9EA2E2]">max-w-full</code> para expandir dentro de columnas de dashboard.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Color por Evento</span>
            <p className="text-[#FFF6DF]/75">
              Cada item de <code className="text-[#9EA2E2]">events</code> acepta <code className="text-[#9EA2E2]">color</code> CSS; cuando el día está seleccionado, los dots contrastan automáticamente con el fondo dorado.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 7. CUÁNDO USAR / CUÁNDO NO USAR + ACCESIBILIDAD                      */}
      {/* ==================================================================== */}
      <section id="cal-uso" className="space-y-4 scroll-mt-24">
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
              <li>Agendas visibles en pantalla para reservar turnos, consultar clases o filtrar reportes por rango.</li>
              <li>Selección de fechas múltiples no contiguas (ej. elegir 3 días sueltos en un mes).</li>
              <li>Vistas donde ver el contexto completo del mes (fines de semana, disponibilidad y puntos de eventos) acelera la decisión.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Campos compactos dentro de formularios donde el calendario debe desplegarse bajo demanda (usá <code className="text-rose-300">DatePicker</code>).</li>
              <li>Fechas muy lejanas como fecha de nacimiento (navegar mes a mes varias décadas genera fricción; preferí inputs numéricos o selectores de año).</li>
              <li>Grillas horarias minuto a minuto tipo Google Calendar por recurso/camilla.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="cal-a11y" className="space-y-4 scroll-mt-24">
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
                <td className="p-3 font-mono text-[#FBBF24]">Tab / Shift + Tab</td>
                <td className="p-3">Navega por los botones nativos de cabecera (&quot;Hoy&quot;, &quot;Mes anterior&quot;, &quot;Mes siguiente&quot;) y cada celda de día habilitada (los días deshabilitados llevan atributo HTML <code className="text-[#9EA2E2]">disabled</code> y se omiten del foco).</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Enter / Space</td>
                <td className="p-3">Activa el botón de mes o selecciona el día enfocado según el modo activo (<code className="text-[#9EA2E2]">single</code>, <code className="text-[#9EA2E2]">range</code> o <code className="text-[#9EA2E2]">multiple</code>).</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Etiquetas ARIA</td>
                <td className="p-3">Los navegadores mensuales exponen <code className="text-[#9EA2E2]">aria-label=&quot;Mes anterior&quot;</code> y <code className="text-[#9EA2E2]">aria-label=&quot;Mes siguiente&quot;</code>; el botón rápido expone <code className="text-[#9EA2E2]">title=&quot;Ir a hoy&quot;</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">La transición horizontal entre meses (<code className="text-[#9EA2E2]">x: ±20px</code>, 180ms) respeta <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> de Framer Motion para eliminar el desplazamiento lateral cuando el usuario solicita movimiento reducido.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 8. REFERENCIA COMPLETA DE API (18 PROPS REALES + INTERFACES + TIPOS) */}
      {/* ==================================================================== */}
      <section id="cal-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Calendar (18 props)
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
                  <td className="p-3 font-mono text-[#FBBF24]">mode</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;single&apos; | &apos;range&apos; | &apos;multiple&apos;</td>
                  <td className="p-3 font-mono">&apos;single&apos;</td>
                  <td className="p-3">Define el comportamiento de selección al hacer clic en los días.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">selected</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">Date | null</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Fecha seleccionada activa cuando <code className="text-[#9EA2E2]">mode=&quot;single&quot;</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onSelect</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(date: Date) =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Callback disparado al seleccionar un día habilitado en modo <code className="text-[#9EA2E2]">single</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">selectedRange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">DateRange</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Objeto <code className="text-[#9EA2E2]">{'{ start?: Date | null; end?: Date | null }'}</code> activo en modo <code className="text-[#9EA2E2]">range</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onSelectRange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(range: DateRange) =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Callback emitido al iniciar o cerrar un intervalo en modo <code className="text-[#9EA2E2]">range</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">selectedDates</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">Date[]</td>
                  <td className="p-3 font-mono">[]</td>
                  <td className="p-3">Arreglo de fechas seleccionadas cuando <code className="text-[#9EA2E2]">mode=&quot;multiple&quot;</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onSelectMultiple</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(dates: Date[]) =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Callback emitido con la nueva lista de fechas al alternar un día en modo <code className="text-[#9EA2E2]">multiple</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">minDate</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">Date</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Fecha mínima seleccionable (días anteriores quedan deshabilitados y tachados).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">maxDate</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">Date</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Fecha máxima seleccionable (días posteriores quedan deshabilitados).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabledDates</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">((date: Date) =&gt; boolean) | Date[]</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Función predicado (ej. bloquear domingos) o arreglo explícito de fechas bloqueadas.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">events</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">CalendarEvent[]</td>
                  <td className="p-3 font-mono">[]</td>
                  <td className="p-3">Lista de eventos a señalar con puntos de color (hasta 3 puntos visibles por celda).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">initialMonth</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">Date</td>
                  <td className="p-3 font-mono">selected || hoy</td>
                  <td className="p-3">Mes inicial mostrado cuando el componente gestiona la navegación de mes de forma interna.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">currentMonth</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">Date</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Control externo del mes visible (útil para sincronizar cargas de agenda con backend).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onMonthChange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(month: Date) =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Callback invocado al pulsar mes anterior/siguiente, &quot;Hoy&quot; o un día de otro mes.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">locale</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;es&apos; | &apos;en&apos;</td>
                  <td className="p-3 font-mono">&apos;es&apos;</td>
                  <td className="p-3">Idioma de los nombres de meses y abreviaturas de días de la semana.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">showTodayButton</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Muestra u oculta el botón rápido &quot;Hoy&quot; en la cabecera del calendario.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Dispara vibración ligera al seleccionar/navegar y advertencia al tocar fechas bloqueadas.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales fusionadas con <code className="text-[#9EA2E2]">cn()</code> en el contenedor raíz.</td>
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
            Importá las interfaces de eventos y rangos directamente desde <code className="text-[#FBBF24]">fireseed-ui</code>:
          </p>
          <CodeBlock code={codigoTipos} language="tsx" filename="TypesImport.ts" />
        </div>
      </section>
    </div>
  );
}
