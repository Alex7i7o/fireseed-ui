/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { FeedbackButton } from '../components/FeedbackButton';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  Keyboard,
  Layers,
  Rocket,
  ShieldAlert,
  Sparkles,
  Wind,
  XCircle
} from 'lucide-react';

const QUICK_NAV_ITEMS = [
  { id: 'fb-quickstart', label: 'Quick Start' },
  { id: 'fb-variantes', label: 'Variantes y Controlado' },
  { id: 'fb-tailwind', label: 'Tailwind CSS' },
  { id: 'fb-uso', label: 'Cuándo Usar' },
  { id: 'fb-a11y', label: 'Accesibilidad' },
  { id: 'fb-api', label: 'API & Tipos' }
];

const codigoInstalacion = `# Incluye peerDependencies requeridas por las transiciones Framer Motion e iconos:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una vez:
import 'fireseed-ui/style.css';

// 2. Pasá un handler async a onClick: FeedbackButton gestiona idle -> loading -> success:
import { FeedbackButton } from 'fireseed-ui';

export function BotonGuardar() {
  const handleSave = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1400));
  };

  return (
    <FeedbackButton
      initialText="Guardar Cambios"
      loadingText="Guardando..."
      successText="¡Guardado!"
      onClick={handleSave}
    />
  );
}`;

const codigoVariantesYControlado = `import { useState } from 'react';
import { FeedbackButton } from 'fireseed-ui';
import { Sparkles } from 'lucide-react';

export function DemoVariantesYControlado() {
  const [estado, setEstado] = useState<'idle' | 'loading' | 'success'>('idle');

  const simularAsync = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
  };

  return (
    <div className="space-y-6 w-full">
      {/* Variantes automáticas con promesa */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <FeedbackButton initialText="Solid (Default)" loadingText="Enviando..." variant="solid" onClick={simularAsync} />
        <FeedbackButton initialText="Glow" loadingText="Procesando..." successText="¡Listo!" variant="glow" onClick={simularAsync} />
        <FeedbackButton initialText="Inset" variant="inset" onClick={simularAsync} />
        <FeedbackButton initialText="Outline" variant="outline" onClick={simularAsync} />
        <FeedbackButton initialText="Ghost" variant="ghost" onClick={simularAsync} />
        <FeedbackButton initialText="Eliminar" loadingText="Borrando..." successText="Eliminado" variant="destructive" onClick={simularAsync} />
      </div>

      {/* Modo controlado externo vía prop status */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-4 border-t border-[#9EA2E2]/15">
        <FeedbackButton
          initialText="Publicar Campaña"
          loadingText="Publicando..."
          successText="¡Publicada!"
          successIcon={<Sparkles className="w-4 h-4 shrink-0" />}
          status={estado}
          size="md"
        />
        <div className="flex gap-1.5">
          {(['idle', 'loading', 'success'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setEstado(s)}
              className="px-2.5 py-1 rounded-lg bg-[#241142] text-xs font-mono text-[#9EA2E2] hover:text-[#FBBF24] cursor-pointer"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}`;

const codigoTailwind = `import { FeedbackButton } from 'fireseed-ui';

export function FeedbackConTailwind() {
  const simular = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md">
      <FeedbackButton
        initialText="Confirmar Pedido"
        loadingText="Validando..."
        successText="Confirmado"
        size="lg"
        onClick={simular}
        className="w-full sm:flex-1 rounded-full tracking-wide"
      />
      <FeedbackButton
        initialText="Copiar Token"
        successText="Copiado"
        size="sm"
        successDurationMs={1200}
        onClick={simular}
        className="bg-emerald-500 text-[#120524] hover:bg-emerald-400 rounded-lg"
      />
    </div>
  );
}`;

const codigoTipos = `import type { FeedbackButtonProps } from 'fireseed-ui';

// Ejemplo de botón de submit tipado sobre FeedbackButtonProps:
export interface SubmitAsyncProps extends Omit<FeedbackButtonProps, 'initialText'> {
  label: string;
}`;

export function FeedbackButtonDocs() {
  const [controlledStatus, setControlledStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleDemoAction = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1300));
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA COMPACTA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <Sparkles className="w-3.5 h-3.5" />
            MOLÉCULA • ACCIÓN CON ESTADO ASÍNCRONO
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          FeedbackButton
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Botón con máquina de estados integrada (<code className="text-[#FBBF24]">idle</code> → <code className="text-[#FBBF24]">loading</code> → <code className="text-[#FBBF24]">success</code>) que detecta automáticamente promesas en <code className="text-[#9EA2E2]">onClick</code> o se controla desde afuera vía <code className="text-[#9EA2E2]">status</code>. Bloquea su ancho durante la transición para eliminar layout shift.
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
        title="Probalo ahora — Transición Automática por Promesa"
        description="Hacé clic en el botón por defecto (variant='solid') para sentir el bloqueo de ancho, el spinner y la confirmación."
        code={codigoQuickStart}
        filename="BotonGuardar.tsx"
        previewClassName="p-8 sm:p-12 bg-[#0B0217]"
      >
        <FeedbackButton
          initialText="Guardar Cambios"
          loadingText="Guardando..."
          successText="¡Guardado!"
          onClick={handleDemoAction}
        />
      </ComponentPlayground>

      {/* 3. INSTALACIÓN & QUICK START */}
      <section id="fb-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Si <code className="text-[#FBBF24]">onClick</code> devuelve una <code className="text-[#9EA2E2]">Promise</code>, el botón pasa solo a <code className="text-[#9EA2E2]">loading</code>, muestra <code className="text-[#9EA2E2]">success</code> al resolver y vuelve a <code className="text-[#9EA2E2]">idle</code> tras <code className="text-[#9EA2E2]">successDurationMs</code>. Si la promesa rechaza, vuelve a <code className="text-[#9EA2E2]">idle</code> y relanza el error.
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
            Paso 2 — Importá estilos y conectá tu acción asíncrona
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="BotonGuardar.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES Y RECETA CONTROLADA */}
      <section id="fb-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Variantes y Modo Controlado Externo
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Soporta las 6 variantes visuales (<code className="text-[#FBBF24]">solid</code>, <code className="text-[#FBBF24]">glow</code>, <code className="text-[#FBBF24]">inset</code>, <code className="text-[#FBBF24]">outline</code>, <code className="text-[#FBBF24]">ghost</code>, <code className="text-[#FBBF24]">destructive</code>), 3 tamaños (<code className="text-[#9EA2E2]">sm</code>, <code className="text-[#9EA2E2]">md</code>, <code className="text-[#9EA2E2]">lg</code>) y control explícito vía <code className="text-[#FBBF24]">status</code> (ideal para React Query / mutaciones).
          </p>
        </div>

        <ComponentPlayground
          title="Variantes Asíncronas y Control Manual de Status"
          description="Arriba: cada botón gestiona su propia promesa. Abajo: conmutá el estado desde botones externos usando la prop status."
          code={codigoVariantesYControlado}
          filename="DemoVariantesYControlado.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="space-y-6 w-full">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <FeedbackButton initialText="Solid" loadingText="Enviando..." variant="solid" onClick={handleDemoAction} />
              <FeedbackButton initialText="Glow" loadingText="Procesando..." successText="¡Listo!" variant="glow" onClick={handleDemoAction} />
              <FeedbackButton initialText="Inset" variant="inset" onClick={handleDemoAction} />
              <FeedbackButton initialText="Outline" variant="outline" onClick={handleDemoAction} />
              <FeedbackButton initialText="Ghost" variant="ghost" onClick={handleDemoAction} />
              <FeedbackButton initialText="Eliminar" loadingText="Borrando..." successText="Eliminado" variant="destructive" onClick={handleDemoAction} />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-5 border-t border-[#9EA2E2]/15">
              <FeedbackButton
                initialText="Publicar Campaña"
                loadingText="Publicando..."
                successText="¡Publicada!"
                successIcon={<Sparkles className="w-4 h-4 shrink-0" />}
                status={controlledStatus}
              />
              <div className="flex items-center gap-1.5 bg-[#120524] p-1 rounded-xl border border-[#9EA2E2]/20">
                {(['idle', 'loading', 'success'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setControlledStatus(s)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                      controlledStatus === s
                        ? 'bg-[#FBBF24] text-[#120524]'
                        : 'text-[#9EA2E2] hover:text-[#FFF6DF]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="fb-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Acepta <code className="text-[#9EA2E2]">className</code> fusionado con <code className="text-[#9EA2E2]">cn()</code> y la prop <code className="text-[#9EA2E2]">style</code> (respetando el <code className="text-[#9EA2E2]">minWidth</code> dinámico cuando <code className="text-[#FBBF24]">preserveWidth</code> está activo). Podés sobrescribir bordes (<code className="text-[#FBBF24]">rounded-full</code>), anchos (<code className="text-[#FBBF24]">w-full</code>) o colores de fondo sin perder el spinner ni las transiciones.
          </p>
        </div>

        <ComponentPlayground
          title="Personalización con Utilidades Tailwind"
          description="Sobrescritura de tamaño, radio de borde y colores manteniendo la máquina de estados intacta."
          code={codigoTailwind}
          filename="FeedbackConTailwind.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md">
            <FeedbackButton
              initialText="Confirmar Pedido"
              loadingText="Validando..."
              successText="Confirmado"
              size="lg"
              onClick={handleDemoAction}
              className="w-full sm:flex-1 rounded-full tracking-wide"
            />
            <FeedbackButton
              initialText="Copiar Token"
              successText="Copiado"
              size="sm"
              successDurationMs={1200}
              onClick={handleDemoAction}
              className="bg-emerald-500 text-[#120524] hover:bg-emerald-400 rounded-lg"
            />
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="fb-uso" className="space-y-4 scroll-mt-24">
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
              <li>Mutaciones asíncronas (guardar formularios, procesar pagos, enviar invitaciones) donde conviene prevenir doble clic.</li>
              <li>Barras de acciones con botones contiguos donde <code className="text-emerald-300">preserveWidth</code> evita que los vecinos salten al cambiar de texto.</li>
              <li>Integraciones con TanStack Query o Zustand sincronizando <code className="text-emerald-300">status</code> con el estado de la mutación.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Navegación instantánea o apertura de modales (usá <code className="text-rose-300">Button</code> estándar).</li>
              <li>Flujos destructivos críticos sin confirmación previa: combinalo con <code className="text-rose-300">ConfirmModal</code>.</li>
              <li>Operaciones con errores complejos que requieran mensajes detallados dentro del botón (capturá el rechazo y mostrá un <code className="text-rose-300">Callout</code>).</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="fb-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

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
                <td className="p-3 font-mono text-[#FBBF24]">Tab / Enter / Space</td>
                <td className="p-3">Elemento nativo <code className="text-[#9EA2E2]">&lt;button&gt;</code> con foco visible (<code className="text-[#9EA2E2]">focus-visible:ring-2 focus-visible:ring-accent</code>) y activación completa por teclado.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Bloqueo anti doble-clic</td>
                <td className="p-3">Aplica <code className="text-[#9EA2E2]">disabled</code> nativo automáticamente mientras <code className="text-[#9EA2E2]">status !== &apos;idle&apos;</code>, impidiendo re-envíos accidentales.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Retroalimentación háptica</td>
                <td className="p-3">Dispara <code className="text-[#9EA2E2]">haptics.light()</code> al pulsar, <code className="text-[#9EA2E2]">haptics.success()</code> al completar y <code className="text-[#9EA2E2]">haptics.error()</code> si falla la promesa (desactivable vía <code className="text-[#9EA2E2]">{'enableHaptics={false}'}</code>).</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Las transiciones internas usan <code className="text-[#9EA2E2]">AnimatePresence</code> de Framer Motion (200ms). Bajo <code className="text-[#9EA2E2]">MotionConfig reducedMotion=&quot;user&quot;</code>, el cambio de estado reduce escala/movimiento a un intercambio directo.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="fb-api" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — FeedbackButton
          </h2>
          <p className="text-xs text-[#FFF6DF]/75">
            Extiende <code className="text-[#9EA2E2]">Omit&lt;ButtonProps, &apos;onClick&apos;&gt;</code> (incluye atributos nativos de <code className="text-[#9EA2E2]">HTMLMotionProps&lt;&apos;button&apos;&gt;</code> como <code className="text-[#9EA2E2]">type</code>, <code className="text-[#9EA2E2]">aria-label</code>, <code className="text-[#9EA2E2]">form</code> y <code className="text-[#9EA2E2]">style</code>).
          </p>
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
                  <td className="p-3 font-mono text-[#FBBF24]">initialText</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Contenido visible en estado <code className="text-[#9EA2E2]">idle</code> (si está vacío, cae en <code className="text-[#9EA2E2]">children</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">loadingText</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">initialText | &apos;Cargando...&apos;</td>
                  <td className="p-3">Texto mostrado junto al spinner giratorio en estado <code className="text-[#9EA2E2]">loading</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">successText</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;Completado&apos;</td>
                  <td className="p-3">Texto mostrado en negrita junto al icono de éxito en estado <code className="text-[#9EA2E2]">success</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">successIcon</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">&lt;Check /&gt;</td>
                  <td className="p-3">Icono personalizado para reemplazar la tilde estándar en el estado <code className="text-[#9EA2E2]">success</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">status</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;idle&apos; | &apos;loading&apos; | &apos;success&apos;</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Activa el modo controlado externo. Cuando se provee, desactiva los cambios automáticos de estado interno.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">successDurationMs</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">2000</td>
                  <td className="p-3">Milisegundos que permanece en estado <code className="text-[#9EA2E2]">success</code> antes de regresar a <code className="text-[#9EA2E2]">idle</code> (solo en modo no controlado).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">preserveWidth</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Bloquea <code className="text-[#9EA2E2]">minWidth</code> al ancho real del botón al pulsarlo y lo libera suavemente 300ms tras volver a <code className="text-[#9EA2E2]">idle</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onClick</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(e: MouseEvent) =&gt; Promise&lt;unknown&gt; | void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Acción ejecutada al hacer clic. Si retorna una promesa rechazada, dispara háptica de error, vuelve a <code className="text-[#9EA2E2]">idle</code> y relanza la excepción.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">variant</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;solid&apos; | &apos;glow&apos; | &apos;inset&apos; | &apos;outline&apos; | &apos;ghost&apos; | &apos;destructive&apos;</td>
                  <td className="p-3 font-mono">&apos;solid&apos;</td>
                  <td className="p-3">Variante visual heredada del sistema <code className="text-[#9EA2E2]">Button</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">size</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;sm&apos; | &apos;md&apos; | &apos;lg&apos;</td>
                  <td className="p-3 font-mono">&apos;md&apos;</td>
                  <td className="p-3">Escala de altura y padding (<code className="text-[#9EA2E2]">36px</code>, <code className="text-[#9EA2E2]">44px</code> o <code className="text-[#9EA2E2]">48px</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Habilita vibración háptica en clic, éxito y error.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabled</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Deshabilita la interacción manualmente (adicional al bloqueo automático durante <code className="text-[#9EA2E2]">loading</code> / <code className="text-[#9EA2E2]">success</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className / style</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string / CSSProperties</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind y estilos inline fusionados sobre el botón raíz.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="FeedbackButtonTypes.ts" />
        </div>
      </section>
    </div>
  );
}
