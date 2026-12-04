/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Modal } from '../components/Modal';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  AppWindow,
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
  { id: 'modal-quickstart', label: 'Quick Start' },
  { id: 'modal-anatomia', label: 'Anatomía' },
  { id: 'modal-variantes', label: 'Modos de Uso' },
  { id: 'modal-tailwind', label: 'Tailwind CSS' },
  { id: 'modal-uso', label: 'Cuándo Usar' },
  { id: 'modal-a11y', label: 'Accesibilidad' },
  { id: 'modal-api', label: 'API y Tipos' }
] as const;

const codigoInstalacion = `# Incluye peerDependencies requeridas por las transiciones de diálogo y bottom sheet:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Controlá la apertura con useState y pasá title, description y children:
import { useState } from 'react';
import { Modal, Button } from 'fireseed-ui';

export function ModalReserva() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="solid" onClick={() => setIsOpen(true)}>
        Abrir Modal
      </Button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Detalles de la Reserva"
        description="Información sincronizada en tiempo real"
      >
        <p className="text-sm text-[#FFF6DF]/80">
          En escritorio se muestra centrado con resorte de escala. En pantallas menores a 640px
          se transforma automáticamente en un Bottom Sheet anclado a la base.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="outline" onClick={() => setIsOpen(false)}>
            Cancelar
          </Button>
          <Button variant="solid" onClick={() => setIsOpen(false)}>
            Entendido
          </Button>
        </div>
      </Modal>
    </>
  );
}`;

const codigoAnatomia = `import { Modal } from 'fireseed-ui';

// Árbol que Modal monta vía createPortal(..., document.body):
// <AnimatePresence>
//   <div className="fixed inset-0 z-50">          // Capa de apilamiento aislada
//     <motion.div onClick={onClose} />            // Backdrop Scrim (bg-black/75 + blur)
//     <motion.div role="dialog" aria-modal="true"> // Contenedor Modal / Bottom Sheet
//       {/* En <= 640px: tirador táctil clickable (grabber handle) */}
//       {/* Header opcional si existen title o showCloseButton */}
//       {/* Cuerpo scrolleable con overscroll-contain: {children} */}
//     </motion.div>
//   </div>
// </AnimatePresence>

<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Título conectado con aria-labelledby"
  description="Descripción conectada con aria-describedby"
  showCloseButton={true}
>
  {/* Tu contenido o formulario */}
</Modal>`;

const codigoModos = `import { useState } from 'react';
import { Modal, Button } from 'fireseed-ui';

export function ModosModal() {
  const [modo, setModo] = useState<'none' | 'wide' | 'bare' | 'scroll'>('none');

  return (
    <div className="flex flex-wrap gap-3">
      <Button variant="solid" onClick={() => setModo('wide')}>
        Modal Ancho (max-w-2xl)
      </Button>
      <Button variant="outline" onClick={() => setModo('bare')}>
        Sin Cabecera (showCloseButton=false)
      </Button>
      <Button variant="ghost" onClick={() => setModo('scroll')}>
        Contenido Largo Scrolleable
      </Button>

      <Modal
        isOpen={modo === 'wide'}
        onClose={() => setModo('none')}
        title="Ficha Ampliada"
        description="Sobreescribí max-w-lg desde className"
        className="max-w-2xl"
      >
        <p className="text-sm text-[#FFF6DF]/80">Ideal para formularios en 2 columnas.</p>
      </Modal>

      <Modal
        isOpen={modo === 'bare'}
        onClose={() => setModo('none')}
        showCloseButton={false}
      >
        <div className="text-center space-y-4 py-2">
          <h3 className="text-lg font-bold text-[#FBBF24]">Pago Confirmado</h3>
          <p className="text-xs text-[#FFF6DF]/80">Sin barra superior para flujos focalizados.</p>
          <Button variant="solid" onClick={() => setModo('none')}>Continuar</Button>
        </div>
      </Modal>

      <Modal
        isOpen={modo === 'scroll'}
        onClose={() => setModo('none')}
        title="Términos y Reglamento"
        description="El encabezado queda fijo mientras el cuerpo hace scroll interno"
      >
        <div className="space-y-4 text-xs text-[#FFF6DF]/80">
          <p>El cuerpo usa overscroll-contain y max-h-[88vh] (90dvh en mobile).</p>
        </div>
      </Modal>
    </div>
  );
}`;

const codigoTailwind = `import { useState } from 'react';
import { Modal, Button } from 'fireseed-ui';

export function ModalPersonalizado() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Abrir Modal Dorado</Button>
      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Plan Premium"
        description="Personalizado con Tailwind CSS vía className"
        className="max-w-xl bg-[#1A0B2E] border-[#FBBF24]/40 shadow-[0_0_50px_rgba(251,191,36,0.18)]"
      >
        <p className="text-sm text-[#FFF6DF]/80">
          cn() fusiona tus clases con los estilos base sin romper el layout responsive ni el safe-area inferior.
        </p>
      </Modal>
    </>
  );
}`;

const codigoTipos = `import type { ModalProps } from 'fireseed-ui';
// Hook auxiliar también exportado junto a Modal:
import { useMediaQuery } from 'fireseed-ui';`;

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function ModalDocs() {
  const [heroOpen, setHeroOpen] = useState(false);
  const [activeMode, setActiveMode] = useState<'none' | 'wide' | 'bare' | 'scroll'>('none');

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* ==================================================================== */}
      {/* 1. ENCABEZADO DE IDENTIDAD + ÍNDICE COMPACTO                         */}
      {/* ==================================================================== */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <AppWindow className="w-3.5 h-3.5" />
            MOLÉCULA • DIÁLOGO HÍBRIDO &amp; BOTTOM SHEET
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Modal
        </h1>

        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Diálogo accesible híbrido montado vía <code className="text-[#FBBF24]">createPortal</code> en <code className="text-[#9EA2E2]">document.body</code>. En escritorio se presenta centrado con física de resorte y en móviles (<code className="text-[#9EA2E2]">&lt;= 640px</code>) muta automáticamente a un <strong>Bottom Sheet</strong> nativo con tirador táctil, compensación de scrollbar, trampa de foco WAI-ARIA y soporte de zona segura (<code className="text-[#9EA2E2]">safe-area-inset-bottom</code>).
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
          title="Probalo ahora — Modal Responsivo + Bottom Sheet"
          description="Abrí el diálogo y probá navegar con Tab, cerrarlo con Escape o achicar el ancho de tu ventana debajo de 640px para ver la transformación a Bottom Sheet:"
          code={codigoQuickStart}
          filename="ModalReserva.tsx"
          previewClassName="py-12 bg-[#0B0217] flex-col gap-3"
        >
          <Button variant="glow" onClick={() => setHeroOpen(true)}>
            Abrir Modal Responsivo
          </Button>
          <span className="text-[11px] font-mono text-[#9EA2E2]/70">
            Atajos activos al abrir: Escape para cerrar · Tab atrapado dentro del diálogo
          </span>

          <Modal
            isOpen={heroOpen}
            onClose={() => setHeroOpen(false)}
            title="Detalles de la Reserva"
            description="Información sincronizada en tiempo real"
          >
            <div className="space-y-4 text-sm text-[#FFF6DF]/80">
              <p>
                Este modal se monta en un Portal directo sobre <code className="text-[#FBBF24]">document.body</code> para evitar problemas de <code className="text-[#9EA2E2]">z-index</code> u <code className="text-[#9EA2E2]">overflow-hidden</code> en contenedores padres, compensando el ancho del scrollbar para evitar saltos de layout.
              </p>
              <div className="p-4 rounded-xl bg-[#241142]/60 border border-[#9EA2E2]/20 text-xs font-mono text-[#FBBF24]">
                Redimensioná la ventana debajo de 640px para verlo anclado a la base con tirador táctil.
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <Button variant="outline" onClick={() => setHeroOpen(false)}>
                  Cancelar
                </Button>
                <Button variant="solid" onClick={() => setHeroOpen(false)}>
                  Aceptar
                </Button>
              </div>
            </div>
          </Modal>
        </ComponentPlayground>
      </div>

      {/* ==================================================================== */}
      {/* 3. INSTALACIÓN Y QUICK START (VISIBLE DIRECTO)                       */}
      {/* ==================================================================== */}
      <section id="modal-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Uso en 10 Segundos
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Instalá <code className="text-[#FBBF24]">fireseed-ui</code> con sus peer dependencies, importá los estilos una vez y controlá <code className="text-[#FBBF24]">Modal</code> con un booleano en <code className="text-[#9EA2E2]">useState</code>:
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
            Paso 2 — Importá los estilos y montá tu diálogo
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="ModalReserva.tsx" />
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4. ANATOMÍA DEL PORTAL Y CAPAS INTERNAS                              */}
      {/* ==================================================================== */}
      <section id="modal-anatomia" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía: Portal, Backdrop y Layout Híbrido
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">Modal</code> encapsula cinco capas coordinadas sin requerir sub-componentes obligatorios, adaptando automáticamente geometría y animación según el viewport (<code className="text-[#9EA2E2]">useMediaQuery(&apos;(max-width: 640px)&apos;)</code>):
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="AnatomiaModal.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">1. Portal + Scroll Lock</span>
            <p className="text-[#FFF6DF]/75">
              Monta en <code className="text-[#9EA2E2]">document.body</code> con <code className="text-[#9EA2E2]">z-50</code>, bloquea el scroll del fondo y compensa <code className="text-[#9EA2E2]">paddingRight</code> según el ancho exacto de la barra de desplazamiento.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">2. Backdrop Scrim</span>
            <p className="text-[#FFF6DF]/75">
              Fondo <code className="text-[#9EA2E2]">bg-black/75 backdrop-blur-md</code> con <code className="text-[#9EA2E2]">aria-hidden=&quot;true&quot;</code>; un clic fuera de la caja invoca <code className="text-[#9EA2E2]">onClose</code>.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">3. Cabecera Condicional + Grabber</span>
            <p className="text-[#FFF6DF]/75">
              En móvil renderiza el tirador táctil superior. Si pasás <code className="text-[#9EA2E2]">showCloseButton=&#123;false&#125;</code> y omitís <code className="text-[#9EA2E2]">title</code>, la barra superior no se monta.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">4. Cuerpo Scrolleable Aislado</span>
            <p className="text-[#FFF6DF]/75">
              Envuelve <code className="text-[#9EA2E2]">children</code> con <code className="text-[#9EA2E2]">overflow-y-auto overscroll-contain</code> y altura tope (<code className="text-[#9EA2E2]">max-h-[88vh]</code> / <code className="text-[#9EA2E2]">max-h-[90dvh]</code>).
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 5. MODOS DE USO                                                      */}
      {/* ==================================================================== */}
      <section id="modal-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Modos de Uso Comunes
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Adaptá <code className="text-[#FBBF24]">Modal</code> para formularios anchos, confirmaciones minimalistas sin cabecera o lectura de documentos largos con cabecera fija:
          </p>
        </div>

        <ComponentPlayground
          title="Ancho Personalizado, Sin Cabecera y Scroll Interno"
          description="Hacé clic en cualquiera de los 3 escenarios para probar su comportamiento real:"
          code={codigoModos}
          filename="ModosModal.tsx"
          previewClassName="py-10 bg-[#0B0217] flex-wrap gap-3"
        >
          <Button variant="solid" onClick={() => setActiveMode('wide')}>
            Modal Ancho (max-w-2xl)
          </Button>
          <Button variant="outline" onClick={() => setActiveMode('bare')}>
            Sin Cabecera (showCloseButton=false)
          </Button>
          <Button variant="ghost" onClick={() => setActiveMode('scroll')}>
            Contenido Largo Scrolleable
          </Button>

          <Modal
            isOpen={activeMode === 'wide'}
            onClose={() => setActiveMode('none')}
            title="Ficha Ampliada del Alumno"
            description="Ancho expandido mediante className='max-w-2xl'"
            className="max-w-2xl"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-[#120524]/80 border border-[#9EA2E2]/20 space-y-1">
                <span className="font-mono text-[#FBBF24] uppercase">Plan Vigente</span>
                <p className="text-sm font-bold text-[#FFF6DF]">Pack 12 Clases Reformer</p>
                <p className="text-[#9EA2E2]">Renovación automática el día 01</p>
              </div>
              <div className="p-4 rounded-xl bg-[#120524]/80 border border-[#9EA2E2]/20 space-y-1">
                <span className="font-mono text-[#FBBF24] uppercase">Asistencia Mes</span>
                <p className="text-sm font-bold text-emerald-400">9 / 12 clases completadas</p>
                <p className="text-[#9EA2E2]">3 créditos disponibles</p>
              </div>
            </div>
            <div className="flex justify-end pt-5">
              <Button variant="solid" onClick={() => setActiveMode('none')}>
                Cerrar Ficha
              </Button>
            </div>
          </Modal>

          <Modal
            isOpen={activeMode === 'bare'}
            onClose={() => setActiveMode('none')}
            showCloseButton={false}
          >
            <div className="text-center space-y-4 py-2">
              <div className="w-12 h-12 mx-auto rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
                  Reserva Confirmada
                </h3>
                <p className="text-xs text-[#9EA2E2] max-w-xs mx-auto">
                  Omitir <code className="text-[#FBBF24]">title</code> y desactivar <code className="text-[#FBBF24]">showCloseButton</code> ofrece un lienzo limpio para pantallas de éxito.
                </p>
              </div>
              <Button variant="solid" className="w-full" onClick={() => setActiveMode('none')}>
                Continuar
              </Button>
            </div>
          </Modal>

          <Modal
            isOpen={activeMode === 'scroll'}
            onClose={() => setActiveMode('none')}
            title="Reglamento de Cancelaciones"
            description="La cabecera permanece fija mientras el cuerpo hace scroll independiente"
          >
            <div className="space-y-4 text-xs text-[#FFF6DF]/80 leading-relaxed">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#120524]/70 border border-[#9EA2E2]/15 space-y-1">
                  <strong className="text-[#FBBF24] font-mono">Cláusula 0{idx + 1}</strong>
                  <p>
                    Las modificaciones de turno deben registrarse con al menos 12 horas de anticipación para liberar la camilla y conservar el crédito vigente dentro del ciclo mensual del alumno.
                  </p>
                </div>
              ))}
              <div className="flex justify-end pt-2">
                <Button variant="solid" onClick={() => setActiveMode('none')}>
                  Entendido
                </Button>
              </div>
            </div>
          </Modal>
        </ComponentPlayground>
      </section>

      {/* ==================================================================== */}
      {/* 6. ESTILIZADO CON TAILWIND CSS                                       */}
      {/* ==================================================================== */}
      <section id="modal-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wand2 className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS (<code className="text-[#FBBF24]">className</code>)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            La prop <code className="text-[#FBBF24]">className</code> se aplica al panel principal del diálogo mediante <code className="text-[#9EA2E2]">cn()</code>, permitiéndote ajustar el ancho (<code className="text-[#9EA2E2]">max-w-sm</code> hasta <code className="text-[#9EA2E2]">max-w-4xl</code>), colores de superficie o bordes luminosos.
          </p>
        </div>

        <CodeBlock code={codigoTailwind} language="tsx" filename="ModalPersonalizado.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Ancho por defecto</span>
            <p className="text-[#FFF6DF]/75">
              Usa <code className="text-[#9EA2E2]">max-w-lg sm:w-[90%]</code> en escritorio; sobreescribilo con <code className="text-[#9EA2E2]">max-w-2xl</code> o <code className="text-[#9EA2E2]">max-w-sm</code> según tu contenido.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Safe Area iOS/Android</span>
            <p className="text-[#FFF6DF]/75">
              En móvil incluye <code className="text-[#9EA2E2]">pb-[calc(1rem+env(safe-area-inset-bottom))]</code> para respetar la barra de gestos inferior.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <span className="font-mono font-bold text-[#FBBF24]">Área táctil 44×44px</span>
            <p className="text-[#FFF6DF]/75">
              El botón de cierre cumple el mínimo WCAG/Apple HIG de <code className="text-[#9EA2E2]">min-h-[44px] min-w-[44px]</code>.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 7. CUÁNDO USAR / CUÁNDO NO USAR + ACCESIBILIDAD                      */}
      {/* ==================================================================== */}
      <section id="modal-uso" className="space-y-4 scroll-mt-24">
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
              <li>Flujos cortos y focalizados que requieren atención inmediata (alta rápida de turno, detalle de pago, edición de perfil).</li>
              <li>Interfaces mobile-first donde necesitás que el diálogo se vuelva un Bottom Sheet ergonómico al alcance del pulgar.</li>
              <li>Subtareas que no justifican navegar fuera de la vista actual.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Confirmaciones destructivas de sí/no con carga asíncrona (usá <code className="text-rose-300">ConfirmModal</code>, que ya integra <code className="text-rose-300">FeedbackButton</code> y háptica).</li>
              <li>Filtros complejos o vistas de inspección lateral persistentes (usá <code className="text-rose-300">Drawer</code>).</li>
              <li>Apilar un modal encima de otro modal (degrada orientación espacial y gestión de foco).</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="modal-a11y" className="space-y-4 scroll-mt-24">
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
                <td className="p-3 font-mono text-[#FBBF24]">Escape</td>
                <td className="p-3">Previene propagación por defecto e invoca inmediatamente <code className="text-[#9EA2E2]">onClose()</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Tab / Shift + Tab</td>
                <td className="p-3">Implementa una <strong>trampa de foco (Focus Trap)</strong> circular entre el primer y último elemento enfocable dentro del diálogo.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Retorno de Foco</td>
                <td className="p-3">Al abrir guarda <code className="text-[#9EA2E2]">document.activeElement</code>, enfoca el primer control interno (50ms) y al cerrar restaura el foco al disparador original.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">WAI-ARIA Dialog</td>
                <td className="p-3">Aplica <code className="text-[#9EA2E2]">role=&quot;dialog&quot;</code>, <code className="text-[#9EA2E2]">aria-modal=&quot;true&quot;</code>, <code className="text-[#9EA2E2]">aria-labelledby</code> (si hay <code className="text-[#9EA2E2]">title</code>) y <code className="text-[#9EA2E2]">aria-describedby</code> (si hay <code className="text-[#9EA2E2]">description</code>) con IDs únicos generados por <code className="text-[#9EA2E2]">useId()</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Envuelve tu raíz en <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> de Framer Motion para desactivar la traslación vertical del Bottom Sheet y la escala del diálogo centrado.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 8. REFERENCIA COMPLETA DE API (7 PROPS REALES + HOOK + TIPOS)        */}
      {/* ==================================================================== */}
      <section id="modal-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Modal (7 props)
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
                  <td className="p-3">Controla la visibilidad del modal, el bloqueo de scroll del body y la animación de entrada/salida.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onClose</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">() =&gt; void</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Callback invocado al pulsar el backdrop, la tecla Escape, el botón cerrar o el tirador móvil.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">title</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Título en la cabecera conectado automáticamente a <code className="text-[#9EA2E2]">aria-labelledby</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">description</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Subtítulo descriptivo debajo de <code className="text-[#9EA2E2]">title</code> conectado a <code className="text-[#9EA2E2]">aria-describedby</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">children</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">ReactNode</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Contenido interior del modal montado dentro del área scrolleable con padding <code className="text-[#9EA2E2]">p-6</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales aplicadas al contenedor del diálogo/sheet mediante <code className="text-[#9EA2E2]">cn()</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">showCloseButton</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Muestra u oculta el botón iconográfico cerrar (<code className="text-[#9EA2E2]">X</code>) en la esquina superior derecha.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#9EA2E2]/80">
            Utilidad exportada adicional: <code className="text-[#FBBF24]">useMediaQuery(query: string): boolean</code> — hook SSR-safe usado internamente para detectar <code className="text-[#9EA2E2]">(max-width: 640px)</code>.
          </p>
        </div>

        {/* Tipos TypeScript Exportados */}
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <p className="text-xs text-[#FFF6DF]/75">
            Importá <code className="text-[#FBBF24]">ModalProps</code> directamente desde la raíz de <code className="text-[#FBBF24]">fireseed-ui</code>:
          </p>
          <CodeBlock code={codigoTipos} language="tsx" filename="TypesImport.ts" />
        </div>
      </section>
    </div>
  );
}
