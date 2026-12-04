/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  ArrowRight,
  CheckCircle2,
  Keyboard,
  Layers,
  Moon,
  MousePointerClick,
  Palette,
  Plus,
  Rocket,
  Save,
  ShieldAlert,
  Sparkles,
  Sun,
  Trash2,
  XCircle
} from 'lucide-react';

const QUICK_NAV = [
  { id: 'btn-quickstart', label: 'Quick Start' },
  { id: 'btn-anatomia', label: 'Anatomía' },
  { id: 'btn-variantes', label: 'Variantes y Tamaños' },
  { id: 'btn-tailwind', label: 'Tailwind CSS' },
  { id: 'btn-recetas', label: 'Integración' },
  { id: 'btn-a11y', label: 'Uso y A11y' },
  { id: 'btn-api', label: 'API y Tipos' }
] as const;

const codigoInstalacion = `# Incluye peerDependencies requeridas por las físicas Framer Motion e íconos:
npm install fireseed-ui framer-motion lucide-react

# Si ya las tenés instaladas en tu proyecto:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En tu punto de entrada (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Importá Button y usalo con su variante por defecto ("solid"):
import { Button } from 'fireseed-ui';

export function AccionPrincipal() {
  return (
    <Button onClick={() => console.log('Guardado')}>
      Guardar Cambios
    </Button>
  );
}`;

const codigoAnatomia = `import { Button } from 'fireseed-ui';
import { Save, ArrowRight } from 'lucide-react';

{/* Estructura de slots internos dentro de <motion.button> */}
<Button
  variant="solid"             // Estilo visual (por defecto: 'solid')
  size="md"                   // Altura mínima táctil (44px en 'md')
  leftIcon={<Save className="w-4 h-4" />}
  rightIcon={<ArrowRight className="w-4 h-4" />}
  isLoading={false}           // Reemplaza slots por spinner + "Cargando..." y deshabilita
  enableHaptics={true}        // Vibración táctil ligera en dispositivos compatibles
>
  Guardar y Continuar
</Button>`;

const codigoVariantes = `import { Button } from 'fireseed-ui';
import { Plus, Trash2, Sparkles } from 'lucide-react';

export function VariantesButton() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="solid">Solid (Default)</Button>
      <Button variant="glow" leftIcon={<Sparkles className="w-4 h-4" />}>Glow</Button>
      <Button variant="inset">Inset</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive" leftIcon={<Trash2 className="w-4 h-4" />}>Eliminar</Button>
      <Button variant="link">Ver documentación</Button>
      <Button size="icon" aria-label="Agregar elemento"><Plus className="w-4 h-4" /></Button>
    </div>
  );
}`;

const codigoTailwind = `import { Button } from 'fireseed-ui';

export function BotonesTailwind() {
  return (
    <div className="flex flex-col sm:flex-row gap-3 w-full">
      {/* Ancho completo y bordes tipo cápsula */}
      <Button className="w-full sm:w-auto rounded-full bg-emerald-500 text-[#0B0217] hover:bg-emerald-400">
        Confirmar Pago
      </Button>

      {/* Contraste explícito en modo claro y oscuro */}
      <Button
        variant="outline"
        className="border-slate-300 text-slate-900 hover:bg-slate-100 dark:border-[#FBBF24]/40 dark:text-[#FFF6DF] dark:hover:bg-[#FBBF24]/10"
      >
        Adaptable Light / Dark
      </Button>

      {/* Degradado personalizado con tailwind-merge */}
      <Button className="bg-gradient-to-r from-[#FBBF24] to-amber-500 text-[#120524] shadow-lg shadow-[#FBBF24]/25">
        Acción Destacada
      </Button>
    </div>
  );
}`;

const codigoRecetaAsync = `import { useState } from 'react';
import { Button } from 'fireseed-ui';
import { Save } from 'lucide-react';

export function BotonGuardadoAsync() {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setSaved(false);
    setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 1400);
  };

  return (
    <div className="flex items-center gap-3">
      <Button
        isLoading={saving}
        leftIcon={<Save className="w-4 h-4" />}
        onClick={handleSave}
      >
        Guardar Configuración
      </Button>
      {saved && <span className="text-xs text-emerald-400">Cambios guardados</span>}
    </div>
  );
}`;

const codigoTipos = `import type { ButtonProps } from 'fireseed-ui';

// Extiende HTMLMotionProps<'button'> y soporta React.forwardRef<HTMLButtonElement>
type MiBotonProps = Pick<ButtonProps, 'variant' | 'size' | 'isLoading'> & {
  etiqueta: string;
};`;

export function ButtonDocs() {
  const [clicks, setClicks] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleAsyncSave = () => {
    setSaving(true);
    setSaved(false);
    window.setTimeout(() => {
      setSaving(false);
      setSaved(true);
    }, 1400);
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA EN ESTA PÁGINA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <MousePointerClick className="w-3.5 h-3.5" />
            ÁTOMO • ACCIÓN INTERACTIVA
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Button
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Botón táctil construido sobre <code className="text-[#FBBF24]">motion.button</code> con físicas spring de hover/tap, 7 variantes estructurales, estado de carga integrado, slots de íconos y soporte opcional de feedback háptico.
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
        title="Vista Previa Principal — Variante por Defecto"
        description="Hacé clic para sentir la respuesta spring (scale 1.015 / 0.98) y el feedback háptico de la variante solid."
        code={codigoQuickStart}
        filename="AccionPrincipal.tsx"
        previewClassName="p-8 sm:p-12 flex flex-col items-center justify-center gap-3 bg-[#0B0217]"
      >
        <Button onClick={() => setClicks((c) => c + 1)}>
          Guardar Cambios
        </Button>
        <span className="text-xs font-mono text-[#9EA2E2]/75">
          {clicks === 0 ? 'Esperando interacción…' : `Interacciones registradas: ${clicks}`}
        </span>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="btn-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Instalá <code className="text-[#FBBF24]">fireseed-ui</code> junto a sus peer dependencies y montá el botón en dos pasos.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 1 — Instalá el paquete y dependencias
          </p>
          <CodeBlock code={codigoInstalacion} language="bash" filename="Terminal" />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 2 — Importá los estilos globales y renderizá el botón
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="AccionPrincipal.tsx" />
        </div>
      </section>

      {/* 4. ANATOMÍA */}
      <section id="btn-anatomia" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía del Componente
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">Button</code> envuelve un <code className="text-[#9EA2E2]">&lt;motion.button&gt;</code> con <code className="text-[#9EA2E2]">forwardRef</code> y organiza internamente hasta tres slots horizontales o un estado de carga atómico.
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="AnatomiaButton.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">leftIcon / rightIcon</code>
            <p className="text-[#FFF6DF]/75">Slots laterales envueltos en <code className="text-[#9EA2E2]">shrink-0</code> para evitar deformación en botones estrechos.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">isLoading</code>
            <p className="text-[#FFF6DF]/75">Desactiva <code className="text-[#9EA2E2]">onClick</code> y animaciones hover/tap, y muestra spinner SVG + texto &quot;Cargando...&quot;.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">enableHaptics</code>
            <p className="text-[#FFF6DF]/75">Dispara <code className="text-[#9EA2E2]">haptics.light()</code> en cada toque válido; podés desactivarlo por instancia.</p>
          </div>
        </div>
      </section>

      {/* 5. VARIANTES, TAMAÑOS Y MODO OSCURO / CLARO */}
      <section id="btn-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Variantes, Tamaños y Temas
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Siete jerarquías visuales y cuatro tamaños (<code className="text-[#FBBF24]">sm</code>, <code className="text-[#FBBF24]">md</code>, <code className="text-[#FBBF24]">lg</code>, <code className="text-[#FBBF24]">icon</code>) verificados sobre superficie oscura y clara.
          </p>
        </div>

        <ComponentPlayground
          title="Catálogo de Variantes, Tamaños y Comparativa Oscuro / Claro"
          description="Observá el contraste real de cada variante en modo oscuro y modo claro."
          code={codigoVariantes}
          filename="VariantesButton.tsx"
          previewClassName="p-5 sm:p-7 bg-[#0B0217]"
        >
          <div className="w-full space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Modo Oscuro */}
              <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-4">
                <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#FBBF24]">
                    <Moon className="w-3.5 h-3.5" /> Modo Oscuro
                  </span>
                  <span className="text-[10px] font-mono text-[#9EA2E2]/70">7 variantes</span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Button variant="solid" size="sm">Solid</Button>
                  <Button variant="glow" size="sm" leftIcon={<Sparkles className="w-3.5 h-3.5" />}>Glow</Button>
                  <Button variant="inset" size="sm">Inset</Button>
                  <Button variant="outline" size="sm" className="border-[#9EA2E2]/30 text-[#FFF6DF] hover:bg-white/10">Outline</Button>
                  <Button variant="ghost" size="sm" className="text-[#FFF6DF] hover:bg-white/10">Ghost</Button>
                  <Button variant="destructive" size="sm" leftIcon={<Trash2 className="w-3.5 h-3.5" />}>Eliminar</Button>
                  <Button variant="link" size="sm">Link</Button>
                </div>
              </div>

              {/* Modo Claro */}
              <div className="rounded-2xl bg-[#FFFFFF] text-slate-900 p-5 border border-slate-200 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-slate-800">
                    <Sun className="w-3.5 h-3.5" /> Modo Claro
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">Contraste validado</span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Button variant="solid" size="sm">Solid</Button>
                  <Button variant="glow" size="sm" leftIcon={<Sparkles className="w-3.5 h-3.5" />}>Glow</Button>
                  <Button variant="inset" size="sm">Inset</Button>
                  <Button variant="outline" size="sm" className="border-slate-300 text-slate-900 hover:bg-slate-100">Outline</Button>
                  <Button variant="ghost" size="sm" className="text-slate-800 hover:bg-slate-100">Ghost</Button>
                  <Button variant="destructive" size="sm" leftIcon={<Trash2 className="w-3.5 h-3.5" />}>Eliminar</Button>
                  <Button variant="link" size="sm" className="text-amber-700">Link</Button>
                </div>
              </div>
            </div>

            {/* Tamaños y Estados */}
            <div className="rounded-2xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 p-4 flex flex-wrap items-center justify-center gap-3">
              <Button size="sm">Pequeño (sm)</Button>
              <Button size="md">Mediano (md)</Button>
              <Button size="lg" rightIcon={<ArrowRight className="w-4 h-4" />}>Grande (lg)</Button>
              <Button size="icon" aria-label="Agregar elemento"><Plus className="w-4 h-4" /></Button>
              <Button isLoading>Enviando</Button>
              <Button disabled>Deshabilitado</Button>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. ESTILIZADO CON TAILWIND CSS */}
      <section id="btn-tailwind" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Estilizado con Tailwind CSS (<code className="text-[#FBBF24]">className</code>)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Todas las clases pasadas por <code className="text-[#FBBF24]">className</code> se resuelven mediante <code className="text-[#9EA2E2]">tailwind-merge</code> (<code className="text-[#9EA2E2]">cn</code>), permitiendo sobrescribir colores, radios, ancho y variantes <code className="text-[#9EA2E2]">dark:*</code> sin conflictos.
          </p>
        </div>

        <ComponentPlayground
          title="Recetas de Personalización con className"
          code={codigoTailwind}
          filename="BotonesTailwind.tsx"
          previewClassName="p-6 bg-[#0B0217]"
        >
          <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 w-full">
            <Button className="w-full sm:w-auto rounded-full bg-emerald-500 text-[#0B0217] hover:bg-emerald-400">
              Confirmar Pago
            </Button>
            <Button
              variant="outline"
              className="border-[#FBBF24]/40 text-[#FFF6DF] hover:bg-[#FBBF24]/10"
            >
              Borde Dorado Custom
            </Button>
            <Button className="bg-gradient-to-r from-[#FBBF24] to-amber-500 text-[#120524] shadow-lg shadow-[#FBBF24]/25">
              Acción Destacada
            </Button>
          </div>
        </ComponentPlayground>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <strong className="text-[#FBBF24] font-mono">Ancho y Geometría</strong>
            <p className="text-[#FFF6DF]/75">Usá <code className="text-[#9EA2E2]">w-full</code>, <code className="text-[#9EA2E2]">rounded-full</code> o <code className="text-[#9EA2E2]">h-14</code> para adaptar el botón a formularios móviles o barras CTA.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <strong className="text-[#FBBF24] font-mono">Nota sobre variant=&quot;link&quot;</strong>
            <p className="text-[#FFF6DF]/75">Aplica <code className="text-[#9EA2E2]">p-0 h-auto</code>, pero las clases de <code className="text-[#9EA2E2]">size</code> se concatenan después; pasá <code className="text-[#9EA2E2]">className=&quot;h-auto p-0&quot;</code> si querés enlace inline sin padding.</p>
          </div>
        </div>
      </section>

      {/* 7. INTEGRACIÓN REAL */}
      <section id="btn-recetas" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Integración Real: Acción Asíncrona con <code className="text-[#FBBF24]">isLoading</code>
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Conectá <code className="text-[#FBBF24]">isLoading</code> al estado de una petición para bloquear envíos duplicados y mostrar progreso automáticamente.
          </p>
        </div>

        <ComponentPlayground
          title="Guardado con Bloqueo Anti-Doble Clic"
          description="Probá hacer clic: el botón se deshabilita durante 1.4 s y muestra el spinner integrado."
          code={codigoRecetaAsync}
          filename="BotonGuardadoAsync.tsx"
          previewClassName="p-8 bg-[#0B0217]"
        >
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              isLoading={saving}
              leftIcon={<Save className="w-4 h-4" />}
              onClick={handleAsyncSave}
            >
              Guardar Configuración
            </Button>
            {saved && (
              <Badge variant="success" dot>
                Cambios guardados
              </Badge>
            )}
          </div>
        </ComponentPlayground>
      </section>

      {/* 8. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="btn-a11y" className="space-y-6 scroll-mt-24">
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
                <li>Enviar formularios, confirmar modales y disparar mutaciones de estado.</li>
                <li>Acciones primarias destacadas con <code className="text-emerald-300">solid</code> / <code className="text-emerald-300">glow</code> y secundarias con <code className="text-emerald-300">outline</code> / <code className="text-emerald-300">ghost</code>.</li>
                <li>Operaciones destructivas irreversibles usando <code className="text-emerald-300">variant=&quot;destructive&quot;</code>.</li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
              <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
                <XCircle className="w-4 h-4" /> No usar para
              </h3>
              <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
                <li>Navegación entre páginas o enlaces externos (usá <code className="text-rose-300">&lt;a&gt;</code> o <code className="text-rose-300">&lt;Link&gt;</code> para mantener clic derecho y &quot;Abrir en nueva pestaña&quot;).</li>
                <li>Botones solo con ícono (<code className="text-rose-300">size=&quot;icon&quot;</code>) sin atributo <code className="text-rose-300">aria-label</code> descriptivo.</li>
                <li>Más de un botón <code className="text-rose-300">glow</code> en la misma vista: diluye la jerarquía visual.</li>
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
                  <th className="p-3">Tecla / Regla</th>
                  <th className="p-3">Comportamiento Real</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Tab</td>
                  <td className="p-3">Enfoca el botón nativo y muestra anillo de foco <code className="text-[#9EA2E2]">focus-visible:ring-2 focus-visible:ring-accent</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Enter / Space</td>
                  <td className="p-3">Ejecuta <code className="text-[#9EA2E2]">onClick</code> de forma nativa salvo cuando <code className="text-[#9EA2E2]">disabled</code> o <code className="text-[#9EA2E2]">isLoading</code> es <code className="text-[#9EA2E2]">true</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Tamaño táctil</td>
                  <td className="p-3">Las tallas <code className="text-[#9EA2E2]">md</code>, <code className="text-[#9EA2E2]">lg</code> e <code className="text-[#9EA2E2]">icon</code> garantizan al menos <code className="text-[#9EA2E2]">44px</code> de altura mínima (estándar WCAG/Apple HIG).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                  <td className="p-3">Al envolver tu app en <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code>, Framer Motion suprime las escalas spring de hover/tap automáticamente.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. REFERENCIA COMPLETA DE API Y TIPOS */}
      <section id="btn-api" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Button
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
                  <td className="p-3 font-mono text-[#FBBF24]">variant</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;solid&apos; | &apos;glow&apos; | &apos;inset&apos; | &apos;outline&apos; | &apos;ghost&apos; | &apos;destructive&apos; | &apos;link&apos;</td>
                  <td className="p-3 font-mono">&apos;solid&apos;</td>
                  <td className="p-3">Define la jerarquía visual y estilos de fondo, borde y contraste.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">size</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;sm&apos; | &apos;md&apos; | &apos;lg&apos; | &apos;icon&apos;</td>
                  <td className="p-3 font-mono">&apos;md&apos;</td>
                  <td className="p-3">Controla altura mínima (<code className="text-[#9EA2E2]">36/44/48px</code>), padding y tamaño tipográfico.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">isLoading</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Deshabilita el botón, desactiva escalas hover/tap y muestra spinner SVG + &quot;Cargando...&quot;.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Ejecuta <code className="text-[#9EA2E2]">haptics.light()</code> al hacer clic cuando el botón está activo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">leftIcon</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Ícono o nodo renderizado antes de <code className="text-[#9EA2E2]">children</code> (oculto mientras <code className="text-[#9EA2E2]">isLoading</code> es <code className="text-[#9EA2E2]">true</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">rightIcon</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Ícono o nodo renderizado después de <code className="text-[#9EA2E2]">children</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabled</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Desactiva interacción, reduce opacidad al 50% y suprime gestos Framer Motion.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales fusionadas mediante <code className="text-[#9EA2E2]">cn</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">...props</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLMotionProps&lt;&apos;button&apos;&gt;</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Reenvía atributos nativos (<code className="text-[#9EA2E2]">type</code>, <code className="text-[#9EA2E2]">onClick</code>, <code className="text-[#9EA2E2]">aria-*</code>), <code className="text-[#9EA2E2]">ref</code> y props de Framer Motion.</td>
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
