/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Switch } from '../components/Switch';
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
  Sun,
  ToggleRight,
  XCircle
} from 'lucide-react';

const QUICK_NAV = [
  { id: 'sw-quickstart', label: 'Quick Start' },
  { id: 'sw-anatomia', label: 'Anatomía' },
  { id: 'sw-variantes', label: 'Estados y Temas' },
  { id: 'sw-tailwind', label: 'Tailwind CSS' },
  { id: 'sw-recetas', label: 'Integración' },
  { id: 'sw-a11y', label: 'Uso y A11y' },
  { id: 'sw-api', label: 'API y Tipos' }
] as const;

const codigoInstalacion = `# Incluye peerDependencies requeridas por el resorte Framer Motion del pulgar:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya las tiene instaladas:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. Importá los estilos globales una sola vez (main.tsx / App.tsx):
import 'fireseed-ui/style.css';

// 2. Switch es un componente controlado (requiere checked + onChange):
import { useState } from 'react';
import { Switch } from 'fireseed-ui';

export function InterruptorRecordatorios() {
  const [activo, setActivo] = useState(true);

  return (
    <Switch
      checked={activo}
      onChange={setActivo}
      label="Recordatorios por WhatsApp"
      description="Envía aviso automático 24 h antes de cada clase."
    />
  );
}`;

const codigoAnatomia = `import { useState } from 'react';
import { Switch } from 'fireseed-ui';

{/* Toda la fila es clicable y sincroniza el elemento interno role="switch" */}
export function AnatomiaSwitch() {
  const [checked, setChecked] = useState(false);

  return (
    <Switch
      checked={checked}             // Requerida: estado booleano actual
      onChange={setChecked}         // Requerida: recibe el nuevo booleano (!checked)
      label="Modo silencioso"       // Título principal (opcional)
      description="Pausa alertas"   // Subtítulo auxiliar (opcional)
      disabled={false}              // Bloquea interacción y retira tabIndex
      enableHaptics={true}          // Feedback háptico ligero al alternar
    />
  );
}`;

const codigoEstados = `import { useState } from 'react';
import { Switch } from 'fireseed-ui';

export function EstadosSwitch() {
  const [encendido, setEncendido] = useState(true);
  const [apagado, setApagado] = useState(false);

  return (
    <div className="space-y-4 w-full max-w-sm">
      <Switch checked={encendido} onChange={setEncendido} label="Encendido (true)" />
      <Switch checked={apagado} onChange={setApagado} label="Apagado (false)" />
      <Switch checked={true} onChange={() => {}} label="Deshabilitado activo" disabled />
      <Switch checked={false} onChange={() => {}} label="Deshabilitado inactivo" disabled />
    </div>
  );
}`;

const codigoTailwind = `import { useState } from 'react';
import { Switch } from 'fireseed-ui';

export function SwitchTailwind() {
  const [activo, setActivo] = useState(true);

  return (
    <Switch
      checked={activo}
      onChange={setActivo}
      label="Confirmación instantánea"
      description="Aprobá turnos sin revisión manual."
      className="w-full max-w-md p-4 rounded-2xl bg-[#1A0B2E] border border-[#FBBF24]/25"
    />
  );
}`;

const codigoReceta = `import { useState } from 'react';
import { Switch, Badge } from 'fireseed-ui';

export function PanelPreferencias() {
  const [prefs, setPrefs] = useState({
    whatsapp: true,
    listaEspera: true,
    modoPrivado: false
  });

  const activos = Object.values(prefs).filter(Boolean).length;

  return (
    <div className="w-full max-w-md rounded-2xl bg-[#120524] border border-[#9EA2E2]/20 p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-3">
        <strong className="text-sm text-[#FFF6DF]">Automatizaciones del Estudio</strong>
        <Badge variant="solid" size="sm">{activos} / 3 activas</Badge>
      </div>
      <Switch
        checked={prefs.whatsapp}
        onChange={(v) => setPrefs((p) => ({ ...p, whatsapp: v }))}
        label="Recordatorios WhatsApp"
        description="Aviso 24 h antes del turno reservado."
      />
      <Switch
        checked={prefs.listaEspera}
        onChange={(v) => setPrefs((p) => ({ ...p, listaEspera: v }))}
        label="Lista de espera automática"
        description="Notifica al liberarse un lugar en Reformer."
      />
      <Switch
        checked={prefs.modoPrivado}
        onChange={(v) => setPrefs((p) => ({ ...p, modoPrivado: v }))}
        label="Ocultar montos en recepción"
        description="Activa la protección visual al iniciar sesión."
      />
    </div>
  );
}`;

const codigoTipos = `import type { SwitchProps } from 'fireseed-ui';

// Switch es estrictamente controlado: checked y onChange son obligatorios.
type ToggleConfig = Pick<SwitchProps, 'checked' | 'onChange' | 'label' | 'description' | 'disabled'>;`;

export function SwitchDocs() {
  const [heroChecked, setHeroChecked] = useState(true);
  const [stateOn, setStateOn] = useState(true);
  const [stateOff, setStateOff] = useState(false);
  const [lightOn, setLightOn] = useState(true);
  const [twChecked, setTwChecked] = useState(true);
  const [prefs, setPrefs] = useState({
    whatsapp: true,
    listaEspera: true,
    modoPrivado: false
  });

  const activos = Object.values(prefs).filter(Boolean).length;

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA EN ESTA PÁGINA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <ToggleRight className="w-3.5 h-3.5" />
            ÁTOMO • INTERRUPTOR BOOLEANO
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Switch
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Interruptor binario estrictamente controlado con física spring (<code className="text-[#FBBF24]">stiffness: 500, damping: 30</code>), soporte de etiqueta + descripción, rol accesible <code className="text-[#FBBF24]">role=&quot;switch&quot;</code> y feedback háptico opcional.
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
        title="Vista Previa Principal — Interruptor Controlado"
        description="Tocá la etiqueta o el interruptor (o presioná Space/Enter al enfocarlo) para ver la transición spring."
        code={codigoQuickStart}
        filename="InterruptorRecordatorios.tsx"
        previewClassName="p-8 sm:p-12 flex items-center justify-center bg-[#0B0217]"
      >
        <div className="w-full max-w-md p-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20">
          <Switch
            checked={heroChecked}
            onChange={setHeroChecked}
            label="Recordatorios por WhatsApp"
            description="Envía aviso automático 24 h antes de cada clase."
          />
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="sw-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Instalá el paquete y conectá <code className="text-[#FBBF24]">checked</code> y <code className="text-[#FBBF24]">onChange</code> a un estado booleano de React.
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
            Paso 2 — Importá los estilos globales y conectá el estado
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="InterruptorRecordatorios.tsx" />
        </div>
      </section>

      {/* 4. ANATOMÍA */}
      <section id="sw-anatomia" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía del Componente
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            El contenedor completo es clicable (<code className="text-[#9EA2E2]">flex items-center justify-between gap-4</code>) y alinea los textos a la izquierda con el track interactivo (<code className="text-[#9EA2E2]">h-7 w-12</code>) a la derecha.
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="AnatomiaSwitch.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Sin label / description</code>
            <p className="text-[#FFF6DF]/75">Podés omitir ambos textos para renderizar solo el interruptor compacto dentro de barras de herramientas o celdas de tabla.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Pulgar animado con layout</code>
            <p className="text-[#FFF6DF]/75"><code className="text-[#9EA2E2]">motion.span layout</code> interpola suavemente el recorrido entre el estado inactivo y el dorado activo.</p>
          </div>
        </div>
      </section>

      {/* 5. ESTADOS Y MODO OSCURO / CLARO */}
      <section id="sw-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Estados y Comparativa de Superficies
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Comprobá los 4 estados posibles (<code className="text-[#FBBF24]">on</code>, <code className="text-[#FBBF24]">off</code>, <code className="text-[#FBBF24]">disabled on</code>, <code className="text-[#FBBF24]">disabled off</code>) en tema oscuro y adaptación sobre tema claro.
          </p>
        </div>

        <ComponentPlayground
          title="Estados Activos, Inactivos y Deshabilitados"
          code={codigoEstados}
          filename="EstadosSwitch.tsx"
          previewClassName="p-5 sm:p-7 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-4">
              <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#FBBF24]">
                  <Moon className="w-3.5 h-3.5" /> Modo Oscuro
                </span>
              </div>
              <Switch checked={stateOn} onChange={setStateOn} label="Encendido (true)" />
              <Switch checked={stateOff} onChange={setStateOff} label="Apagado (false)" />
              <Switch checked={true} onChange={() => {}} label="Deshabilitado activo" disabled />
              <Switch checked={false} onChange={() => {}} label="Deshabilitado inactivo" disabled />
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] text-slate-900 p-5 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-slate-800">
                  <Sun className="w-3.5 h-3.5" /> Modo Claro (vía className)
                </span>
              </div>
              <Switch
                checked={lightOn}
                onChange={setLightOn}
                label="Tema Claro"
                description="Sobrescribí los textos con selectores Tailwind en className."
                className="[&_p:first-child]:text-slate-900 [&_p:last-child]:text-slate-500 [&_[role=switch][aria-checked=false]]:bg-slate-300"
              />
              <Switch
                checked={false}
                onChange={() => {}}
                label="Bloqueado"
                disabled
                className="[&_p]:text-slate-600 [&_[role=switch]]:bg-slate-300"
              />
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. ESTILIZADO CON TAILWIND CSS */}
      <section id="sw-tailwind" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Estilizado con Tailwind CSS (<code className="text-[#FBBF24]">className</code>)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Pasá clases al contenedor raíz mediante <code className="text-[#FBBF24]">className</code> para convertir un <code className="text-[#9EA2E2]">Switch</code> en una fila tipo tarjeta con fondo, borde y padding clicable en toda su superficie.
          </p>
        </div>

        <ComponentPlayground
          title="Switch como Tarjeta Clicable"
          code={codigoTailwind}
          filename="SwitchTailwind.tsx"
          previewClassName="p-6 bg-[#0B0217]"
        >
          <Switch
            checked={twChecked}
            onChange={setTwChecked}
            label="Confirmación instantánea"
            description="Aprobá turnos sin revisión manual."
            className="w-full max-w-md p-4 rounded-2xl bg-[#1A0B2E] border border-[#FBBF24]/25 hover:border-[#FBBF24]/45 transition-colors"
          />
        </ComponentPlayground>
      </section>

      {/* 7. INTEGRACIÓN REAL */}
      <section id="sw-recetas" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Integración Real: Panel de Preferencias Múltiples
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Gestioná varias opciones de configuración dentro de un objeto de estado único y calculá indicadores derivados al vuelo.
          </p>
        </div>

        <ComponentPlayground
          title="Configuración de Automatizaciones"
          code={codigoReceta}
          filename="PanelPreferencias.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full max-w-md rounded-2xl bg-[#120524] border border-[#9EA2E2]/20 p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-3">
              <strong className="text-sm text-[#FFF6DF]">Automatizaciones del Estudio</strong>
              <Badge variant="solid" size="sm">
                {activos} / 3 activas
              </Badge>
            </div>
            <Switch
              checked={prefs.whatsapp}
              onChange={(v) => setPrefs((p) => ({ ...p, whatsapp: v }))}
              label="Recordatorios WhatsApp"
              description="Aviso 24 h antes del turno reservado."
            />
            <Switch
              checked={prefs.listaEspera}
              onChange={(v) => setPrefs((p) => ({ ...p, listaEspera: v }))}
              label="Lista de espera automática"
              description="Notifica al liberarse un lugar en Reformer."
            />
            <Switch
              checked={prefs.modoPrivado}
              onChange={(v) => setPrefs((p) => ({ ...p, modoPrivado: v }))}
              label="Ocultar montos en recepción"
              description="Activa la protección visual al iniciar sesión."
            />
          </div>
        </ComponentPlayground>
      </section>

      {/* 8. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="sw-a11y" className="space-y-6 scroll-mt-24">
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
                <li>Preferencias binarias con efecto inmediato (notificaciones, modo oscuro, permisos de módulo).</li>
                <li>Paneles de configuración donde el usuario activa o desactiva funciones individuales.</li>
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
              <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
                <XCircle className="w-4 h-4" /> No usar para
              </h3>
              <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
                <li>Aceptar términos y condiciones o seleccionar múltiples filas de una lista (usá <code className="text-rose-300">Checkbox</code>).</li>
                <li>Cambios que requieran obligatoriamente un botón &quot;Guardar&quot; separado si el usuario espera efecto instantáneo.</li>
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
                  <th className="p-3">Tecla / Atributo</th>
                  <th className="p-3">Comportamiento Real</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Tab</td>
                  <td className="p-3">Enfoca el control <code className="text-[#9EA2E2]">role=&quot;switch&quot;</code> con anillo visible (<code className="text-[#9EA2E2]">focus-visible:ring-2 focus-visible:ring-accent</code>). Si <code className="text-[#9EA2E2]">disabled</code> es <code className="text-[#9EA2E2]">true</code>, aplica <code className="text-[#9EA2E2]">tabIndex=-1</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Space / Enter</td>
                  <td className="p-3">Previene scroll y dispara <code className="text-[#9EA2E2]">onChange(!checked)</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">ARIA</td>
                  <td className="p-3">Expone <code className="text-[#9EA2E2]">role=&quot;switch&quot;</code> y <code className="text-[#9EA2E2]">aria-checked=&#123;checked&#125;</code> actualizados en tiempo real.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                  <td className="p-3">Dentro de <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code>, el deslizamiento spring del pulgar se vuelve instantáneo.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. REFERENCIA COMPLETA DE API Y TIPOS */}
      <section id="sw-api" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Switch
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
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Estado booleano actual del interruptor (modo estrictamente controlado).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onChange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(checked: boolean) =&gt; void</td>
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Callback invocado con el valor negado (<code className="text-[#9EA2E2]">!checked</code>) al hacer clic o pulsar Space/Enter.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Título principal mostrado a la izquierda del interruptor.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">description</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Texto descriptivo secundario debajo de <code className="text-[#9EA2E2]">label</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabled</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Bloquea interacción, aplica opacidad 50% y excluye el switch del orden Tab.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Dispara <code className="text-[#9EA2E2]">haptics.light()</code> al alternar el estado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind aplicadas al contenedor flex principal.</td>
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
