/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { TypingIndicator } from '../components/TypingIndicator';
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
  { id: 'ti-quickstart', label: 'Quick Start' },
  { id: 'ti-variantes', label: 'Variantes y Receta' },
  { id: 'ti-tailwind', label: 'Tailwind CSS' },
  { id: 'ti-uso', label: 'Cuándo Usar' },
  { id: 'ti-a11y', label: 'Accesibilidad' },
  { id: 'ti-api', label: 'API & Tipos' }
];

const codigoInstalacion = `# Incluye peerDependencies requeridas por las animaciones de onda (Framer Motion):
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una vez:
import 'fireseed-ui/style.css';

// 2. Renderizá TypingIndicator cuando el agente o el usuario remoto esté escribiendo:
import { TypingIndicator } from 'fireseed-ui';

export function EstadoAgente() {
  return <TypingIndicator label="Asistente de IA pensando..." />;
}`;

const codigoVariantesYReceta = `import { useState } from 'react';
import { TypingIndicator } from 'fireseed-ui';

export function FlujoActividadIA() {
  const [fase, setFase] = useState<'idle' | 'tools' | 'writing'>('tools');

  return (
    <div className="space-y-4 w-full max-w-md">
      {/* Las 3 variantes semánticas + modo solo puntos */}
      <div className="flex flex-col items-start gap-2.5">
        <TypingIndicator variant="primary" label="Asistente de IA pensando..." />
        <TypingIndicator variant="periwinkle" label="Consultando agenda..." />
        <TypingIndicator variant="emerald" label="WhatsApp en línea..." />
        <TypingIndicator variant="primary" label="" />
      </div>

      {/* Renderizado condicional según la fase del agente */}
      <div className="pt-3 border-t border-[#9EA2E2]/15 space-y-2">
        <div className="flex gap-1.5">
          {(['idle', 'tools', 'writing'] as const).map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFase(f)}
              className="px-2.5 py-1 rounded-lg bg-[#241142] text-xs font-mono text-[#9EA2E2] cursor-pointer"
            >
              {f}
            </button>
          ))}
        </div>
        {fase === 'tools' && <TypingIndicator variant="periwinkle" label="Ejecutando consultar_turnos..." />}
        {fase === 'writing' && <TypingIndicator variant="primary" label="Redactando respuesta..." />}
        {fase === 'idle' && <p className="text-xs font-mono text-[#9EA2E2]/70">Agente en reposo.</p>}
      </div>
    </div>
  );
}`;

const codigoTailwind = `import { TypingIndicator } from 'fireseed-ui';

export function TypingConTailwind() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <TypingIndicator
        variant="primary"
        label="Analizando comprobante..."
        className="px-4 py-2.5 rounded-full border-[#FBBF24]/35 bg-[#1A0B2E]"
      />
      <TypingIndicator
        variant="emerald"
        label=""
        className="px-3 py-2 rounded-xl bg-emerald-500/10 border-emerald-500/30"
      />
    </div>
  );
}`;

const codigoTipos = `import type { TypingIndicatorProps } from 'fireseed-ui';

export type TypingVariant = NonNullable<TypingIndicatorProps['variant']>;`;

export function TypingIndicatorDocs() {
  const [fase, setFase] = useState<'idle' | 'tools' | 'writing'>('tools');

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
            ÁTOMO • INDICADOR DE ACTIVIDAD EN VIVO
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          TypingIndicator
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Indicador ligero de actividad con tres puntos en onda sinusoidal escalonada vía <strong>Framer Motion</strong>, etiqueta opcional y atributos ARIA (<code className="text-[#9EA2E2]">role=&quot;status&quot;</code>, <code className="text-[#9EA2E2]">aria-live=&quot;polite&quot;</code>) para comunicar latencia en chats de IA o mensajería en tiempo real.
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
        title="Probalo ahora — Indicador por Defecto (primary)"
        description="Variante por defecto en Oro Solar (#FBBF24) con tres puntos desfasados 180ms entre sí."
        code={codigoQuickStart}
        filename="EstadoAgente.tsx"
        previewClassName="p-8 sm:p-12 bg-[#0B0217]"
      >
        <TypingIndicator label="Asistente de IA pensando..." />
      </ComponentPlayground>

      {/* 3. INSTALACIÓN & QUICK START */}
      <section id="ti-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Montá <code className="text-[#FBBF24]">TypingIndicator</code> de forma condicional mientras esperás tokens de un LLM, ejecución de herramientas o escritura de un operador.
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
            Paso 2 — Importá estilos y renderizá el indicador
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="EstadoAgente.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES Y RECETA CONTROLADA */}
      <section id="ti-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Variantes Semánticas y Estados de Agente
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Elegí entre <code className="text-[#FBBF24]">primary</code> (Oro Solar), <code className="text-[#FBBF24]">periwinkle</code> (técnico / herramientas) y <code className="text-[#FBBF24]">emerald</code> (presencia en vivo tipo WhatsApp), o pasá <code className="text-[#9EA2E2]">label=&quot;&quot;</code> para mostrar únicamente la píldora de puntos.
          </p>
        </div>

        <ComponentPlayground
          title="Variantes y Simulación de Fases del Agente"
          description="Arriba: todas las variantes visuales. Abajo: conmutá la fase del agente para ver el cambio dinámico de etiqueta y color."
          code={codigoVariantesYReceta}
          filename="FlujoActividadIA.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full max-w-md space-y-5">
            <div className="flex flex-col items-start gap-2.5">
              <TypingIndicator variant="primary" label="Asistente de IA pensando..." />
              <TypingIndicator variant="periwinkle" label="Consultando agenda..." />
              <TypingIndicator variant="emerald" label="WhatsApp en línea..." />
              <div className="flex items-center gap-2 pt-1">
                <TypingIndicator variant="primary" label="" />
                <span className="text-[11px] font-mono text-[#9EA2E2]/70">label=&quot;&quot; (solo puntos)</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#9EA2E2]/15 space-y-3">
              <div className="flex items-center gap-1.5 bg-[#120524] p-1 rounded-xl border border-[#9EA2E2]/20 w-fit">
                {(['idle', 'tools', 'writing'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFase(f)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                      fase === f ? 'bg-[#FBBF24] text-[#120524]' : 'text-[#9EA2E2] hover:text-[#FFF6DF]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <div className="min-h-[38px] flex items-center">
                {fase === 'tools' && <TypingIndicator variant="periwinkle" label="Ejecutando consultar_turnos..." />}
                {fase === 'writing' && <TypingIndicator variant="primary" label="Redactando respuesta..." />}
                {fase === 'idle' && <span className="text-xs font-mono text-[#9EA2E2]/70">Agente en reposo (indicador desmontado).</span>}
              </div>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="ti-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Usá <code className="text-[#9EA2E2]">className</code> para personalizar padding, fondo, borde o radio (<code className="text-[#FBBF24]">rounded-full</code>) e integrarlo en encabezados o burbujas compactas.
          </p>
        </div>

        <ComponentPlayground
          title="Cápsulas Personalizadas con className"
          description="Sobrescritura de contenedor manteniendo la animación de onda escalonada intacta."
          code={codigoTailwind}
          filename="TypingConTailwind.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            <TypingIndicator
              variant="primary"
              label="Analizando comprobante..."
              className="px-4 py-2.5 rounded-full border-[#FBBF24]/35 bg-[#1A0B2E]"
            />
            <TypingIndicator
              variant="emerald"
              label=""
              className="px-3 py-2 rounded-xl bg-emerald-500/10 border-emerald-500/30"
            />
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="ti-uso" className="space-y-4 scroll-mt-24">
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
              <li>Comunicar respuesta en curso de un LLM, grafo LangGraph o contraparte humana dentro de un chat.</li>
              <li>Actualizar dinámicamente <code className="text-emerald-300">label</code> según el paso actual (ej. &quot;Consultando turnos...&quot; → &quot;Redactando respuesta...&quot;).</li>
              <li>Reducir la latencia percibida antes del primer token de streaming.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Carga inicial de páginas, tablas o tarjetas completas (usá <code className="text-rose-300">Skeleton</code>).</li>
              <li>Acciones dentro de un botón de envío (usá <code className="text-rose-300">FeedbackButton</code> o <code className="text-rose-300">ChatInput</code> con <code className="text-rose-300">isLoading</code>).</li>
              <li>Progreso porcentual determinista (0%–100%).</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="ti-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Lectores de Pantalla y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Atributo / Comportamiento</th>
                <th className="p-3">Detalle Automático</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">role=&quot;status&quot;</td>
                <td className="p-3">Declara una región de estado nativa para que tecnologías asistivas anuncien la actividad sin robar el foco del teclado.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">aria-live=&quot;polite&quot;</td>
                <td className="p-3">Informa cambios de <code className="text-[#9EA2E2]">label</code> cuando el lector de pantalla termina su anuncio actual, sin interrupciones bruscas.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Modo sin texto (label=&quot;&quot;)</td>
                <td className="p-3">Si ocultás la etiqueta visual, acompañá el contenedor padre con texto <code className="text-[#9EA2E2]">sr-only</code> para mantener contexto en lectores de pantalla.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Los 3 puntos usan <code className="text-[#9EA2E2]">motion.span</code> en bucle (<code className="text-[#9EA2E2]">repeat: Infinity</code>). Envolvé tu app en <code className="text-[#9EA2E2]">MotionConfig reducedMotion=&quot;user&quot;</code> para desactivar el desplazamiento vertical <code className="text-[#9EA2E2]">y</code> en usuarios con movimiento reducido.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="ti-api" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — TypingIndicator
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
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;Escribiendo...&apos;</td>
                  <td className="p-3">Texto opcional mostrado a la derecha de los puntos animados. Pasá <code className="text-[#9EA2E2]">&quot;&quot;</code> para renderizar solo la píldora de puntos.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">variant</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;primary&apos; | &apos;periwinkle&apos; | &apos;emerald&apos;</td>
                  <td className="p-3 font-mono">&apos;primary&apos;</td>
                  <td className="p-3">Color de los tres puntos: Oro Solar (<code className="text-[#9EA2E2]">#FBBF24</code>), Periwinkle (<code className="text-[#9EA2E2]">#9EA2E2</code>) o Esmeralda (<code className="text-[#9EA2E2]">bg-emerald-400</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;&apos;</td>
                  <td className="p-3">Clases utilitarias adicionales de Tailwind anexadas al contenedor raíz.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="TypingIndicatorTypes.ts" />
        </div>
      </section>
    </div>
  );
}
