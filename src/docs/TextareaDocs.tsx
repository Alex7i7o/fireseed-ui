/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Textarea } from '../components/Textarea';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  AlignLeft,
  CheckCircle2,
  Keyboard,
  Layers,
  Palette,
  Rocket,
  ShieldAlert,
  XCircle
} from 'lucide-react';

const QUICK_NAV = [
  { id: 'ta-quickstart', label: 'Quick Start' },
  { id: 'ta-variantes', label: 'Estados & Receta' },
  { id: 'ta-tailwind', label: 'Tailwind CSS' },
  { id: 'ta-uso', label: 'Cuándo Usar' },
  { id: 'ta-a11y', label: 'Accesibilidad' },
  { id: 'ta-api', label: 'API & Tipos' }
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

// 2. Renderizá Textarea con etiqueta y texto de ayuda:
import { useState } from 'react';
import { Textarea } from 'fireseed-ui';

export function NotaClase() {
  const [nota, setNota] = useState('');

  return (
    <Textarea
      label="Notas de la Sesión"
      placeholder="Escribí observaciones sobre postura o progreso..."
      value={nota}
      onChange={(e) => setNota(e.target.value)}
      hint="Visible únicamente para el equipo de instructores."
    />
  );
}`;

const codigoEstados = `import { useState } from 'react';
import { Textarea } from 'fireseed-ui';

export function FichaMedica() {
  const [evolucion, setEvolucion] = useState(
    'Alumna con leve molestia en hombro derecho; se ajustó carga de resortes.'
  );
  const [motivo, setMotivo] = useState('Cancelado');

  return (
    <div className="w-full max-w-lg space-y-5">
      {/* 1. Auto-resize + contador en tiempo real */}
      <Textarea
        label="Evolución y Lesiones (Auto-Resize)"
        value={evolucion}
        onChange={(e) => setEvolucion(e.target.value)}
        autoResize
        showCount
        maxLength={200}
        hint="El campo crece automáticamente al agregar líneas."
      />

      {/* 2. Validación con error (activa aria-invalid y borde carmesí) */}
      <Textarea
        label="Motivo de Baja"
        value={motivo}
        onChange={(e) => setMotivo(e.target.value)}
        rows={2}
        error={motivo.trim().length < 15 ? 'Ingresá al menos 15 caracteres de detalle.' : undefined}
        hint="Detalle válido."
      />

      {/* 3. Estado deshabilitado */}
      <Textarea
        label="Registro Archivado"
        defaultValue="Historial cerrado el 10/11 — solo lectura."
        rows={2}
        disabled
      />
    </div>
  );
}`;

const codigoTailwind = `import { Textarea } from 'fireseed-ui';

{/* Desactivar redimensionamiento manual y usar tipografía monoespaciada */}
<Textarea
  label="Payload JSON"
  rows={4}
  className="resize-none font-mono text-xs bg-[#120524] border-[#FBBF24]/30"
  placeholder='{ "evento": "turno.confirmado" }'
/>`;

const codigoTipos = `import { forwardRef } from 'react';
import type { TextareaProps } from 'fireseed-ui';
import { Textarea } from 'fireseed-ui';

export const NotaClinica = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (props, ref) => (
    <Textarea ref={ref} autoResize showCount maxLength={300} {...props} />
  )
);`;

export function TextareaDocs() {
  const [heroNota, setHeroNota] = useState('');
  const [evolucion, setEvolucion] = useState(
    'Alumna con leve molestia en hombro derecho; se ajustó carga de resortes.'
  );
  const [motivo, setMotivo] = useState('Cancelado');

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA COMPACTA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <AlignLeft className="w-3.5 h-3.5" />
            ÁTOMO • ENTRADA MULTILÍNEA
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Textarea
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Campo de texto multilínea con soporte <code className="text-[#FBBF24]">forwardRef</code>, expansión automática por contenido (<code className="text-[#FBBF24]">autoResize</code>), contador de caracteres (<code className="text-[#FBBF24]">showCount</code> + <code className="text-[#FBBF24]">maxLength</code>) y vinculación automática de etiquetas y validación ARIA.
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
        title="Probalo ahora — Variante por defecto"
        description="Textarea estándar con rows=3, label asociado por useId(), anillo de foco dorado y pie de ayuda."
        code={codigoQuickStart}
        filename="NotaClase.tsx"
        previewClassName="p-8 sm:p-10 bg-[#0B0217]"
      >
        <div className="w-full max-w-lg p-5 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 shadow-xl">
          <Textarea
            label="Notas de la Sesión"
            placeholder="Escribí observaciones sobre postura o progreso..."
            value={heroNota}
            onChange={(e) => setHeroNota(e.target.value)}
            hint="Visible únicamente para el equipo de instructores."
          />
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="ta-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Funciona tanto controlado (<code className="text-[#FBBF24]">value</code> + <code className="text-[#FBBF24]">onChange</code>) como no controlado (<code className="text-[#FBBF24]">defaultValue</code> o React Hook Form vía <code className="text-[#9EA2E2]">ref</code>).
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
            Paso 2 — Importá estilos globales y conectá el campo
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="NotaClase.tsx" />
        </div>
      </section>

      {/* 4. ESTADOS Y RECETA REAL */}
      <section id="ta-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Auto-Resize, Contador, Validación y Estado Deshabilitado
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Cuando <code className="text-[#FBBF24]">error</code> está presente reemplaza visualmente a <code className="text-[#FBBF24]">hint</code>. Para que <code className="text-[#FBBF24]">showCount</code> actualice en tiempo real, usalo junto a <code className="text-[#FBBF24]">maxLength</code> y <code className="text-[#FBBF24]">value</code> controlado.
          </p>
        </div>

        <ComponentPlayground
          title="Receta: Ficha Médica con Validación en Vivo"
          description="Escribí varias líneas en el primer campo o completá 15 caracteres en el segundo para limpiar el error."
          code={codigoEstados}
          filename="FichaMedica.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full max-w-lg space-y-5 p-5 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20">
            <Textarea
              label="Evolución y Lesiones (Auto-Resize)"
              value={evolucion}
              onChange={(e) => setEvolucion(e.target.value)}
              autoResize
              showCount
              maxLength={200}
              hint="El campo crece automáticamente al agregar líneas."
            />

            <Textarea
              label="Motivo de Baja"
              value={motivo}
              onChange={(e) => setMotivo(e.target.value)}
              rows={2}
              error={
                motivo.trim().length < 15
                  ? 'Ingresá al menos 15 caracteres de detalle.'
                  : undefined
              }
              hint="Detalle válido."
            />

            <Textarea
              label="Registro Archivado"
              defaultValue="Historial cerrado el 10/11 — solo lectura."
              rows={2}
              disabled
            />
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="ta-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS (className)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            La prop <code className="text-[#FBBF24]">className</code> se aplica directamente al elemento <code className="text-[#9EA2E2]">&lt;textarea&gt;</code> mediante <code className="text-[#9EA2E2]">tailwind-merge</code>, permitiéndote ajustar tipografía, fondo, borde o comportamiento de <code className="text-[#9EA2E2]">resize-*</code>.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Control de Resize</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Incluye <code className="text-[#9EA2E2]">resize-y</code> por defecto. Al usar <code className="text-[#9EA2E2]">autoResize</code>, podés pasar <code className="text-[#9EA2E2]">resize-none</code> para evitar arrastres manuales.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Anillo de Foco y Error</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Combina <code className="text-[#9EA2E2]">focus:border-accent focus:ring-accent/30</code> en reposo y cambia automáticamente a <code className="text-[#9EA2E2]">border-rose-500</code> al existir <code className="text-[#9EA2E2]">error</code>.
            </p>
          </div>
        </div>

        <CodeBlock code={codigoTailwind} language="tsx" filename="TextareaTailwind.tsx" />
      </section>

      {/* 6. CUÁNDO USAR + ACCESIBILIDAD */}
      <section id="ta-uso" className="space-y-4 scroll-mt-24">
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
              <li>Descripciones, comentarios, notas clínicas, mensajes o feedback de más de una línea.</li>
              <li>Campos con límite estricto donde el usuario necesita ver cuántos caracteres le quedan.</li>
              <li>Formularios integrados con React Hook Form o refs nativos gracias a <code className="text-emerald-300">forwardRef</code>.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Datos cortos de una sola línea (nombre, email, teléfono): usá <code className="text-rose-300">InputField</code>.</li>
              <li>Compositor de mensajería con envío por Enter y adjuntos: usá <code className="text-rose-300">ChatInput</code>.</li>
              <li>Texto enriquecido con formato WYSIWYG (negritas, tablas, imágenes incrustadas).</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="ta-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Tecla / Atributo</th>
                <th className="p-3">Acción Automática</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">label + htmlFor</td>
                <td className="p-3">Genera un <code className="text-[#9EA2E2]">id</code> único con <code className="text-[#9EA2E2]">React.useId()</code> si no se pasa uno y vincula el <code className="text-[#9EA2E2]">&lt;label&gt;</code> automáticamente.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">aria-invalid</td>
                <td className="p-3">Se activa como <code className="text-[#9EA2E2]">true</code> cuando existe un texto en <code className="text-[#9EA2E2]">error</code>, alertando a lectores de pantalla.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Tab / Enter</td>
                <td className="p-3"><code className="text-[#9EA2E2]">Tab</code> enfoca con anillo dorado visible; <code className="text-[#9EA2E2]">Enter</code> inserta saltos de línea nativos sin enviar el formulario.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Sin animaciones continuas; el foco usa transición suave de color (<code className="text-[#9EA2E2]">200ms</code>) y <code className="text-[#9EA2E2]">autoResize</code> ajusta altura directamente.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="ta-api" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Textarea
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
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Etiqueta superior vinculada al campo mediante <code className="text-[#9EA2E2]">htmlFor</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">error</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Mensaje de error en rojo carmesí; aplica <code className="text-[#9EA2E2]">aria-invalid=&quot;true&quot;</code> y reemplaza a <code className="text-[#9EA2E2]">hint</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">hint</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Texto auxiliar en el pie izquierdo cuando no hay mensaje de error activo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">autoResize</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Expande o contrae la altura según <code className="text-[#9EA2E2]">scrollHeight</code> al escribir o actualizar <code className="text-[#9EA2E2]">value</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">showCount</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Muestra el contador <code className="text-[#9EA2E2]">actual / maxLength</code> en el pie derecho (requiere <code className="text-[#9EA2E2]">maxLength</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">maxLength</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Límite nativo de caracteres; al alcanzarlo el contador se resalta en rojo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">rows</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">3</td>
                  <td className="p-3">Cantidad de líneas visibles inicialmente.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabled</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Bloquea la edición y atenúa el campo al 40% de opacidad.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">id</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">useId()</td>
                  <td className="p-3">Identificador personalizado para vincular <code className="text-[#9EA2E2]">&lt;label&gt;</code> y <code className="text-[#9EA2E2]">&lt;textarea&gt;</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales aplicadas directamente al <code className="text-[#9EA2E2]">&lt;textarea&gt;</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">ref / ...props</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">TextareaHTMLAttributes</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Soporta <code className="text-[#9EA2E2]">forwardRef</code> y todos los atributos nativos (<code className="text-[#9EA2E2]">value</code>, <code className="text-[#9EA2E2]">defaultValue</code>, <code className="text-[#9EA2E2]">onChange</code>, <code className="text-[#9EA2E2]">placeholder</code>, <code className="text-[#9EA2E2]">name</code>, <code className="text-[#9EA2E2]">required</code>).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="TextareaTypes.ts" />
        </div>
      </section>
    </div>
  );
}
