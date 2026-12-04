/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { StarRating } from '../components/StarRating';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Textarea } from '../components/Textarea';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  Keyboard,
  Layers,
  Moon,
  Rocket,
  Send,
  ShieldAlert,
  SlidersHorizontal,
  Star,
  Sun,
  Wind,
  XCircle
} from 'lucide-react';

// ==============================================================================
// SNIPPETS COPIABLES DE INTEGRACIÓN (100% COMPATIBLES CON fireseed-ui)
// ==============================================================================

const codigoInstalacion = `# Incluye peerDependencies requeridas por el rebote táctil (Framer Motion) y el ícono Star:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Conectá StarRating a un estado numérico con useState:
import { useState } from 'react';
import { StarRating } from 'fireseed-ui';

export function CalificarClase() {
  const [rating, setRating] = useState(4);

  return (
    <div className="flex items-center gap-3">
      <StarRating value={rating} onChange={setRating} />
      <span className="text-sm font-mono text-[#FBBF24]">{rating} / 5</span>
    </div>
  );
}`;

const codigoVariantes = `import { useState } from 'react';
import { StarRating } from 'fireseed-ui';

export function EscalasStarRating() {
  const [score, setScore] = useState(4);

  return (
    <div className="space-y-4">
      {/* Escala de tamaños: sm (16px), md (24px default), lg (32px) */}
      <StarRating value={score} onChange={setScore} size="sm" />
      <StarRating value={score} onChange={setScore} size="md" />
      <StarRating value={score} onChange={setScore} size="lg" />

      {/* Modo sólo lectura y escala personalizada (max={10}) */}
      <StarRating value={4} readOnly size="md" />
      <StarRating value={7} max={10} readOnly size="sm" />
    </div>
  );
}`;

const codigoTailwind = `import { useState } from 'react';
import { StarRating } from 'fireseed-ui';

export function StarRatingTailwind() {
  const [rating, setRating] = useState(5);

  return (
    <div className="flex flex-wrap items-center gap-4">
      {/* Cápsula editorial con espaciado amplio entre estrellas */}
      <StarRating
        value={rating}
        onChange={setRating}
        size="lg"
        className="px-4 py-2 rounded-full bg-[#1A0B2E] border border-[#FBBF24]/30 gap-2.5"
      />

      {/* Badge compacto sólo lectura */}
      <StarRating
        value={5}
        readOnly
        size="sm"
        className="px-3 py-1.5 rounded-lg bg-[#241142] border border-[#9EA2E2]/20 gap-1"
      />
    </div>
  );
}`;

const codigoIntegracion = `import { useState } from 'react';
import { StarRating, Textarea, Button } from 'fireseed-ui';
import { Send } from 'lucide-react';

const ETIQUETAS = ['Sin calificar', 'Mejorable', 'Regular', 'Buena', 'Muy buena', 'Excelente'];

export function FormularioResena() {
  const [rating, setRating] = useState(5);
  const [comentario, setComentario] = useState('');
  const [enviado, setEnviado] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setEnviado(true);
      }}
      className="space-y-4 max-w-md"
    >
      <div className="flex items-center justify-between gap-3">
        <StarRating
          value={rating}
          onChange={(val) => {
            setRating(val);
            setEnviado(false);
          }}
          size="lg"
        />
        <span className="text-xs font-mono font-semibold text-[#FBBF24]">
          {ETIQUETAS[rating]} ({rating}/5)
        </span>
      </div>

      <Textarea
        label="Comentario opcional"
        placeholder="Contanos qué te pareció la clase de hoy..."
        value={comentario}
        onChange={(e) => setComentario(e.target.value)}
        rows={3}
      />

      <Button type="submit" variant="solid" size="sm" leftIcon={<Send className="w-3.5 h-3.5" />}>
        Enviar valoración
      </Button>

      {enviado && (
        <p className="text-xs text-emerald-400">
          Gracias por tu calificación de {rating} estrellas.
        </p>
      )}
    </form>
  );
}`;

const codigoTipos = `import type { StarRatingProps } from 'fireseed-ui';

export type StarRatingSize = NonNullable<StarRatingProps['size']>; // 'sm' | 'md' | 'lg'`;

const QUICK_NAV_ITEMS = [
  { id: 'sr-quickstart', label: 'Quick Start' },
  { id: 'sr-variantes', label: 'Tamaños y Modos' },
  { id: 'sr-tailwind', label: 'Tailwind CSS' },
  { id: 'sr-integracion', label: 'Encuesta Real' },
  { id: 'sr-uso', label: 'Cuándo Usar' },
  { id: 'sr-a11y', label: 'Accesibilidad' },
  { id: 'sr-api', label: 'API y Tipos' }
] as const;

const ETIQUETAS_RATING = ['Sin calificar', 'Mejorable', 'Regular', 'Buena', 'Muy buena', 'Excelente'];

export function StarRatingDocs() {
  const [heroRating, setHeroRating] = useState(4);
  const [sizeRating, setSizeRating] = useState(4);
  const [twRating, setTwRating] = useState(5);
  const [formRating, setFormRating] = useState(5);
  const [comentario, setComentario] = useState('');
  const [enviado, setEnviado] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA EN ESTA PÁGINA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <Star className="w-3.5 h-3.5" />
            MOLÉCULA • CALIFICACIÓN INTERACTIVA
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          StarRating
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Selector de puntuación por estrellas con vista previa al pasar el cursor, microescala táctil en Framer Motion (<code className="text-[#9EA2E2]">whileHover</code> / <code className="text-[#9EA2E2]">whileTap</code>), escala configurable (<code className="text-[#FBBF24]">max</code>) y modo <code className="text-[#FBBF24]">readOnly</code>.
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
        description="Pasá el cursor para previsualizar el puntaje y hacé clic para fijar la calificación (tamaño por defecto: md)."
        code={codigoQuickStart}
        filename="CalificarClase.tsx"
        previewClassName="p-8 sm:p-10 bg-[#0B0217]"
      >
        <div className="flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20">
          <StarRating value={heroRating} onChange={setHeroRating} />
          <span className="text-sm font-mono font-bold text-[#FBBF24]">{heroRating} / 5</span>
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN & QUICK START */}
      <section id="sr-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Controlado por <code className="text-[#FBBF24]">value</code> y <code className="text-[#FBBF24]">onChange</code>; si solo querés mostrar un promedio, pasá <code className="text-[#9EA2E2]">readOnly</code> sin necesidad de callback.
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
            Paso 2 — Importá los estilos y conectá tu estado
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="CalificarClase.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES, TAMAÑOS Y SUPERFICIES */}
      <section id="sr-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Tamaños, Modo Lectura y Superficies
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Tres escalas (<code className="text-[#9EA2E2]">sm</code>, <code className="text-[#FBBF24]">md</code>, <code className="text-[#9EA2E2]">lg</code>), cantidad personalizable con <code className="text-[#9EA2E2]">max</code> y modo estático <code className="text-[#9EA2E2]">readOnly</code>. En fondos claros, contenelo en una píldora oscura para que las estrellas vacías (<code className="text-[#9EA2E2]">text-white/20</code>) sigan siendo visibles.
          </p>
        </div>

        <ComponentPlayground
          title="Escala de tamaños, readOnly y contraste por tema"
          description="Las estrellas inactivas usan text-white/20; en superficies claras agregá un fondo oscuro compacto."
          code={codigoVariantes}
          filename="EscalasStarRating.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-4">
              <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#FBBF24]">
                  <Moon className="w-3.5 h-3.5" /> Modo Oscuro
                </span>
                <span className="text-[10px] font-mono text-[#9EA2E2]/70">sm · md · lg</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#9EA2E2]">size=&quot;sm&quot;</span>
                  <StarRating value={sizeRating} onChange={setSizeRating} size="sm" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#9EA2E2]">size=&quot;md&quot; (default)</span>
                  <StarRating value={sizeRating} onChange={setSizeRating} size="md" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-[#9EA2E2]">size=&quot;lg&quot;</span>
                  <StarRating value={sizeRating} onChange={setSizeRating} size="lg" />
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#9EA2E2]/15">
                  <span className="text-xs font-mono text-[#9EA2E2]">readOnly (max=10)</span>
                  <StarRating value={7} max={10} readOnly size="sm" />
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFF6DF] p-5 border border-[#120524]/15 space-y-4">
              <div className="flex items-center justify-between border-b border-[#120524]/10 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#120524]">
                  <Sun className="w-3.5 h-3.5" /> Superficie Clara
                </span>
                <span className="text-[10px] font-mono text-[#120524]/60">cápsula bg-[#1A0B2E]</span>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#120524]">Interactivo</span>
                  <StarRating
                    value={sizeRating}
                    onChange={setSizeRating}
                    size="md"
                    className="px-3 py-1.5 rounded-xl bg-[#1A0B2E] shadow-md"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#120524]">Promedio 4.0</span>
                  <StarRating
                    value={4}
                    readOnly
                    size="sm"
                    className="px-3 py-1.5 rounded-full bg-[#120524] shadow-md"
                  />
                </div>
              </div>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="sr-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Personalizá separación entre estrellas (<code className="text-[#9EA2E2]">gap-2.5</code>), relleno, bordes y fondo directamente vía <code className="text-[#9EA2E2]">className</code> sin romper el contenedor <code className="text-[#9EA2E2]">inline-flex</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Cápsulas y Espaciado con className"
          description="Combina utilidades de padding, bordes y gap en modo interactivo y sólo lectura."
          code={codigoTailwind}
          filename="StarRatingTailwind.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="flex flex-wrap items-center justify-center gap-4">
            <StarRating
              value={twRating}
              onChange={setTwRating}
              size="lg"
              className="px-4 py-2 rounded-full bg-[#1A0B2E] border border-[#FBBF24]/30 gap-2.5"
            />
            <StarRating
              value={5}
              readOnly
              size="sm"
              className="px-3 py-1.5 rounded-lg bg-[#241142] border border-[#9EA2E2]/20 gap-1"
            />
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. INTEGRACIÓN REAL */}
      <section id="sr-integracion" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-[#FBBF24]" />
            Integración Real: Formulario de Reseña
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Combiná <code className="text-[#FBBF24]">StarRating</code> con una etiqueta cualitativa dinámica y <code className="text-[#9EA2E2]">Textarea</code> para encuestas de satisfacción post-clase.
          </p>
        </div>

        <ComponentPlayground
          title="Encuesta Post-Clase en Vivo"
          description="Elegí un puntaje, escribí un comentario opcional y enviá el formulario para ver la confirmación."
          code={codigoIntegracion}
          filename="FormularioResena.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setEnviado(true);
            }}
            className="w-full max-w-md space-y-4 p-5 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <StarRating
                value={formRating}
                onChange={(val) => {
                  setFormRating(val);
                  setEnviado(false);
                }}
                size="lg"
              />
              <span className="text-xs font-mono font-semibold text-[#FBBF24]">
                {ETIQUETAS_RATING[formRating]} ({formRating}/5)
              </span>
            </div>

            <Textarea
              label="Comentario opcional"
              placeholder="Contanos qué te pareció la clase de hoy..."
              value={comentario}
              onChange={(e) => setComentario(e.target.value)}
              rows={3}
            />

            <div className="flex items-center justify-between gap-3">
              {enviado ? (
                <span className="text-xs text-emerald-400 font-medium">
                  Valoración de {formRating} estrellas enviada.
                </span>
              ) : (
                <span className="text-xs text-[#9EA2E2]/70">Tu opinión es anónima.</span>
              )}
              <Button type="submit" variant="solid" size="sm" leftIcon={<Send className="w-3.5 h-3.5" />}>
                Enviar
              </Button>
            </div>
          </form>
        </ComponentPlayground>
      </section>

      {/* 7. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="sr-uso" className="space-y-4 scroll-mt-24">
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
              <li>Reseñas de clases, servicios, profesionales o productos en escala discreta de 1 a 5.</li>
              <li>Mostrar promedios compactos en tarjetas con <code className="text-emerald-300">readOnly</code> acompañado del valor numérico exacto (ej. <code className="text-emerald-300">4.8</code>).</li>
              <li>Encuestas rápidas de satisfacción donde el feedback visual inmediato incentiva la respuesta.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Medias estrellas fraccionarias exactas (el relleno evalúa <code className="text-rose-300">starNumber &lt;= value</code> en enteros).</li>
              <li>Rangos continuos como volumen, precio o porcentaje (usá <code className="text-rose-300">Slider</code>).</li>
              <li>Acciones binarias de &quot;Me gusta / Favorito&quot; (un botón toggle simple comunica mejor la intención).</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="sr-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Tecla / Comportamiento</th>
                <th className="p-3">Detalle en Implementación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Tab / Enter / Space</td>
                <td className="p-3">En modo interactivo cada estrella es un <code className="text-[#9EA2E2]">&lt;button type=&quot;button&quot;&gt;</code> enfocable que invoca <code className="text-[#9EA2E2]">onChange</code> al activarse.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">aria-label automático</td>
                <td className="p-3">Cada botón expone <code className="text-[#9EA2E2]">aria-label=&quot;Calificar con N estrellas&quot;</code>; en <code className="text-[#9EA2E2]">readOnly</code> acompañalo de texto visible o <code className="text-[#9EA2E2]">sr-only</code> con el puntaje numérico.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">La escala de hover (<code className="text-[#9EA2E2]">1.2</code>) y tap (<code className="text-[#9EA2E2]">0.9</code>) usa Framer Motion; envolvé tu app en <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> para suprimir el escalado.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 8. REFERENCIA COMPLETA DE API + TIPOS EXPORTADOS */}
      <section id="sr-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — StarRating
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
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Calificación actual; rellena cada estrella cuyo índice sea <code className="text-[#9EA2E2]">&lt;= value</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">max</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">5</td>
                  <td className="p-3">Número total de estrellas renderizadas.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onChange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(rating: number) =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Callback disparado al seleccionar una estrella (ignorado si <code className="text-[#9EA2E2]">readOnly</code> es <code className="text-[#9EA2E2]">true</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">readOnly</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Renderiza íconos estáticos no interactivos ideales para promedios y reseñas publicadas.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">size</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;sm&apos; | &apos;md&apos; | &apos;lg&apos;</td>
                  <td className="p-3 font-mono">&apos;md&apos;</td>
                  <td className="p-3">Dimensión de los íconos: <code className="text-[#9EA2E2]">16px</code> (sm), <code className="text-[#9EA2E2]">24px</code> (md) o <code className="text-[#9EA2E2]">32px</code> (lg).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales fusionadas con <code className="text-[#9EA2E2]">tailwind-merge</code> en el contenedor raíz.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Activa microvibración háptica ligera al tocar una estrella en dispositivos móviles.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="StarRatingTypes.ts" />
        </div>
      </section>
    </div>
  );
}
