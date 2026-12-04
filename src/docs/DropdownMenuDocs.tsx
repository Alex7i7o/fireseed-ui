/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { DropdownMenu } from '../components/DropdownMenu';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  Copy,
  Edit2,
  ExternalLink,
  Keyboard,
  Layers,
  MoreVertical,
  Rocket,
  ShieldAlert,
  Trash2,
  UserPlus,
  Wind,
  XCircle
} from 'lucide-react';

const QUICK_NAV_ITEMS = [
  { id: 'dm-quickstart', label: 'Quick Start' },
  { id: 'dm-variantes', label: 'Alineación y Receta' },
  { id: 'dm-tailwind', label: 'Tailwind CSS' },
  { id: 'dm-uso', label: 'Cuándo Usar' },
  { id: 'dm-a11y', label: 'Accesibilidad' },
  { id: 'dm-api', label: 'API & Tipos' }
];

const codigoInstalacion = `# Incluye peerDependencies requeridas por las animaciones e iconos:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una vez:
import 'fireseed-ui/style.css';

// 2. Configurá el trigger y la lista tipada de items:
import { DropdownMenu, Button } from 'fireseed-ui';
import { MoreVertical, Edit2, Copy, Trash2 } from 'lucide-react';

export function MenuOpciones() {
  return (
    <DropdownMenu
      trigger={
        <Button variant="outline" size="sm">
          Opciones <MoreVertical className="w-4 h-4 ml-1" />
        </Button>
      }
      items={[
        { id: 'edit', label: 'Editar Clase', icon: <Edit2 className="w-4 h-4" />, onClick: () => console.log('Editar') },
        { id: 'dup', label: 'Duplicar Horario', icon: <Copy className="w-4 h-4" />, shortcut: '⌘D' },
        { id: 'del', label: 'Cancelar Clase', icon: <Trash2 className="w-4 h-4" />, divider: true, destructive: true }
      ]}
    />
  );
}`;

const codigoAlineacionYReceta = `import { useState } from 'react';
import { DropdownMenu, Button } from 'fireseed-ui';
import { MoreVertical, Edit2, UserPlus, ExternalLink, Trash2 } from 'lucide-react';

export function TarjetaConAcciones() {
  const [ultimaAccion, setUltimaAccion] = useState('Ninguna todavía');
  const [archivada, setArchivada] = useState(false);

  return (
    <div className="space-y-4 w-full max-w-md">
      <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 flex items-center justify-between gap-4">
        {/* align="left" abre hacia la derecha del trigger */}
        <DropdownMenu
          align="left"
          trigger={<Button variant="outline" size="sm">Alineado Izq.</Button>}
          items={[
            { id: 'ver', label: 'Ver Historial', icon: <ExternalLink className="w-4 h-4" />, onClick: () => setUltimaAccion('Ver Historial') },
            { id: 'asig', label: 'Asignar Alumno', icon: <UserPlus className="w-4 h-4" />, shortcut: '⌘A', disabled: archivada, onClick: () => setUltimaAccion('Asignar Alumno') }
          ]}
        />

        {/* align="right" (default) ideal para el borde derecho de tarjetas y filas */}
        <DropdownMenu
          align="right"
          trigger={
            <Button variant="ghost" size="sm" aria-label="Abrir acciones">
              <MoreVertical className="w-4 h-4 text-[#FBBF24]" />
            </Button>
          }
          items={[
            { id: 'edit', label: 'Editar Datos', icon: <Edit2 className="w-4 h-4" />, onClick: () => setUltimaAccion('Editar Datos') },
            {
              id: 'archivar',
              label: archivada ? 'Reactivar Clase' : 'Archivar Clase',
              icon: <Trash2 className="w-4 h-4" />,
              divider: true,
              destructive: !archivada,
              onClick: () => {
                setArchivada((prev) => !prev);
                setUltimaAccion(archivada ? 'Clase reactivada' : 'Clase archivada');
              }
            }
          ]}
        />
      </div>
      <p className="text-xs font-mono text-[#9EA2E2]">Última acción: {ultimaAccion}</p>
    </div>
  );
}`;

const codigoTailwind = `import { DropdownMenu } from 'fireseed-ui';
import { MoreVertical, Edit2, Copy } from 'lucide-react';

export function DropdownConTailwind() {
  return (
    <div className="flex items-center justify-between w-full max-w-sm p-4 rounded-2xl bg-[#1A0B2E] border border-[#FBBF24]/25">
      <span className="text-sm font-semibold text-[#FFF6DF]">Trigger personalizado</span>
      <DropdownMenu
        className="ml-auto"
        enableHaptics={false}
        trigger={
          <button
            type="button"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#241142] border border-[#FBBF24]/40 text-xs font-mono text-[#FBBF24] hover:bg-[#FBBF24]/15 transition-colors cursor-pointer"
          >
            Acciones <MoreVertical className="w-3.5 h-3.5" />
          </button>
        }
        items={[
          { id: '1', label: 'Renombrar', icon: <Edit2 className="w-4 h-4" /> },
          { id: '2', label: 'Copiar Enlace', icon: <Copy className="w-4 h-4" />, shortcut: '⌘C' }
        ]}
      />
    </div>
  );
}`;

const codigoTipos = `import type { DropdownMenuProps, DropdownMenuItem } from 'fireseed-ui';

// Ejemplo de fábrica tipada de acciones para tablas:
export function crearAccionesFila(onEdit: () => void, onDelete: () => void): DropdownMenuItem[] {
  return [
    { id: 'edit', label: 'Editar', onClick: onEdit },
    { id: 'delete', label: 'Eliminar', divider: true, destructive: true, onClick: onDelete }
  ];
}

export type AccionesWrapperProps = Pick<DropdownMenuProps, 'align' | 'enableHaptics' | 'className'>;`;

export function DropdownMenuDocs() {
  const [heroAction, setHeroAction] = useState<string>('Hacé clic en una opción del menú');
  const [ultimaAccion, setUltimaAccion] = useState<string>('Ninguna todavía');
  const [archivada, setArchivada] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA COMPACTA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <MoreVertical className="w-3.5 h-3.5" />
            MOLÉCULA • MENÚ DE ACCIONES FLOTANTE
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          DropdownMenu
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Menú contextual desplegable pensado para tablas, filas de gestión y tarjetas. Incluye iconos, etiquetas <code className="text-[#9EA2E2]">&lt;kbd&gt;</code> para atajos, divisores inline, opciones deshabilitadas, acciones destructivas con háptica de advertencia y cierre automático por clic exterior.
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
        title="Probalo ahora — Menú Contextual por Defecto"
        description="Hacé clic en el botón de opciones. Nota: divider: true dibuja la línea separadora encima del propio item."
        code={codigoQuickStart}
        filename="MenuOpciones.tsx"
        previewClassName="p-8 min-h-[280px] items-start justify-center bg-[#0B0217]"
      >
        <div className="flex flex-col items-center gap-4">
          <DropdownMenu
            trigger={
              <Button variant="outline" size="sm">
                Opciones <MoreVertical className="w-4 h-4 ml-1" />
              </Button>
            }
            items={[
              { id: 'edit', label: 'Editar Clase', icon: <Edit2 className="w-4 h-4" />, onClick: () => setHeroAction('Editando clase...') },
              { id: 'dup', label: 'Duplicar Horario', icon: <Copy className="w-4 h-4" />, shortcut: '⌘D', onClick: () => setHeroAction('Horario duplicado') },
              { id: 'del', label: 'Cancelar Clase', icon: <Trash2 className="w-4 h-4" />, divider: true, destructive: true, onClick: () => setHeroAction('Clase marcada para cancelación') }
            ]}
          />
          <span className="text-[11px] font-mono text-[#9EA2E2]/75">{heroAction}</span>
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN & QUICK START */}
      <section id="dm-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Configurá un menú desplegable completamente tipado pasando cualquier elemento React en <code className="text-[#FBBF24]">trigger</code> y tu arreglo de <code className="text-[#FBBF24]">DropdownMenuItem</code>.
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
            Paso 2 — Importá estilos y renderizá tu menú
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="MenuOpciones.tsx" />
        </div>
      </section>

      {/* 4. ALINEACIÓN Y RECETA CON ESTADO */}
      <section id="dm-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Alineación (<code className="text-[#FBBF24]">left</code> / <code className="text-[#FBBF24]">right</code>) y Acciones Dinámicas
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Usá <code className="text-[#FBBF24]">align=&quot;left&quot;</code> cuando el gatillador esté cerca del margen izquierdo y <code className="text-[#FBBF24]">align=&quot;right&quot;</code> (por defecto) en bordes derechos de tarjetas o tablas. Podés deshabilitar o alternar acciones reactivamente desde tu estado.
          </p>
        </div>

        <ComponentPlayground
          title="Receta Real: Tarjeta con Doble Alineación y Estado"
          description="Archivá la clase desde el menú derecho y comprobá cómo 'Asignar Alumno' pasa a estado disabled en el menú izquierdo."
          code={codigoAlineacionYReceta}
          filename="TarjetaConAcciones.tsx"
          previewClassName="p-6 sm:p-8 min-h-[290px] items-start justify-center bg-[#0B0217]"
        >
          <div className="space-y-4 w-full max-w-md">
            <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 flex items-center justify-between gap-4">
              <DropdownMenu
                align="left"
                trigger={<Button variant="outline" size="sm">Alineado Izq.</Button>}
                items={[
                  { id: 'ver', label: 'Ver Historial', icon: <ExternalLink className="w-4 h-4" />, onClick: () => setUltimaAccion('Ver Historial') },
                  { id: 'asig', label: 'Asignar Alumno', icon: <UserPlus className="w-4 h-4" />, shortcut: '⌘A', disabled: archivada, onClick: () => setUltimaAccion('Asignar Alumno') }
                ]}
              />

              <div className="text-center">
                <span className="text-xs font-semibold text-[#FFF6DF] block">Reformer 18:00 hs</span>
                <span className={`text-[10px] font-mono ${archivada ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {archivada ? 'ARCHIVADA' : 'ACTIVA'}
                </span>
              </div>

              <DropdownMenu
                align="right"
                trigger={
                  <Button variant="ghost" size="sm" aria-label="Abrir acciones">
                    <MoreVertical className="w-4 h-4 text-[#FBBF24]" />
                  </Button>
                }
                items={[
                  { id: 'edit', label: 'Editar Datos', icon: <Edit2 className="w-4 h-4" />, onClick: () => setUltimaAccion('Editar Datos') },
                  {
                    id: 'archivar',
                    label: archivada ? 'Reactivar Clase' : 'Archivar Clase',
                    icon: <Trash2 className="w-4 h-4" />,
                    divider: true,
                    destructive: !archivada,
                    onClick: () => {
                      setArchivada((prev) => !prev);
                      setUltimaAccion(archivada ? 'Clase reactivada' : 'Clase archivada');
                    }
                  }
                ]}
              />
            </div>
            <p className="text-xs font-mono text-[#9EA2E2] text-center">
              Última acción ejecutada: <span className="text-[#FBBF24]">{ultimaAccion}</span>
            </p>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="dm-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            La prop <code className="text-[#9EA2E2]">className</code> se fusiona en el wrapper relativo vía <code className="text-[#9EA2E2]">cn()</code>, mientras que <code className="text-[#FBBF24]">trigger</code> acepta cualquier botón, avatar o píldora estilizada libremente con Tailwind.
          </p>
        </div>

        <ComponentPlayground
          title="Trigger Custom con Clases Tailwind"
          description="Construí gatilladores con estilo propio sin acoplarte al componente Button."
          code={codigoTailwind}
          filename="DropdownConTailwind.tsx"
          previewClassName="p-6 sm:p-8 min-h-[240px] items-start justify-center bg-[#0B0217]"
        >
          <div className="flex items-center justify-between w-full max-w-sm p-4 rounded-2xl bg-[#1A0B2E] border border-[#FBBF24]/25">
            <span className="text-sm font-semibold text-[#FFF6DF]">Trigger personalizado</span>
            <DropdownMenu
              className="ml-auto"
              enableHaptics={false}
              trigger={
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#241142] border border-[#FBBF24]/40 text-xs font-mono text-[#FBBF24] hover:bg-[#FBBF24]/15 transition-colors cursor-pointer"
                >
                  Acciones <MoreVertical className="w-3.5 h-3.5" />
                </button>
              }
              items={[
                { id: '1', label: 'Renombrar', icon: <Edit2 className="w-4 h-4" /> },
                { id: '2', label: 'Copiar Enlace', icon: <Copy className="w-4 h-4" />, shortcut: '⌘C' }
              ]}
            />
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="dm-uso" className="space-y-4 scroll-mt-24">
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
              <li>Agrupar de 3 a 7 acciones secundarias en filas de tabla o cabeceras de tarjeta sin saturar la UI.</li>
              <li>Separar visualmente acciones destructivas colocando <code className="text-emerald-300">divider: true</code> y <code className="text-emerald-300">destructive: true</code> sobre la última opción.</li>
              <li>Mostrar atajos de teclado informativos (<code className="text-emerald-300">shortcut</code>) en aplicaciones de escritorio/dashboard.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Seleccionar un valor dentro de un formulario (para eso usá <code className="text-rose-300">SelectField</code> o <code className="text-rose-300">MultiSelect</code>).</li>
              <li>Crear un item ficticio vacío con <code className="text-rose-300">{`{ divider: true, label: '' }`}</code>: el divisor se dibuja encima del item real que lo declara.</li>
              <li>Navegación principal del sitio (usá <code className="text-rose-300">Sidebar</code> o <code className="text-rose-300">Tabs</code>).</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="dm-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Interacción / Comportamiento</th>
                <th className="p-3">Acción Automática</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Opciones como &lt;button&gt;</td>
                <td className="p-3">Cada opción se renderiza como <code className="text-[#9EA2E2]">&lt;button type=&quot;button&quot;&gt;</code> enfocable con <code className="text-[#9EA2E2]">Tab</code> y activable con <code className="text-[#9EA2E2]">Enter</code> / <code className="text-[#9EA2E2]">Space</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Cierre automático</td>
                <td className="p-3">Al ejecutar cualquier opción habilitada o hacer clic fuera del contenedor (<code className="text-[#9EA2E2]">mousedown</code>), el menú se cierra de inmediato.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Etiquetas de atajo (&lt;kbd&gt;)</td>
                <td className="p-3">Se renderizan semánticamente con <code className="text-[#9EA2E2]">&lt;kbd&gt;</code>; recordá que son visuales (el listener global de teclado corresponde a tu app).</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">La apertura usa Framer Motion (150ms, <code className="text-[#9EA2E2]">scale</code> y <code className="text-[#9EA2E2]">y</code>). Con <code className="text-[#9EA2E2]">MotionConfig reducedMotion=&quot;user&quot;</code>, el desplazamiento se atenúa automáticamente.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="dm-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — DropdownMenu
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
                  <td className="p-3 font-mono text-[#FBBF24]">trigger</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Elemento visible que alterna la apertura del menú al hacer clic.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">items</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">DropdownMenuItem[]</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Arreglo de acciones a mostrar dentro del popover flotante.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">align</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;left&apos; | &apos;right&apos;</td>
                  <td className="p-3 font-mono">&apos;right&apos;</td>
                  <td className="p-3">Alineación horizontal del panel desplegable respecto al gatillador.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales fusionadas en el contenedor raíz.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Dispara <code className="text-[#9EA2E2]">haptics.light()</code> en acciones normales y <code className="text-[#9EA2E2]">haptics.warning()</code> en acciones destructivas.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Interfaz DropdownMenuItem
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
                  <td className="p-3 font-mono">Índice del array</td>
                  <td className="p-3">Identificador estable usado como <code className="text-[#9EA2E2]">key</code> de React.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Texto visible de la opción dentro del menú.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">icon</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Icono opcional (16×16) alineado a la izquierda del texto.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">shortcut</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Atajo visual renderizado a la derecha dentro de una etiqueta <code className="text-[#9EA2E2]">&lt;kbd&gt;</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">destructive</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Aplica coloración de peligro (<code className="text-[#9EA2E2]">text-rose-400</code>) y háptica de advertencia al pulsar.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabled</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Deshabilita el botón nativo, reduce opacidad y bloquea el disparo de <code className="text-[#9EA2E2]">onClick</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">divider</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Dibuja una línea separadora horizontal inmediatamente <strong>encima</strong> de este item.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onClick</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">() =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Callback ejecutado al elegir la opción antes de cerrar el menú.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="DropdownMenuTypes.ts" />
        </div>
      </section>
    </div>
  );
}
