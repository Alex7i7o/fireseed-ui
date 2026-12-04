/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { ConfirmModal } from '../components/ConfirmModal';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Keyboard,
  Layers,
  Palette,
  Rocket,
  ShieldAlert,
  Wand2
} from 'lucide-react';

// ==============================================================================
// CONSTANTES DE NAVEGACIÓN Y SNIPPETS COPIABLES (100% COMPILABLES)
// ==============================================================================

const QUICK_NAV_ITEMS = [
  { id: 'cm-quickstart', label: 'Quick Start' },
  { id: 'cm-anatomia', label: 'Anatomía' },
  { id: 'cm-variantes', label: 'Modos de Uso' },
  { id: 'cm-tailwind', label: 'Estilizado' },
  { id: 'cm-uso', label: 'Cuándo Usar' },
  { id: 'cm-a11y', label: 'Accesibilidad' },
  { id: 'cm-api', label: 'API y Tipos' }
] as const;

const codigoInstalacion = `# Incluye peerDependencies requeridas por Modal y FeedbackButton:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Conectá onConfirm (puede ser async) — ConfirmModal muestra carga y cierra al finalizar:
import { useState } from 'react';
import { ConfirmModal, Button } from 'fireseed-ui';

export function ConfirmacionBaja() {
  const [isOpen, setIsOpen] = useState(false);

  const handleEliminar = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
  };

  return (
    <>
      <Button variant="destructive" onClick={() => setIsOpen(true)}>
        Dar de Baja Alumno
      </Button>

      <ConfirmModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onConfirm={handleEliminar}
        title="¿Dar de baja alumno?"
        message="Esta acción cancelará todos los turnos futuros reservados. Esta operación no se puede deshacer."
        confirmText="Sí, dar de baja"
        cancelText="Volver atrás"
        isDestructive={true}
      />
    </>
  );
}`;

const codigoAnatomia = `import { ConfirmModal } from 'fireseed-ui';

// Composición interna de ConfirmModal:
// <Modal isOpen={isOpen} onClose={onClose} title={title}>
//   <div className="space-y-5">
//     <p className="whitespace-pre-wrap">{message}</p>
//     {children}                                      // Bloque extra opcional (resumen / advertencia)
//     <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
//       <Button variant="outline">{cancelText}</Button>
//       <FeedbackButton variant={isDestructive ? 'destructive' : 'solid'} />
//     </div>
//   </div>
// </Modal>

<ConfirmModal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  onConfirm={async () => await confirmarOperacion()}
  title="¿Publicar grilla mensual?"
  message="Las alumnas recibirán notificación inmediata de los nuevos horarios."
  isDestructive={false}
>
  {/* children opcional para mostrar contexto adicional antes de confirmar */}
  <div className="p-3 rounded-xl bg-[#120524] border border-[#9EA2E2]/20 text-xs">
    24 clases programadas · 142 cupos habilitados
  </div>
</ConfirmModal>`;

const codigoModos = `import { useState } from 'react';
import { ConfirmModal, Button } from 'fireseed-ui';

export function ModosConfirmacion() {
  const [modo, setModo] = useState<'none' | 'standard' | 'destructive' | 'context'>('none');

  const simularApi = () => new Promise<void>((res) => setTimeout(res, 1000));

  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="solid" onClick={() => setModo('standard')}>
        Confirmación Estándar
      </Button>
      <Button variant="destructive" onClick={() => setModo('destructive')}>
        Acción Destructiva
      </Button>
      <Button variant="outline" onClick={() => setModo('context')}>
        Con Contexto Extra (children)
      </Button>

      <ConfirmModal
        isOpen={modo === 'standard'}
        onClose={() => setModo('none')}
        onConfirm={simularApi}
        title="¿Publicar nuevos horarios?"
        message="Los turnos de Noviembre quedarán visibles para todas las alumnas activas."
        confirmText="Publicar ahora"
        isDestructive={false}
      />

      <ConfirmModal
        isOpen={modo === 'destructive'}
        onClose={() => setModo('none')}
        onConfirm={simularApi}
        title="¿Cancelar clase de Reformer?"
        message="Se liberarán las 6 camillas asignadas y se devolverá el crédito automáticamente."
        confirmText="Sí, cancelar clase"
        cancelText="Mantener clase"
        isDestructive={true}
      />

      <ConfirmModal
        isOpen={modo === 'context'}
        onClose={() => setModo('none')}
        onConfirm={simularApi}
        title="¿Cerrar liquidación mensual?"
        message="Verificá el resumen antes de emitir los comprobantes definitivos:"
        confirmText="Confirmar liquidación"
      >
        <div className="p-3.5 rounded-xl bg-[#120524] border border-[#FBBF24]/30 text-xs space-y-1">
          <div className="flex justify-between"><span>Clases dictadas</span><strong>64</strong></div>
          <div className="flex justify-between"><span>Total a liquidar</span><strong className="text-[#FBBF24]">$ 480.000</strong></div>
        </div>
      </ConfirmModal>
    </div>
  );
}`;

const codigoTailwind = `import { useState } from 'react';
import { ConfirmModal, Button } from 'fireseed-ui';

export function ConfirmacionConResumen() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="outline" onClick={() => setIsOpen(true)}>
        Revisar y Confirmar
      </Button>
      <ConfirmModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onConfirm={async () => {}}
        title="Confirmar migración de turnos"
        message={'Línea 1: Se reasignarán los turnos del Lunes.\\nLínea 2: message respeta saltos de línea con whitespace-pre-wrap.'}
      >
        {/* Estilizá el bloque extra con clases Tailwind directamente en children */}
        <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 p-3 text-xs text-amber-200">
          Recordá notificar a las instructoras antes del cierre de jornada.
        </div>
      </ConfirmModal>
    </>
  );
}`;

const codigoTipos = `import type { ConfirmModalProps } from 'fireseed-ui';`;

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function ConfirmModalDocs() {
  const [heroOpen, setHeroOpen] = useState(false);
  const [activeMode, setActiveMode] = useState<'none' | 'standard' | 'destructive' | 'context'>('none');
  const [lastResult, setLastResult] = useState<string | null>(null);

  const runAsyncDemo = async (label: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1100));
    setLastResult(label);
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* ==================================================================== */}
      {/* 1. ENCABEZADO DE IDENTIDAD + ÍNDICE COMPACTO                         */}
      {/* ==================================================================== */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <AlertTriangle className="w-3.5 h-3.5" />
            MOLÉCULA • DIÁLOGO DE CONFIRMACIÓN SEGURA
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          ConfirmModal
        </h1>

        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Diálogo especializado de confirmación operativa construido sobre <code className="text-[#FBBF24]">Modal</code> + <code className="text-[#FBBF24]">FeedbackButton</code>. Gestiona promesas asíncronas automáticamente (estado de carga + cierre al resolver), dispara háptica diferenciada (<code className="text-[#9EA2E2]">haptics.warning()</code> en acciones destructivas) y soporta contenido extra en <code className="text-[#9EA2E2]">children</code>.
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
      {/* 2. HERO PLAYGROUND                                                   */}
      {/* ==================================================================== */}
      <div className="space-y-4">
        <ComponentPlayground
          title="Probalo ahora — Confirmación Destructiva Asíncrona"
          description="Abrí el modal y tocá confirmar: FeedbackButton ejecuta la promesa async con feedback visual y cierra el diálogo automáticamente al completar:"
          code={codigoQuickStart}
          filename="ConfirmacionBaja.tsx"
          previewClassName="py-12 bg-[#0B0217] flex-col gap-3"
        >
          <Button variant="destructive" onClick={() => setHeroOpen(true)}>
            Dar de Baja Alumno
          </Button>
          {lastResult && (
            <span className="text-xs font-mono text-emerald-400">
              ✓ Última acción confirmada: {lastResult}
            </span>
          )}

          <ConfirmModal
            isOpen={heroOpen}
            onClose={() => setHeroOpen(false)}
            onConfirm={() => runAsyncDemo('Baja de alumno ejecutada')}
            title="¿Dar de baja alumno?"
            message="Esta acción cancelará todos los turnos futuros reservados. Esta operación no se puede deshacer."
            confirmText="Sí, dar de baja"
            cancelText="Volver atrás"
            isDestructive={true}
          />
        </ComponentPlayground>
      </div>

      {/* ==================================================================== */}
      {/* 3. INSTALACIÓN Y QUICK START (VISIBLE DIRECTO)                       */}
      {/* ==================================================================== */}
      <section id="cm-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Uso en 10 Segundos
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            No necesitás manejar un estado <code className="text-[#9EA2E2]">isLoading</code> manual: devolvé una <code className="text-[#FBBF24]">Promise</code> desde <code className="text-[#FBBF24]">onConfirm</code> y <code className="text-[#FBBF24]">ConfirmModal</code> bloquea el doble clic y cierra el diálogo cuando resuelve.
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
            Paso 2 — Importá los estilos y conectá tu acción asíncrona
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="ConfirmacionBaja.tsx" />
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4. ANATOMÍA Y COMPOSICIÓN                                            */}
      {/* ==================================================================== */}
      <section id="cm-anatomia" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía: Cómo Compone Modal + FeedbackButton
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">ConfirmModal</code> hereda gratis el Portal, el Bottom Sheet móvil, la trampa de foco y el cierre con Escape de <code className="text-[#FBBF24]">Modal</code>, sumando una barra de acción ergonómica:
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="AnatomiaConfirmModal.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Feedback Háptico</span>
            <p className="text-[#FFF6DF]/75">
              Al abrir con <code className="text-[#9EA2E2]">isDestructive=true</code> dispara <code className="text-[#9EA2E2]">haptics.warning()</code>; en modo normal dispara <code className="text-[#9EA2E2]">haptics.light()</code>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Botones Mobile-First</span>
            <p className="text-[#FFF6DF]/75">
              En móvil apila los botones con <code className="text-[#9EA2E2]">flex-col-reverse</code> (acción principal arriba, altura mínima 44px) y en escritorio los alinea a la derecha.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Cierre Post-Promise</span>
            <p className="text-[#FFF6DF]/75">
              Ejecuta <code className="text-[#9EA2E2]">await onConfirm()</code> y solo al resolverse llama <code className="text-[#9EA2E2]">onClose()</code>; si la promesa falla, <code className="text-[#9EA2E2]">FeedbackButton</code> muestra el estado de error sin cerrar abruptamente.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 5. MODOS DE USO                                                      */}
      {/* ==================================================================== */}
      <section id="cm-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Modos de Uso: Estándar, Destructivo y con Contexto Extra
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Usá <code className="text-[#FBBF24]">isDestructive=&#123;false&#125;</code> para aprobaciones regulares, <code className="text-[#FBBF24]">isDestructive=&#123;true&#125;</code> para bajas irreversibles y <code className="text-[#FBBF24]">children</code> para mostrar tablas resumen o advertencias antes del clic final:
          </p>
        </div>

        <ComponentPlayground
          title="3 Escenarios Reales de Confirmación"
          description="Probá cada botón para comparar el estilo visual del botón de confirmación y el slot children:"
          code={codigoModos}
          filename="ModosConfirmacion.tsx"
          previewClassName="py-10 bg-[#0B0217] flex-wrap gap-3"
        >
          <Button variant="solid" onClick={() => setActiveMode('standard')}>
            Confirmación Estándar
          </Button>
          <Button variant="destructive" onClick={() => setActiveMode('destructive')}>
            Acción Destructiva
          </Button>
          <Button variant="outline" onClick={() => setActiveMode('context')}>
            Con Contexto Extra (children)
          </Button>

          <ConfirmModal
            isOpen={activeMode === 'standard'}
            onClose={() => setActiveMode('none')}
            onConfirm={() => runAsyncDemo('Horarios publicados')}
            title="¿Publicar nuevos horarios?"
            message="Los turnos de Noviembre quedarán visibles para todas las alumnas activas inmediatamente."
            confirmText="Publicar ahora"
            isDestructive={false}
          />

          <ConfirmModal
            isOpen={activeMode === 'destructive'}
            onClose={() => setActiveMode('none')}
            onConfirm={() => runAsyncDemo('Clase de Reformer cancelada')}
            title="¿Cancelar clase de Reformer?"
            message="Se liberarán las 6 camillas asignadas y se devolverá el crédito automáticamente."
            confirmText="Sí, cancelar clase"
            cancelText="Mantener clase"
            isDestructive={true}
          />

          <ConfirmModal
            isOpen={activeMode === 'context'}
            onClose={() => setActiveMode('none')}
            onConfirm={() => runAsyncDemo('Liquidación mensual cerrada')}
            title="¿Cerrar liquidación mensual?"
            message="Verificá el resumen antes de emitir los comprobantes definitivos:"
            confirmText="Confirmar liquidación"
          >
            <div className="p-3.5 rounded-xl bg-[#120524] border border-[#FBBF24]/30 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#9EA2E2]">Clases dictadas</span>
                <strong className="text-[#FFF6DF]">64</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9EA2E2]">Total a liquidar</span>
                <strong className="text-[#FBBF24] font-mono">$ 480.000</strong>
              </div>
            </div>
          </ConfirmModal>
        </ComponentPlayground>
      </section>

      {/* ==================================================================== */}
      {/* 6. ESTILIZADO CON TAILWIND CSS                                       */}
      {/* ==================================================================== */}
      <section id="cm-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-[#FBBF24]" />
            Personalización con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Por diseño intencional de consistencia de seguridad, <code className="text-[#FBBF24]">ConfirmModal</code> mantiene fijos el ancho del diálogo y los botones de acción, pero podés estilizar libremente el contenido contextual inyectado en <code className="text-[#FBBF24]">children</code> y usar saltos de línea en <code className="text-[#FBBF24]">message</code>.
          </p>
        </div>

        <CodeBlock code={codigoTailwind} language="tsx" filename="ConfirmacionConResumen.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Saltos de línea en message</span>
            <p className="text-[#FFF6DF]/75">
              El párrafo de <code className="text-[#9EA2E2]">message</code> usa <code className="text-[#9EA2E2]">whitespace-pre-wrap</code>, por lo que respeta <code className="text-[#9EA2E2]">\n</code> sin necesidad de JSX manual.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Slot children extensible</span>
            <p className="text-[#FFF6DF]/75">
              Usá <code className="text-[#9EA2E2]">children</code> para tarjetitas KPI, listas de registros afectados o checkboxes de verificación con clases Tailwind.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 7. CUÁNDO USAR / CUÁNDO NO USAR + ACCESIBILIDAD                      */}
      {/* ==================================================================== */}
      <section id="cm-uso" className="space-y-4 scroll-mt-24">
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
              <li>Eliminar registros, dar de baja suscripciones o cancelar reservas con impacto real en clientes.</li>
              <li>Operaciones financieras o cierres masivos que requieren una pausa consciente antes de disparar una petición <code className="text-emerald-300">POST/DELETE</code>.</li>
              <li>Flujos donde querés proteger contra doble envío gracias al estado de carga integrado de <code className="text-emerald-300">FeedbackButton</code>.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Acciones triviales y fácilmente reversibles (ej. archivar un filtro o cambiar una pestaña): agrega fatiga de confirmación.</li>
              <li>Formularios completos con múltiples campos editables (usá <code className="text-rose-300">Modal</code> o <code className="text-rose-300">Drawer</code>).</li>
              <li>Mensajes informativos sin decisión binaria (usá <code className="text-rose-300">Callout</code>).</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="cm-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Tecla / Comportamiento</th>
                <th className="p-3">Acción Automática (heredada de Modal)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Escape</td>
                <td className="p-3">Cancela de forma segura invocando <code className="text-[#9EA2E2]">onClose()</code> sin ejecutar <code className="text-[#9EA2E2]">onConfirm</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Tab / Shift + Tab</td>
                <td className="p-3">Mantiene el foco atrapado entre el botón cerrar, cualquier control dentro de <code className="text-[#9EA2E2]">children</code>, el botón Cancelar y el botón Confirmar.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Roles WAI-ARIA</td>
                <td className="p-3">Expone <code className="text-[#9EA2E2]">role=&quot;dialog&quot;</code>, <code className="text-[#9EA2E2]">aria-modal=&quot;true&quot;</code> y <code className="text-[#9EA2E2]">aria-labelledby</code> vinculado a <code className="text-[#9EA2E2]">title</code>, con retorno automático del foco al disparador al cerrarse.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Respeta <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> de Framer Motion eliminando animaciones de entrada/salida de <code className="text-[#9EA2E2]">Modal</code> y micro-movimientos de <code className="text-[#9EA2E2]">FeedbackButton</code>.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 8. REFERENCIA COMPLETA DE API (9 PROPS REALES + TIPOS)               */}
      {/* ==================================================================== */}
      <section id="cm-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — ConfirmModal (9 props)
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
                  <td className="p-3 font-mono text-[#FBBF24]">isOpen</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Controla la visibilidad del diálogo y dispara el feedback háptico correspondiente al abrirse.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onClose</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">() =&gt; void</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Callback invocado al cancelar, pulsar Escape/backdrop o automáticamente al finalizar <code className="text-[#9EA2E2]">onConfirm</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onConfirm</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">() =&gt; Promise&lt;unknown&gt; | void</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Acción ejecutada por <code className="text-[#9EA2E2]">FeedbackButton</code>. Si devuelve una promesa, muestra spinner y cierra solo al resolverse.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">title</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;¿Confirmar acción?&apos;</td>
                  <td className="p-3">Título mostrado en la cabecera del <code className="text-[#9EA2E2]">Modal</code> subyacente.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">message</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Texto descriptivo principal del impacto de la acción (respeta saltos de línea con <code className="text-[#9EA2E2]">whitespace-pre-wrap</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">confirmText</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;Confirmar&apos;</td>
                  <td className="p-3">Etiqueta inicial del botón <code className="text-[#9EA2E2]">FeedbackButton</code> de confirmación.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">cancelText</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;Cancelar&apos;</td>
                  <td className="p-3">Etiqueta del botón secundario <code className="text-[#9EA2E2]">outline</code> que dispara <code className="text-[#9EA2E2]">onClose</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">isDestructive</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Si es <code className="text-[#9EA2E2]">true</code>, aplica variante <code className="text-[#9EA2E2]">destructive</code> al botón principal y dispara <code className="text-[#9EA2E2]">haptics.warning()</code> al abrir.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">children</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Contenido opcional renderizado entre <code className="text-[#9EA2E2]">message</code> y el pie de botones (ej. resumen de impacto o advertencia).</td>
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
            Importá <code className="text-[#FBBF24]">ConfirmModalProps</code> desde la raíz de <code className="text-[#FBBF24]">fireseed-ui</code> para construir diálogos de confirmación tipados por entidad:
          </p>
          <CodeBlock code={codigoTipos} language="tsx" filename="TypesImport.ts" />
        </div>
      </section>
    </div>
  );
}
