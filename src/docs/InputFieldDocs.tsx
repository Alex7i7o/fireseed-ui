/* Developed by FireSeed - Fueling Innovation */
import { useState, type FormEvent } from 'react';
import { InputField } from '../components/InputField';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  Keyboard,
  Layers,
  Lock,
  Mail,
  Moon,
  Palette,
  Rocket,
  Search,
  ShieldAlert,
  Sun,
  TextCursorInput,
  XCircle
} from 'lucide-react';

const QUICK_NAV = [
  { id: 'if-quickstart', label: 'Quick Start' },
  { id: 'if-anatomia', label: 'Anatomía' },
  { id: 'if-variantes', label: 'Estados y Temas' },
  { id: 'if-tailwind', label: 'Tailwind CSS' },
  { id: 'if-recetas', label: 'Integración' },
  { id: 'if-a11y', label: 'Uso y A11y' },
  { id: 'if-api', label: 'API y Tipos' }
] as const;

const codigoInstalacion = `# Incluye peerDependencies requeridas por el ecosistema FireSeed UI:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya las tiene instaladas:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. Importá los estilos una sola vez en main.tsx / App.tsx:
import 'fireseed-ui/style.css';

// 2. Usá InputField con etiqueta, ícono y texto de ayuda:
import { InputField } from 'fireseed-ui';
import { Mail } from 'lucide-react';

export function CampoEmail() {
  return (
    <InputField
      label="Correo electrónico"
      type="email"
      placeholder="alex@fireseed.tech"
      leftIcon={<Mail className="w-4 h-4" />}
      helperText="Usaremos este correo para enviarte comprobantes."
    />
  );
}`;

const codigoAnatomia = `import { InputField } from 'fireseed-ui';
import { Search, Lock } from 'lucide-react';

{/* Contenedor vertical controlado por containerClassName */}
<InputField
  id="buscador-clientes"            // Opcional: si falta, se deriva de label en kebab-case
  label="Buscar alumna"             // Renderiza <label htmlFor={inputId}>
  leftIcon={<Search className="w-4 h-4" />}   // Agrega pl-10 automáticamente
  rightIcon={<Lock className="w-4 h-4" />}    // Agrega pr-10 automáticamente
  error="Este campo es obligatorio" // Activa aria-invalid y reemplaza helperText
  helperText="Buscá por nombre o DNI"
  containerClassName="max-w-md"     // Clases para el <div> contenedor
  className="font-mono"             // Clases para el <input> interno
/>`;

const codigoEstados = `import { InputField } from 'fireseed-ui';
import { Mail, Lock, Search } from 'lucide-react';

export function EstadosInput() {
  return (
    <div className="space-y-4 w-full max-w-sm">
      <InputField
        label="Normal con ícono"
        placeholder="Buscar operación..."
        leftIcon={<Search className="w-4 h-4" />}
        helperText="Presioná Enter para filtrar."
      />
      <InputField
        label="Con error de validación"
        type="email"
        defaultValue="correo-invalido"
        leftIcon={<Mail className="w-4 h-4" />}
        error="Ingresá un formato de correo válido."
      />
      <InputField
        label="Deshabilitado"
        defaultValue="FS-2026-LOCKED"
        rightIcon={<Lock className="w-4 h-4" />}
        disabled
      />
    </div>
  );
}`;

const codigoTailwind = `import { InputField } from 'fireseed-ui';

export function InputsTailwind() {
  return (
    <div className="space-y-4 w-full max-w-md">
      {/* Input tipo cápsula con borde dorado */}
      <InputField
        label="Código promocional"
        placeholder="FIRESEED20"
        className="rounded-full border-[#FBBF24]/40 bg-[#1A0B2E] font-mono uppercase tracking-widest text-[#FBBF24]"
      />

      {/* Superficie adaptable a modo claro y oscuro */}
      <InputField
        label="Nombre completo"
        placeholder="Camila Rossi"
        containerClassName="w-full"
        className="bg-white text-slate-900 border-slate-300 placeholder:text-slate-400 dark:bg-[#120524] dark:text-[#FFF6DF] dark:border-[#9EA2E2]/25"
      />
    </div>
  );
}`;

const codigoControlado = `import { useState, type FormEvent } from 'react';
import { InputField, Button } from 'fireseed-ui';
import { Mail } from 'lucide-react';

export function FormularioValidado() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | undefined>();
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes('@')) {
      setError('Ingresá un correo electrónico válido.');
      setEnviado(false);
      return;
    }
    setError(undefined);
    setEnviado(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 w-full max-w-sm">
      <InputField
        label="Email de contacto"
        type="email"
        value={email}
        onChange={(e) => {
          setEmail(e.target.value);
          if (error) setError(undefined);
        }}
        leftIcon={<Mail className="w-4 h-4" />}
        placeholder="nombre@estudio.com"
        error={error}
        helperText="Validación controlada al enviar."
      />
      <Button type="submit" size="sm" className="w-full">
        Suscribirme
      </Button>
      {enviado && <p className="text-xs text-emerald-400">Registro confirmado para {email}</p>}
    </form>
  );
}`;

const codigoTipos = `import type { InputFieldProps, TextareaProps } from 'fireseed-ui';

// InputFieldProps extiende React.InputHTMLAttributes<HTMLInputElement>
// y soporta React.forwardRef<HTMLInputElement> (ideal para React Hook Form).
type CampoControlado = Pick<InputFieldProps, 'label' | 'error' | 'helperText' | 'leftIcon'>;`;

export function InputFieldDocs() {
  const [heroEmail, setHeroEmail] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formError, setFormError] = useState<string | undefined>();
  const [formSent, setFormSent] = useState(false);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDemoSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formEmail.includes('@')) {
      setFormError('Ingresá un correo electrónico válido.');
      setFormSent(false);
      return;
    }
    setFormError(undefined);
    setFormSent(true);
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA EN ESTA PÁGINA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <TextCursorInput className="w-3.5 h-3.5" />
            ÁTOMO • ENTRADA DE TEXTO
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          InputField
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Campo de texto accesible con etiqueta vinculada automáticamente, íconos izquierdo y derecho, estado de error con <code className="text-[#FBBF24]">aria-invalid</code>, texto auxiliar y compatibilidad nativa con <code className="text-[#FBBF24]">forwardRef</code>.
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
        title="Vista Previa Principal — Campo de Correo"
        description="Escribí dentro del campo para comprobar el foco dorado, el espaciado del ícono izquierdo y el helperText."
        code={codigoQuickStart}
        filename="CampoEmail.tsx"
        previewClassName="p-8 sm:p-12 flex items-center justify-center bg-[#0B0217]"
      >
        <div className="w-full max-w-sm">
          <InputField
            label="Correo electrónico"
            type="email"
            value={heroEmail}
            onChange={(e) => setHeroEmail(e.target.value)}
            placeholder="alex@fireseed.tech"
            leftIcon={<Mail className="w-4 h-4" />}
            helperText="Usaremos este correo para enviarte comprobantes."
          />
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="if-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Instalá el paquete e importá <code className="text-[#FBBF24]">InputField</code> directamente en cualquier formulario React.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 1 — Instalá fireseed-ui y sus peerDependencies
          </p>
          <CodeBlock code={codigoInstalacion} language="bash" filename="Terminal" />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 2 — Importá los estilos y montá el campo
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="CampoEmail.tsx" />
        </div>
      </section>

      {/* 4. ANATOMÍA */}
      <section id="if-anatomia" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía del Componente
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            El componente agrupa etiqueta, caja de entrada con íconos posicionados absolutamente y retroalimentación inferior dentro de un único wrapper semántico.
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="AnatomiaInputField.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">id automático</code>
            <p className="text-[#FFF6DF]/75">Si omitís <code className="text-[#9EA2E2]">id</code> pero pasás <code className="text-[#9EA2E2]">label</code>, genera un slug en minúsculas para vincular <code className="text-[#9EA2E2]">htmlFor</code>.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">leftIcon / rightIcon</code>
            <p className="text-[#FFF6DF]/75">Se ubican con <code className="text-[#9EA2E2]">pointer-events-none</code> y ajustan automáticamente <code className="text-[#9EA2E2]">pl-10</code> / <code className="text-[#9EA2E2]">pr-10</code>.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">error vs helperText</code>
            <p className="text-[#FFF6DF]/75">Cuando <code className="text-[#9EA2E2]">error</code> está definido, oculta <code className="text-[#9EA2E2]">helperText</code>, pinta el borde en rosa y marca <code className="text-[#9EA2E2]">aria-invalid</code>.</p>
          </div>
        </div>
      </section>

      {/* 5. ESTADOS Y MODO OSCURO / CLARO */}
      <section id="if-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Estados y Comparativa de Superficies
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Estados por defecto, error, deshabilitado y ejemplo de adaptación a superficies claras mediante <code className="text-[#FBBF24]">className</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Estados Reales en Modo Oscuro y Modo Claro"
          description="InputField nace calibrado para superficies oscuras; en fondos claros sobrescribí colores con className."
          code={codigoEstados}
          filename="EstadosInput.tsx"
          previewClassName="p-5 sm:p-7 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-4">
              <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#FBBF24]">
                  <Moon className="w-3.5 h-3.5" /> Modo Oscuro (Nativo)
                </span>
              </div>
              <InputField
                label="Búsqueda rápida"
                placeholder="Buscar operación..."
                leftIcon={<Search className="w-4 h-4" />}
                helperText="Presioná Enter para filtrar."
              />
              <InputField
                label="Con error"
                type="email"
                defaultValue="correo-invalido"
                leftIcon={<Mail className="w-4 h-4" />}
                error="Ingresá un formato de correo válido."
              />
              <InputField
                label="Solo lectura / Deshabilitado"
                defaultValue="FS-2026-LOCKED"
                rightIcon={<Lock className="w-4 h-4" />}
                disabled
              />
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] text-slate-900 p-5 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-slate-800">
                  <Sun className="w-3.5 h-3.5" /> Modo Claro (vía className)
                </span>
              </div>
              <InputField
                label="Búsqueda rápida"
                placeholder="Buscar operación..."
                leftIcon={<Search className="w-4 h-4 text-slate-400" />}
                containerClassName="[&_label]:text-slate-700 [&_p]:text-slate-500"
                className="bg-slate-50 text-slate-900 border-slate-300 placeholder:text-slate-400 hover:border-slate-400"
                helperText="Adaptado con utilidades Tailwind."
              />
              <InputField
                label="Con error"
                type="email"
                defaultValue="correo-invalido"
                leftIcon={<Mail className="w-4 h-4 text-rose-500" />}
                containerClassName="[&_label]:text-slate-700"
                className="bg-rose-50/40 text-slate-900 border-rose-400"
                error="Ingresá un formato de correo válido."
              />
              <InputField
                label="Deshabilitado"
                defaultValue="FS-2026-LOCKED"
                rightIcon={<Lock className="w-4 h-4 text-slate-400" />}
                containerClassName="[&_label]:text-slate-700"
                className="bg-slate-100 text-slate-500 border-slate-200"
                disabled
              />
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. ESTILIZADO CON TAILWIND CSS */}
      <section id="if-tailwind" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Estilizado con Tailwind CSS (<code className="text-[#FBBF24]">className</code> y <code className="text-[#FBBF24]">containerClassName</code>)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Usá <code className="text-[#FBBF24]">className</code> para el elemento <code className="text-[#9EA2E2]">&lt;input&gt;</code> y <code className="text-[#FBBF24]">containerClassName</code> para el ancho, espaciado o estilos del contenedor.
          </p>
        </div>

        <ComponentPlayground
          title="Personalización de Contenedor e Input"
          code={codigoTailwind}
          filename="InputsTailwind.tsx"
          previewClassName="p-6 bg-[#0B0217]"
        >
          <div className="space-y-4 w-full max-w-md">
            <InputField
              label="Código promocional"
              placeholder="FIRESEED20"
              className="rounded-full border-[#FBBF24]/40 bg-[#1A0B2E] font-mono uppercase tracking-widest text-[#FBBF24]"
            />
            <InputField
              label="Nombre completo"
              placeholder="Camila Rossi"
              containerClassName="w-full"
              className="bg-[#120524] text-[#FFF6DF] border-[#9EA2E2]/25 focus:border-[#FBBF24]"
            />
          </div>
        </ComponentPlayground>
      </section>

      {/* 7. INTEGRACIÓN REAL */}
      <section id="if-recetas" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Integración Real: Formulario Controlado con Validación
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Conectá <code className="text-[#FBBF24]">value</code>, <code className="text-[#FBBF24]">onChange</code> y <code className="text-[#FBBF24]">error</code> a <code className="text-[#9EA2E2]">useState</code> (o pasá <code className="text-[#9EA2E2]">{'{...register("email")}'}</code> de React Hook Form gracias a <code className="text-[#9EA2E2]">forwardRef</code>).
          </p>
        </div>

        <ComponentPlayground
          title="Validación Interactiva en Vivo"
          description="Intentá enviar el formulario vacío o sin @ para disparar el estado de error."
          code={codigoControlado}
          filename="FormularioValidado.tsx"
          previewClassName="p-8 bg-[#0B0217]"
        >
          <form onSubmit={handleDemoSubmit} className="space-y-3 w-full max-w-sm">
            <InputField
              label="Email de contacto"
              type="text"
              value={formEmail}
              onChange={(e) => {
                setFormEmail(e.target.value);
                if (formError) setFormError(undefined);
              }}
              leftIcon={<Mail className="w-4 h-4" />}
              placeholder="nombre@estudio.com"
              error={formError}
              helperText="Validación controlada al enviar."
            />
            <Button type="submit" size="sm" className="w-full">
              Suscribirme
            </Button>
            {formSent && (
              <p className="text-xs font-mono text-emerald-400">
                Registro confirmado para {formEmail}
              </p>
            )}
          </form>
        </ComponentPlayground>
      </section>

      {/* 8. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="if-a11y" className="space-y-6 scroll-mt-24">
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
                <li>Datos de una sola línea: nombres, correos, contraseñas, teléfonos, montos o búsquedas.</li>
                <li>Formularios controlados o con <code className="text-emerald-300">react-hook-form</code> vía <code className="text-emerald-300">ref</code>.</li>
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
              <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
                <XCircle className="w-4 h-4" /> No usar para
              </h3>
              <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
                <li>Textos multilínea o descripciones largas (usá <code className="text-rose-300">Textarea</code>).</li>
                <li>Botones interactivos dentro de <code className="text-rose-300">rightIcon</code>: ese contenedor usa <code className="text-rose-300">pointer-events-none</code>, así que un botón allí no recibiría clics.</li>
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
                  <th className="p-3">Aspecto</th>
                  <th className="p-3">Comportamiento Real</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Etiqueta vinculada</td>
                  <td className="p-3">Asocia <code className="text-[#9EA2E2]">&lt;label htmlFor&gt;</code> con <code className="text-[#9EA2E2]">&lt;input id&gt;</code> automáticamente; si hay dos campos con el mismo <code className="text-[#9EA2E2]">label</code>, pasá un <code className="text-[#9EA2E2]">id</code> único.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">aria-invalid</td>
                  <td className="p-3">Se establece en <code className="text-[#9EA2E2]">true</code> automáticamente cuando <code className="text-[#9EA2E2]">error</code> tiene valor.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Tab / Teclado</td>
                  <td className="p-3">Navegación nativa de <code className="text-[#9EA2E2]">&lt;input&gt;</code> con foco visible (<code className="text-[#9EA2E2]">focus:ring-2 focus:ring-accent/50</code>) y altura mínima táctil de <code className="text-[#9EA2E2]">44px</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                  <td className="p-3">No utiliza animaciones de desplazamiento ni partículas; solo transiciones CSS suaves de borde y anillo de foco.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. REFERENCIA COMPLETA DE API Y TIPOS */}
      <section id="if-api" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — InputField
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
                  <td className="p-3">Etiqueta superior en mayúsculas vinculada al input mediante <code className="text-[#9EA2E2]">htmlFor</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">error</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Mensaje de error en rosa; activa <code className="text-[#9EA2E2]">aria-invalid=&quot;true&quot;</code> y reemplaza <code className="text-[#9EA2E2]">helperText</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">helperText</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Texto de ayuda inferior visible mientras no exista <code className="text-[#9EA2E2]">error</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">leftIcon</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Ícono decorativo al inicio del campo (agrega <code className="text-[#9EA2E2]">pl-10</code>, no interactivo).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">rightIcon</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Ícono decorativo al final del campo (agrega <code className="text-[#9EA2E2]">pr-10</code>, no interactivo).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">containerClassName</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind aplicadas al <code className="text-[#9EA2E2]">&lt;div&gt;</code> contenedor externo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind aplicadas directamente al <code className="text-[#9EA2E2]">&lt;input&gt;</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">id</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">slug(label)</td>
                  <td className="p-3">Identificador explícito del input y de su etiqueta asociada.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabled</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Deshabilita la escritura y aplica opacidad reducida.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">...props</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">InputHTMLAttributes&lt;HTMLInputElement&gt;</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Acepta <code className="text-[#9EA2E2]">type</code>, <code className="text-[#9EA2E2]">value</code>, <code className="text-[#9EA2E2]">onChange</code>, <code className="text-[#9EA2E2]">placeholder</code>, <code className="text-[#9EA2E2]">name</code>, <code className="text-[#9EA2E2]">required</code> y <code className="text-[#9EA2E2]">ref</code>.</td>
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
