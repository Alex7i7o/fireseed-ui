/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Slider } from '../components/Slider';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  XCircle,
  Keyboard,
  Layers,
  Palette,
  Rocket,
  ShieldAlert,
  Sliders
} from 'lucide-react';

const QUICK_NAV = [
  { id: 'sld-quickstart', label: 'Quick Start' },
  { id: 'sld-variantes', label: 'Estados & Recetas' },
  { id: 'sld-tailwind', label: 'Tailwind CSS' },
  { id: 'sld-uso', label: 'Cuándo Usar' },
  { id: 'sld-a11y', label: 'Accesibilidad' },
  { id: 'sld-api', label: 'API & Tipos' }
] as const;

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const codigoInstalacion = `# Incluye peerDependencies requeridas por fireseed-ui:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Conectá Slider a un estado numérico controlado:
import { useState } from 'react';
import { Slider } from 'fireseed-ui';

export function ControlIntensidad() {
  const [valor, setValor] = useState(65);

  return (
    <Slider
      label="Intensidad de Resorte"
      value={valor}
      onChange={setValor}
      formatValue={(v) => \`\${v}%\`}
    />
  );
}`;

const codigoVariantes = `import { useState } from 'react';
import { Slider } from 'fireseed-ui';

export function ConfiguracionTurno() {
  const [cupo, setCupo] = useState(6);
  const [precio, setPrecio] = useState(45000);

  return (
    <div className="w-full max-w-md space-y-6">
      {/* 1. Paso discreto con formateo personalizado */}
      <Slider
        label="Cupo Máximo por Clase"
        min={1}
        max={12}
        step={1}
        value={cupo}
        onChange={setCupo}
        formatValue={(v) => \`\${v} alumnos\`}
      />

      {/* 2. Rango monetario con saltos de 5.000 y sin háptica */}
      <Slider
        label="Presupuesto Mensual"
        min={15000}
        max={120000}
        step={5000}
        value={precio}
        onChange={setPrecio}
        enableHaptics={false}
        formatValue={(v) => \`$ \${v.toLocaleString('es-AR')}\`}
      />

      {/* 3. Sin badge de valor y en estado deshabilitado */}
      <Slider
        label="Límite Fijo del Plan"
        value={80}
        onChange={() => {}}
        showValue={false}
        disabled
      />
    </div>
  );
}`;

const codigoTailwind = `import { useState } from 'react';
import { Slider } from 'fireseed-ui';

export function SliderEstilizado() {
  const [volumen, setVolumen] = useState(40);

  return (
    <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20">
      <Slider
        label="Volumen de Notificaciones"
        value={volumen}
        onChange={setVolumen}
        formatValue={(v) => \`\${v}%\`}
        className="max-w-xs mx-auto opacity-95"
      />
    </div>
  );
}`;

const codigoTipos = `import { Slider, type SliderProps } from 'fireseed-ui';

export function ControlRangoPorcentaje(
  props: Omit<SliderProps, 'min' | 'max' | 'formatValue'>
) {
  return (
    <Slider
      min={0}
      max={100}
      formatValue={(v) => \`\${v}%\`}
      {...props}
    />
  );
}`;

export function SliderDocs() {
  const [heroVal, setHeroVal] = useState(65);
  const [cupo, setCupo] = useState(6);
  const [precio, setPrecio] = useState(45000);

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA COMPACTA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <Sliders className="w-3.5 h-3.5" />
            ÁTOMO • CONTROL DE RANGO NUMÉRICO
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Slider
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Control deslizante accesible sobre <code className="text-[#FBBF24]">&lt;input type=&quot;range&quot;&gt;</code> nativo con pista iluminada en degradado dorado, insignia numérica formateable y pulsos hápticos opcionales en dispositivos táctiles.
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

      {/* 2. HERO PLAYGROUND (VARIANTE DEFAULT) */}
      <ComponentPlayground
        title="Probalo ahora — Deslizá la barra"
        description="Control numérico 0–100 con etiqueta, badge formateado y seguimiento 1:1 del pulgar."
        code={codigoQuickStart}
        filename="ControlIntensidad.tsx"
        previewClassName="p-8 sm:p-10 bg-[#0B0217]"
      >
        <div className="w-full max-w-md p-5 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 shadow-xl">
          <Slider
            label="Intensidad de Resorte"
            value={heroVal}
            onChange={setHeroVal}
            formatValue={(v) => `${v}%`}
          />
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="sld-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">Slider</code> es un componente controlado: pasale siempre <code className="text-[#FBBF24]">value</code> y <code className="text-[#FBBF24]">onChange</code> desde tu estado React.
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
            Paso 2 — Importá estilos globales y conectá el estado
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="ControlIntensidad.tsx" />
        </div>
      </section>

      {/* 4. ESTADOS Y RECETA REAL */}
      <section id="sld-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Pasos Discretos, Formateo Monetario y Estado Deshabilitado
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Configurá límites personalizados (<code className="text-[#FBBF24]">min</code>, <code className="text-[#FBBF24]">max</code>, <code className="text-[#FBBF24]">step</code>), ocultá la insignia con <code className="text-[#FBBF24]">showValue=&#123;false&#125;</code> o bloqueá la edición con <code className="text-[#FBBF24]">disabled</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Receta: Configuración de Cupo y Presupuesto"
          description="Mové los controles activos y observá el estado bloqueado al pie."
          code={codigoVariantes}
          filename="ConfiguracionTurno.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full max-w-md space-y-6 p-5 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20">
            <Slider
              label="Cupo Máximo por Clase"
              min={1}
              max={12}
              step={1}
              value={cupo}
              onChange={setCupo}
              formatValue={(v) => `${v} alumnos`}
            />

            <Slider
              label="Presupuesto Mensual"
              min={15000}
              max={120000}
              step={5000}
              value={precio}
              onChange={setPrecio}
              enableHaptics={false}
              formatValue={(v) => `$ ${v.toLocaleString('es-AR')}`}
            />

            <div className="opacity-60">
              <Slider
                label="Límite Fijo del Plan"
                value={80}
                onChange={() => {}}
                showValue={false}
                disabled
              />
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="sld-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS (className)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            La prop <code className="text-[#FBBF24]">className</code> se aplica al contenedor vertical raíz (<code className="text-[#9EA2E2]">flex flex-col gap-2 w-full</code>) para limitar ancho, añadir márgenes o controlar la densidad dentro de paneles.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Tokens de Tema</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              El track y el thumb leen <code className="text-[#9EA2E2]">bg-primary</code>, <code className="text-[#9EA2E2]">bg-card</code> y <code className="text-[#9EA2E2]">bg-accent</code> desde <code className="text-[#9EA2E2]">theme.css</code>, adaptándose a tu marca automáticamente.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Ancho y Alineación</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Ocupa <code className="text-[#9EA2E2]">w-full</code> por defecto; restringilo con <code className="text-[#9EA2E2]">max-w-xs</code> o ubicalo en una grilla responsiva sin desbordar el thumb.
            </p>
          </div>
        </div>

        <CodeBlock code={codigoTailwind} language="tsx" filename="SliderEstilizado.tsx" />
      </section>

      {/* 6. CUÁNDO USAR + ACCESIBILIDAD */}
      <section id="sld-uso" className="space-y-4 scroll-mt-24">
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
              <li>Ajustar parámetros relativos o continuos (volumen, opacidad, densidad, zoom, cupos acotados).</li>
              <li>Filtros rápidos con vista previa en vivo donde el usuario explora valores aproximados.</li>
              <li>Interfaces táctiles móviles beneficiadas por feedback háptico por paso.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Valores numéricos exactos en rangos amplios (ej. DNI, código postal o importes con centavos): usá <code className="text-rose-300">InputField</code>.</li>
              <li>Opciones discretas no numéricas (ej. Bajo / Medio / Alto): preferí <code className="text-rose-300">Radio</code> o <code className="text-rose-300">SelectField</code>.</li>
              <li>Rangos dobles (mínimo y máximo simultáneos): este componente controla un único valor numérico.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="sld-a11y" className="space-y-4 scroll-mt-24">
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
                <td className="p-3 font-mono text-[#FBBF24]">Tab</td>
                <td className="p-3">Enfoca el <code className="text-[#9EA2E2]">&lt;input type=&quot;range&quot;&gt;</code> nativo superpuesto sobre toda el área táctil de <code className="text-[#9EA2E2]">32px</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">← / ↓ y → / ↑</td>
                <td className="p-3">Decrementan o incrementan <code className="text-[#9EA2E2]">value</code> exactamente en unidades de <code className="text-[#9EA2E2]">step</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Home / End</td>
                <td className="p-3">Saltan instantáneamente al límite inferior (<code className="text-[#9EA2E2]">min</code>) o superior (<code className="text-[#9EA2E2]">max</code>).</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">El desplazamiento del track y thumb sigue directamente al valor sin inercia; el thumb solo escala sutilmente en hover (<code className="text-[#9EA2E2]">100ms</code>).</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="sld-api" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Slider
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
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Valor numérico controlado actual dentro del rango <code className="text-[#9EA2E2]">[min, max]</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onChange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(val: number) =&gt; void</td>
                  <td className="p-3 font-mono">— (requerida)</td>
                  <td className="p-3">Callback disparado al mover el deslizador con el nuevo valor numérico.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">min</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">0</td>
                  <td className="p-3">Límite mínimo del rango seleccionable.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">max</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">100</td>
                  <td className="p-3">Límite máximo del rango seleccionable.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">step</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">1</td>
                  <td className="p-3">Incremento entre valores consecutivos.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Texto descriptivo en mayúsculas mostrado en la esquina superior izquierda.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">showValue</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Muestra u oculta la insignia numérica formateada a la derecha del encabezado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">formatValue</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(val: number) =&gt; string</td>
                  <td className="p-3 font-mono">(v) =&gt; `$&#123;v&#125;`</td>
                  <td className="p-3">Función de formato para el texto de la insignia (porcentaje, moneda, unidades).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabled</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Deshabilita la interacción del input y aplica cursor de bloqueo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Emite vibración háptica suave cada <code className="text-[#9EA2E2]">step * 2</code> al arrastrar en móviles compatibles.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales fusionadas sobre el contenedor raíz.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="SliderTypes.ts" />
        </div>
      </section>
    </div>
  );
}
