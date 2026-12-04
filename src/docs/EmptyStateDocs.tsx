/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { EmptyState } from '../components/EmptyState';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { InputField } from '../components/InputField';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CalendarX,
  CheckCircle2,
  Inbox,
  Keyboard,
  Layers,
  Moon,
  Plus,
  RotateCcw,
  Rocket,
  Search,
  SearchX,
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

// 2. Renderizá el estado vacío (el ícono Inbox es el default si no pasás icon):
import { EmptyState, Button } from 'fireseed-ui';
import { CalendarX, Plus } from 'lucide-react';

export function SinTurnos() {
  return (
    <EmptyState
      icon={<CalendarX className="w-7 h-7" />}
      title="No tienes turnos agendados"
      description="Explora las clases disponibles de esta semana y reservá tu camilla de Pilates Reformer."
      action={
        <Button variant="solid" leftIcon={<Plus className="w-4 h-4" />}>
          Reservar Primer Turno
        </Button>
      }
    />
  );
}`;

const codigoVariantes = `import { EmptyState, Button } from 'fireseed-ui';
import { SearchX, Plus } from 'lucide-react';

export function VariantesEmptyState() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Default minimalista (usa el ícono Inbox automático sin acción) */}
      <EmptyState
        title="Bandeja al día"
        description="No tenés notificaciones pendientes por revisar en este momento."
      />

      {/* Búsqueda sin coincidencias con CTA */}
      <EmptyState
        icon={<SearchX className="w-7 h-7" />}
        title="Sin resultados"
        description="Probá ajustando las palabras clave o creando un nuevo registro."
        action={
          <Button variant="outline" size="sm" leftIcon={<Plus className="w-4 h-4" />}>
            Crear registro
          </Button>
        }
      />
    </div>
  );
}`;

const codigoTailwind = `import { EmptyState, Button } from 'fireseed-ui';
import { CalendarX, Plus } from 'lucide-react';

export function EmptyStateTailwind() {
  return (
    <EmptyState
      icon={<CalendarX className="w-7 h-7 text-[#FBBF24]" />}
      title="Agenda libre para mañana"
      description="Habilitá nuevos horarios o duplicá la grilla de la semana anterior."
      action={
        <Button variant="glow" size="sm" leftIcon={<Plus className="w-4 h-4" />}>
          Crear Grilla
        </Button>
      }
      className="max-w-none w-full bg-[#1A0B2E] border-solid border-[#FBBF24]/30 py-8"
    />
  );
}`;

const codigoIntegracion = `import { useState } from 'react';
import { EmptyState, InputField, Button } from 'fireseed-ui';
import { Search, SearchX, RotateCcw } from 'lucide-react';

const CLASES = [
  { id: '1', nombre: 'Pilates Reformer Inicial', horario: '09:00 hs' },
  { id: '2', nombre: 'Reformer Intermedio', horario: '11:00 hs' },
  { id: '3', nombre: 'Elongación & Postura', horario: '18:30 hs' }
];

export function BuscadorClases() {
  const [query, setQuery] = useState('spinning');

  const resultados = CLASES.filter((c) =>
    c.nombre.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="space-y-4">
      <InputField
        label="Buscar clase"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Ej. Reformer, Postura..."
        leftIcon={<Search className="w-4 h-4" />}
      />

      {resultados.length > 0 ? (
        <ul className="space-y-2">
          {resultados.map((clase) => (
            <li
              key={clase.id}
              className="flex items-center justify-between p-3.5 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/20 text-sm"
            >
              <span className="font-medium text-[#FFF6DF]">{clase.nombre}</span>
              <span className="font-mono text-xs text-[#FBBF24]">{clase.horario}</span>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          icon={<SearchX className="w-7 h-7" />}
          title={\`Sin clases para "\${query}"\`}
          description="No encontramos horarios con ese criterio. Limpiá la búsqueda para volver a ver la grilla completa."
          action={
            <Button
              variant="solid"
              size="sm"
              leftIcon={<RotateCcw className="w-4 h-4" />}
              onClick={() => setQuery('')}
            >
              Limpiar búsqueda
            </Button>
          }
        />
      )}
    </div>
  );
}`;

const codigoTipos = `import type { EmptyStateProps } from 'fireseed-ui';

// Ejemplo de preset reutilizable para listas vacías en tu app:
export const emptyListPreset: Pick<EmptyStateProps, 'title' | 'description'> = {
  title: 'Todavía no hay registros',
  description: 'Creá el primer elemento para comenzar a operar.'
};`;

const QUICK_NAV_ITEMS = [
  { id: 'es-quickstart', label: 'Quick Start' },
  { id: 'es-variantes', label: 'Estados y Temas' },
  { id: 'es-tailwind', label: 'Tailwind CSS' },
  { id: 'es-integracion', label: 'Lista Filtrable' },
  { id: 'es-uso', label: 'Cuándo Usar' },
  { id: 'es-a11y', label: 'Accesibilidad' },
  { id: 'es-api', label: 'API y Tipos' }
] as const;

const CLASES_DEMO = [
  { id: '1', nombre: 'Pilates Reformer Inicial', horario: '09:00 hs' },
  { id: '2', nombre: 'Reformer Intermedio', horario: '11:00 hs' },
  { id: '3', nombre: 'Elongación & Postura', horario: '18:30 hs' }
];

export function EmptyStateDocs() {
  const [query, setQuery] = useState('spinning');

  const resultados = CLASES_DEMO.filter((c) =>
    c.nombre.toLowerCase().includes(query.trim().toLowerCase())
  );

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA EN ESTA PÁGINA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <Inbox className="w-3.5 h-3.5" />
            MOLÉCULA • ESTADO VACÍO
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          EmptyState
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Contenedor visual orientado a la acción para listas vacías, búsquedas sin coincidencias o estados iniciales, con ícono por defecto (<code className="text-[#9EA2E2]">Inbox</code>) y espacio dedicado para una llamada a la acción (CTA).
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
        description="Combina un ícono claro, mensaje conciso y un botón directo para destrabar el flujo."
        code={codigoQuickStart}
        filename="SinTurnos.tsx"
        previewClassName="p-6 sm:p-10 bg-[#0B0217]"
      >
        <EmptyState
          icon={<CalendarX className="w-7 h-7" />}
          title="No tienes turnos agendados"
          description="Explora las clases disponibles de esta semana y reservá tu camilla de Pilates Reformer."
          action={
            <Button variant="solid" leftIcon={<Plus className="w-4 h-4" />}>
              Reservar Primer Turno
            </Button>
          }
        />
      </ComponentPlayground>

      {/* 3. INSTALACIÓN & QUICK START */}
      <section id="es-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Solo <code className="text-[#FBBF24]">title</code> y <code className="text-[#FBBF24]">description</code> son obligatorios; <code className="text-[#9EA2E2]">icon</code> cae por defecto en <code className="text-[#9EA2E2]">Inbox</code> y <code className="text-[#9EA2E2]">action</code> es opcional.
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
            Paso 2 — Importá los estilos y componé EmptyState
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="SinTurnos.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES Y SUPERFICIES */}
      <section id="es-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Composiciones y Superficies (Oscuro / Claro)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Adaptalo desde una bandeja informativa sin botones hasta estados con CTA secundario o contraste sobre fondos claros mediante <code className="text-[#9EA2E2]">className</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Default sin acción vs Con CTA + Contraste en Tema Claro"
          description="Muestra el fallback automático del ícono Inbox y cómo contrastar sobre una superficie clara."
          code={codigoVariantes}
          filename="VariantesEmptyState.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full space-y-5">
            <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-4">
              <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#FBBF24]">
                  <Moon className="w-3.5 h-3.5" /> Modo Oscuro
                </span>
                <span className="text-[10px] font-mono text-[#9EA2E2]/70">default · con CTA</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <EmptyState
                  title="Bandeja al día"
                  description="No tenés notificaciones pendientes por revisar en este momento."
                />
                <EmptyState
                  icon={<SearchX className="w-7 h-7" />}
                  title="Sin resultados"
                  description="Probá ajustando las palabras clave o creando un nuevo registro."
                  action={
                    <Button variant="outline" size="sm" leftIcon={<Plus className="w-4 h-4" />}>
                      Crear registro
                    </Button>
                  }
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFF6DF] p-5 border border-[#120524]/15 space-y-3">
              <div className="flex items-center justify-between border-b border-[#120524]/10 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#120524]">
                  <Sun className="w-3.5 h-3.5" /> Superficie Clara (Con className de Contraste)
                </span>
                <span className="text-[10px] font-mono text-[#120524]/60">bg-[#1A0B2E] border-[#FBBF24]/30</span>
              </div>
              <EmptyState
                title="Sin facturas emitidas"
                description="Cuando registres tu primer cobro aparecerá automáticamente en este historial."
                className="bg-[#1A0B2E] border-[#FBBF24]/30 shadow-lg"
              />
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="es-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Por defecto <code className="text-[#FBBF24]">EmptyState</code> limita su ancho a <code className="text-[#9EA2E2]">max-w-lg mx-auto</code> y aplica borde punteado (<code className="text-[#9EA2E2]">border-dashed</code>). Usá <code className="text-[#9EA2E2]">className</code> con <code className="text-[#9EA2E2]">max-w-none w-full</code> o <code className="text-[#9EA2E2]">border-solid</code> para ocupar todo el ancho de una tabla o panel.
          </p>
        </div>

        <ComponentPlayground
          title="Ancho Completo y Borde Sólido"
          description="Sobreescribí max-w-lg y border-dashed directamente con clases Tailwind."
          code={codigoTailwind}
          filename="EmptyStateTailwind.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <EmptyState
            icon={<CalendarX className="w-7 h-7 text-[#FBBF24]" />}
            title="Agenda libre para mañana"
            description="Habilitá nuevos horarios o duplicá la grilla de la semana anterior."
            action={
              <Button variant="glow" size="sm" leftIcon={<Plus className="w-4 h-4" />}>
                Crear Grilla
              </Button>
            }
            className="max-w-none w-full bg-[#1A0B2E] border-solid border-[#FBBF24]/30 py-8"
          />
        </ComponentPlayground>
      </section>

      {/* 6. INTEGRACIÓN REAL */}
      <section id="es-integracion" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-[#FBBF24]" />
            Integración Real: Lista Filtrable con Rescate
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            El buscador arranca sin coincidencias para mostrar <code className="text-[#FBBF24]">EmptyState</code>; presioná <strong>Limpiar búsqueda</strong> o escribí &quot;Reformer&quot; para alternar con la lista real.
          </p>
        </div>

        <ComponentPlayground
          title="Buscador de Clases Conectado"
          description="Renderizado condicional entre resultados filtrados y EmptyState con acción de reseteo real."
          code={codigoIntegracion}
          filename="BuscadorClases.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full max-w-lg space-y-4">
            <InputField
              label="Buscar clase"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ej. Reformer, Postura..."
              leftIcon={<Search className="w-4 h-4" />}
            />

            {resultados.length > 0 ? (
              <ul className="space-y-2">
                {resultados.map((clase) => (
                  <li
                    key={clase.id}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/20 text-sm"
                  >
                    <span className="font-medium text-[#FFF6DF]">{clase.nombre}</span>
                    <span className="font-mono text-xs text-[#FBBF24]">{clase.horario}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                icon={<SearchX className="w-7 h-7" />}
                title={`Sin clases para "${query}"`}
                description="No encontramos horarios con ese criterio. Limpiá la búsqueda para volver a ver la grilla completa."
                action={
                  <Button
                    variant="solid"
                    size="sm"
                    leftIcon={<RotateCcw className="w-4 h-4" />}
                    onClick={() => setQuery('')}
                  >
                    Limpiar búsqueda
                  </Button>
                }
              />
            )}
          </div>
        </ComponentPlayground>
      </section>

      {/* 7. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="es-uso" className="space-y-4 scroll-mt-24">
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
              <li>Primer ingreso a un módulo vacío (onboarding con botón directo para crear el primer ítem).</li>
              <li>Tablas, calendarios o búsquedas que devuelven 0 coincidencias tras aplicar filtros.</li>
              <li>Bandejas de notificaciones o tareas completamente resueltas.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Estados de carga mientras responde una API (usá <code className="text-rose-300">Skeleton</code> para evitar parpadeos falsos de &quot;sin datos&quot;).</li>
              <li>Avisos inline o banners dentro de formularios (usá <code className="text-rose-300">Callout</code>).</li>
              <li>Errores de permisos HTTP 403/500 sin distinguir claramente entre &quot;vacío&quot; y &quot;fallo de red&quot;.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="es-a11y" className="space-y-4 scroll-mt-24">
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
                <td className="p-3 font-mono text-[#FBBF24]">Estructura Semántica</td>
                <td className="p-3">Renderiza un encabezado <code className="text-[#9EA2E2]">&lt;h3&gt;</code> y párrafo <code className="text-[#9EA2E2]">&lt;p&gt;</code> legibles por lectores de pantalla en orden natural.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Navegación por Teclado</td>
                <td className="p-3">El foco salta directamente al control pasado en <code className="text-[#9EA2E2]">action</code> (<code className="text-[#9EA2E2]">Button</code> o enlace) sin trampas de foco intermedias.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Regiones Dinámicas</td>
                <td className="p-3">Si aparece como resultado de un filtro en vivo, envolvelo en un contenedor con <code className="text-[#9EA2E2]">aria-live=&quot;polite&quot;</code> para anunciar &quot;Sin resultados&quot;.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">100% estático: no utiliza animaciones continuas ni dependencias de movimiento.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 8. REFERENCIA COMPLETA DE API + TIPOS EXPORTADOS */}
      <section id="es-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — EmptyState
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
                  <td className="p-3">Título principal del estado vacío.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">description</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Texto descriptivo breve que explica el contexto y el siguiente paso.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">icon</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">&lt;Inbox /&gt;</td>
                  <td className="p-3">Ícono centrado dentro de una cápsula <code className="text-[#9EA2E2]">w-14 h-14</code> en color <code className="text-[#9EA2E2]">text-accent</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">action</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Botón o conjunto de acciones opcional mostrado al pie del bloque.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales sobre el contenedor raíz (<code className="text-[#9EA2E2]">tailwind-merge</code>).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="EmptyStateTypes.ts" />
        </div>
      </section>
    </div>
  );
}
