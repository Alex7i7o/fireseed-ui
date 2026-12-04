/* Developed by FireSeed - Fueling Innovation */
import { Avatar, AvatarGroup } from '../components/Avatar';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  Keyboard,
  Layers,
  Moon,
  Palette,
  Rocket,
  ShieldAlert,
  Sparkles,
  Sun,
  UserCheck,
  Wind,
  XCircle
} from 'lucide-react';

const codigoInstalacion = `# Incluye peerDependencies requeridas por el paquete (iconos Lucide y animaciones):
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Renderizá un perfil con fallback automático de iniciales e indicador de presencia:
import { Avatar } from 'fireseed-ui';

export function PerfilInstructor() {
  return (
    <div className="flex items-center gap-3">
      <Avatar name="Alex Agüero" size="md" status="online" />
      <div>
        <p className="text-sm font-semibold text-[#FFF6DF]">Alex Agüero</p>
        <p className="text-xs text-[#9EA2E2]">En línea ahora</p>
      </div>
    </div>
  );
}`;

const codigoAnatomia = `import { Avatar, AvatarGroup } from 'fireseed-ui';

export function EquipoActivo() {
  return (
    <AvatarGroup max={3} size="md">
      <Avatar name="Débora Silvestri" status="online" />
      <Avatar name="Micaela Gómez" status="busy" />
      <Avatar name="Agustín Rivas" status="away" />
      <Avatar name="Franco Rossi" />
      <Avatar name="Lucía Paz" />
    </AvatarGroup>
  );
}`;

const codigoVariantes = `import { Avatar, AvatarGroup } from 'fireseed-ui';
import { Sparkles } from 'lucide-react';

export function VariantesAvatar() {
  return (
    <div className="flex flex-col gap-6">
      {/* Escala de tamaños: xs, sm, md (default), lg, xl */}
      <div className="flex items-center gap-3">
        <Avatar name="Ana Paz" size="xs" />
        <Avatar name="Ana Paz" size="sm" />
        <Avatar name="Ana Paz" size="md" />
        <Avatar name="Ana Paz" size="lg" />
        <Avatar name="Ana Paz" size="xl" />
      </div>

      {/* Estados de presencia, forma squircle y fallback personalizado */}
      <div className="flex items-center gap-4">
        <Avatar name="Alex Agüero" status="online" />
        <Avatar name="Débora Silvestri" status="busy" />
        <Avatar name="Micaela Gómez" status="away" shape="rounded" />
        <Avatar name="Carla Benítez" status="offline" />
        <Avatar fallback={<Sparkles className="w-4 h-4 text-[#FBBF24]" />} />
      </div>

      {/* Grupo apilado con límite máximo y contador +N */}
      <AvatarGroup max={3} size="md">
        <Avatar name="Débora Silvestri" />
        <Avatar name="Micaela Gómez" />
        <Avatar name="Agustín Rivas" />
        <Avatar name="Franco Rossi" />
        <Avatar name="Lucía Paz" />
      </AvatarGroup>
    </div>
  );
}`;

const codigoTailwind = `import { Avatar, AvatarGroup } from 'fireseed-ui';

export function AvatarConTailwind() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      {/* Anillo de foco dorado y sombra externa sobre el contenedor raíz */}
      <Avatar
        name="Alex Agüero"
        size="lg"
        status="online"
        className="ring-2 ring-[#FBBF24] ring-offset-2 ring-offset-[#120524] rounded-full shadow-lg"
      />

      {/* Squircle destacado con escala al pasar el cursor */}
      <Avatar
        name="Violett Studio"
        size="lg"
        shape="rounded"
        className="transition-transform hover:scale-110 cursor-pointer"
      />

      {/* AvatarGroup con espaciado personalizado */}
      <AvatarGroup max={4} size="sm" className="-space-x-1.5">
        <Avatar name="Camila Rossi" />
        <Avatar name="Valentina Gómez" />
        <Avatar name="Lucía Fernández" />
        <Avatar name="Sofía Martínez" />
        <Avatar name="Martina Pereyra" />
      </AvatarGroup>
    </div>
  );
}`;

const codigoTipos = `import type {
  AvatarProps,
  AvatarGroupProps,
  AvatarSize,   // 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  AvatarStatus, // 'online' | 'offline' | 'busy' | 'away'
  AvatarShape   // 'circle' | 'rounded'
} from 'fireseed-ui';`;

const QUICK_NAV_ITEMS = [
  { id: 'av-quickstart', label: 'Quick Start' },
  { id: 'av-anatomia', label: 'Anatomía' },
  { id: 'av-variantes', label: 'Variantes y Temas' },
  { id: 'av-tailwind', label: 'Tailwind CSS' },
  { id: 'av-a11y', label: 'Uso y Accesibilidad' },
  { id: 'av-api', label: 'API y Tipos' }
] as const;

export function AvatarDocs() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA "EN ESTA PÁGINA" */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <UserCheck className="w-3.5 h-3.5" />
            ÁTOMO • IDENTIDAD DE USUARIO
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Avatar &amp; AvatarGroup
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Representación de perfil de usuario con carga resiliente de imagen, cálculo automático de iniciales en cascada, indicador de presencia en tiempo real y apilado compacto en <code className="text-[#FBBF24]">AvatarGroup</code> con contador residual <code className="text-[#9EA2E2]">+N</code>.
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
        title="Vista Previa Principal — Avatar por Defecto"
        description="Variante default (size='md', shape='circle') con iniciales generadas desde name e indicador de estado."
        code={codigoQuickStart}
        filename="PerfilInstructor.tsx"
        previewClassName="p-8 sm:p-12 bg-[#0B0217]"
      >
        <div className="flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 shadow-xl">
          <Avatar name="Alex Agüero" size="md" status="online" />
          <div className="text-left">
            <p className="text-sm font-semibold text-[#FFF6DF]">Alex Agüero</p>
            <p className="text-xs text-[#9EA2E2]">En línea ahora</p>
          </div>
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="av-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Si <code className="text-[#FBBF24]">src</code> falta o devuelve error de red, el componente degrada sin saltos (0 CLS) siguiendo la cascada: <strong>Imagen → Iniciales (<code className="text-[#9EA2E2]">name</code>) → <code className="text-[#9EA2E2]">fallback</code> → Icono <code className="text-[#9EA2E2]">User</code></strong>.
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
            Paso 2 — Importá los estilos globales y renderizá tu primer Avatar
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="PerfilInstructor.tsx" />
        </div>
      </section>

      {/* 4. ANATOMÍA */}
      <section id="av-anatomia" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía: Avatar y AvatarGroup
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Usá <code className="text-[#FBBF24]">&lt;Avatar /&gt;</code> de forma individual o agrupá varios dentro de <code className="text-[#FBBF24]">&lt;AvatarGroup /&gt;</code> para superponerlos y sincronizar su tamaño automáticamente.
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="EquipoActivo.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;Avatar /&gt;</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Renderiza imagen, iniciales de <code className="text-[#9EA2E2]">name</code>, nodo <code className="text-[#9EA2E2]">fallback</code> o icono genérico. Acepta cualquier prop de <code className="text-[#9EA2E2]">HTMLDivElement</code>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;AvatarGroup /&gt;</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Clona sus hijos propagando <code className="text-[#9EA2E2]">size</code>, aplica superposición con anillo separador, eleva cada elemento en hover y resume el excedente de <code className="text-[#9EA2E2]">max</code> en una pastilla <code className="text-[#9EA2E2]">+N</code>.
            </p>
          </div>
        </div>
      </section>

      {/* 5. VARIANTES, ESTADOS Y MODO CLARO/OSCURO */}
      <section id="av-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Tamaños, Estados, Formas y Contraste Claro/Oscuro
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Cinco escalas de 24 px a 64 px, cuatro indicadores de presencia (<code className="text-[#9EA2E2]">online</code>, <code className="text-[#9EA2E2]">busy</code>, <code className="text-[#9EA2E2]">away</code>, <code className="text-[#9EA2E2]">offline</code>), forma circular o squircle (<code className="text-[#9EA2E2]">rounded</code>) y apilado con <code className="text-[#FBBF24]">AvatarGroup</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Escala Completa, Presencia y Superficies"
          description="Abrí la pestaña Código para copiar todas las variantes juntas."
          code={codigoVariantes}
          filename="VariantesAvatar.tsx"
          previewClassName="flex-col gap-6 p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="flex flex-wrap items-end justify-center gap-5">
            {(['xs', 'sm', 'md', 'lg', 'xl'] as const).map((sz) => (
              <div key={sz} className="flex flex-col items-center gap-2">
                <Avatar name="Ana Paz" size={sz} />
                <span className="text-[11px] font-mono text-[#9EA2E2]/80">{sz}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#FBBF24]">
                <Moon className="w-3.5 h-3.5" /> Modo Oscuro
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <Avatar name="Alex Agüero" status="online" />
                <Avatar name="Débora Silvestri" status="busy" />
                <Avatar name="Micaela Gómez" status="away" shape="rounded" />
                <Avatar name="Carla Benítez" status="offline" />
                <Avatar fallback={<Sparkles className="w-4 h-4 text-[#FBBF24]" />} />
              </div>
              <AvatarGroup max={3} size="md">
                <Avatar name="Débora Silvestri" />
                <Avatar name="Micaela Gómez" />
                <Avatar name="Agustín Rivas" />
                <Avatar name="Franco Rossi" />
                <Avatar name="Lucía Paz" />
              </AvatarGroup>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] text-[#120524] p-5 border border-slate-200 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
                <Sun className="w-3.5 h-3.5" /> Modo Claro
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <Avatar name="Alex Agüero" status="online" />
                <Avatar name="Débora Silvestri" status="busy" />
                <Avatar name="Micaela Gómez" status="away" shape="rounded" />
                <Avatar name="Carla Benítez" status="offline" />
                <Avatar fallback={<Sparkles className="w-4 h-4 text-[#FBBF24]" />} />
              </div>
              <AvatarGroup max={3} size="md">
                <Avatar name="Débora Silvestri" />
                <Avatar name="Micaela Gómez" />
                <Avatar name="Agustín Rivas" />
                <Avatar name="Franco Rossi" />
                <Avatar name="Lucía Paz" />
              </AvatarGroup>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. ESTILIZADO CON TAILWIND CSS */}
      <section id="av-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Tanto <code className="text-[#FBBF24]">Avatar</code> como <code className="text-[#FBBF24]">AvatarGroup</code> fusionan <code className="text-[#9EA2E2]">className</code> con <code className="text-[#9EA2E2]">tailwind-merge</code> para sumar anillos destacados, sombras, transiciones o ajustar el solapamiento negativo.
          </p>
        </div>

        <ComponentPlayground
          title="Personalización Directa con className"
          description="Anillo dorado de perfil activo, squircle interactivo y grupo con solapamiento ajustado."
          code={codigoTailwind}
          filename="AvatarConTailwind.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="flex flex-wrap items-center justify-center gap-8">
            <Avatar
              name="Alex Agüero"
              size="lg"
              status="online"
              className="ring-2 ring-[#FBBF24] ring-offset-2 ring-offset-[#120524] rounded-full shadow-lg"
            />
            <Avatar
              name="Violett Studio"
              size="lg"
              shape="rounded"
              className="transition-transform hover:scale-110 cursor-pointer"
            />
            <AvatarGroup max={4} size="sm" className="-space-x-1.5">
              <Avatar name="Camila Rossi" />
              <Avatar name="Valentina Gómez" />
              <Avatar name="Lucía Fernández" />
              <Avatar name="Sofía Martínez" />
              <Avatar name="Martina Pereyra" />
            </AvatarGroup>
          </div>
        </ComponentPlayground>
      </section>

      {/* 7. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="av-a11y" className="space-y-6 scroll-mt-24">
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
              <li>Identificar alumnos, instructores o autores en listas, chats, tarjetas y cabeceras.</li>
              <li>Mostrar asistentes confirmados en una clase usando <code className="text-emerald-300">AvatarGroup</code> con <code className="text-emerald-300">max</code>.</li>
              <li>Señalizar disponibilidad rápida junto al nombre con la prop <code className="text-emerald-300">status</code>.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Mostrar fotos de producto, banners o miniaturas panorámicas (usa <code className="text-rose-300">object-cover</code> en un contenedor propio).</li>
              <li>Comunicar estados críticos únicamente por el punto de color de <code className="text-rose-300">status</code> sin etiqueta textual accesible.</li>
              <li>Usar <code className="text-rose-300">onClick</code> directo en el <code className="text-rose-300">&lt;div&gt;</code> sin envolverlo en un <code className="text-rose-300">&lt;button&gt;</code> si abre un menú de perfil.</li>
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
                  <th className="p-3">Aspecto / Comportamiento</th>
                  <th className="p-3">Detalle de Implementación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Texto alternativo (alt)</td>
                  <td className="p-3">Cuando se renderiza <code className="text-[#9EA2E2]">&lt;img /&gt;</code>, aplica <code className="text-[#9EA2E2]">alt=&#123;alt || name || &apos;Avatar&apos;&#125;</code>. Definí <code className="text-[#9EA2E2]">alt</code> explícito para fotos reales.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Interacción por teclado</td>
                  <td className="p-3">Es un elemento presentacional no enfocable. Si dispara un perfil o menú, envolvelo en <code className="text-[#9EA2E2]">&lt;button type=&quot;button&quot;&gt;</code> o <code className="text-[#9EA2E2]">&lt;a&gt;</code> para habilitar <code className="text-[#9EA2E2]">Tab</code> / <code className="text-[#9EA2E2]">Enter</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Indicador de estado</td>
                  <td className="p-3">El punto <code className="text-[#9EA2E2]">status</code> es visual. En tablas o cabeceras, combiná con <code className="text-[#9EA2E2]">aria-label</code> o texto sr-only para lectores de pantalla.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                  <td className="p-3">No usa loops continuos. <code className="text-[#9EA2E2]">AvatarGroup</code> solo aplica <code className="text-[#9EA2E2]">hover:scale-105</code>; si tu app exige 0 escala, añadí <code className="text-[#9EA2E2]">motion-reduce:hover:scale-100</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 8. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="av-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Avatar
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
                  <td className="p-3 font-mono text-[#FBBF24]">src</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">URL de la imagen de perfil. Ante error de carga activa automáticamente el fallback.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">alt</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;Avatar&apos;</td>
                  <td className="p-3">Texto alternativo de la etiqueta <code className="text-[#9EA2E2]">&lt;img&gt;</code> (toma <code className="text-[#9EA2E2]">name</code> si <code className="text-[#9EA2E2]">alt</code> está vacío).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">name</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Nombre completo para generar hasta 2 iniciales en mayúsculas (primera + última palabra).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">size</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;xs&apos; | &apos;sm&apos; | &apos;md&apos; | &apos;lg&apos; | &apos;xl&apos;</td>
                  <td className="p-3 font-mono">&apos;md&apos;</td>
                  <td className="p-3">Escala del contenedor (24px, 32px, 40px, 48px o 64px), tipografía e indicador de estado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">shape</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;circle&apos; | &apos;rounded&apos;</td>
                  <td className="p-3 font-mono">&apos;circle&apos;</td>
                  <td className="p-3">Geometría circular (<code className="text-[#9EA2E2]">rounded-full</code>) o squircle (<code className="text-[#9EA2E2]">rounded-2xl</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">status</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;online&apos; | &apos;offline&apos; | &apos;busy&apos; | &apos;away&apos;</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Renderiza el punto de presencia en la esquina inferior derecha.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">fallback</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">&lt;User /&gt;</td>
                  <td className="p-3">Contenido personalizado cuando no existe <code className="text-[#9EA2E2]">src</code> válido ni <code className="text-[#9EA2E2]">name</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className / ...props</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLAttributes&lt;HTMLDivElement&gt;</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind y atributos HTML estándar aplicados al contenedor raíz.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — AvatarGroup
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
                  <td className="p-3 font-mono text-[#FBBF24]">children</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Lista de elementos <code className="text-[#9EA2E2]">&lt;Avatar /&gt;</code> que se apilan con superposición.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">max</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Límite de avatares visibles antes de mostrar el contador residual <code className="text-[#9EA2E2]">+N</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">size</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">AvatarSize</td>
                  <td className="p-3 font-mono">&apos;md&apos;</td>
                  <td className="p-3">Propaga el mismo tamaño a todos los hijos válidos y al contador <code className="text-[#9EA2E2]">+N</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className / ...props</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLAttributes&lt;HTMLDivElement&gt;</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind y atributos HTML aplicados al contenedor del grupo.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="AvatarTypes.ts" />
        </div>
      </section>
    </div>
  );
}
