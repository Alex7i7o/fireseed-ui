/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { ChatInput } from '../components/ChatInput';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  Keyboard,
  Layers,
  Rocket,
  ShieldAlert,
  Smartphone,
  Wind,
  XCircle
} from 'lucide-react';

const QUICK_NAV_ITEMS = [
  { id: 'ci-quickstart', label: 'Quick Start' },
  { id: 'ci-estados', label: 'Modos y Receta' },
  { id: 'ci-tailwind', label: 'Tailwind CSS' },
  { id: 'ci-uso', label: 'Cuándo Usar' },
  { id: 'ci-a11y', label: 'Accesibilidad' },
  { id: 'ci-api', label: 'API & Tipos' }
];

const codigoInstalacion = `# Incluye peerDependencies estándar de fireseed-ui:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una vez:
import 'fireseed-ui/style.css';

// 2. Conectá value, onChange y onSend (componente 100% controlado):
import { useState } from 'react';
import { ChatInput } from 'fireseed-ui';

export function BarraChat() {
  const [mensaje, setMensaje] = useState('');

  const handleSend = () => {
    console.log('Enviado:', mensaje);
    setMensaje('');
  };

  return (
    <div className="max-w-lg w-full rounded-2xl overflow-hidden border border-[#9EA2E2]/25">
      <ChatInput
        value={mensaje}
        onChange={setMensaje}
        onSend={handleSend}
        placeholder="Escribí tu consulta..."
        quickPrompts={['¿Cuáles son los horarios?', 'Precios de clases']}
      />
    </div>
  );
}`;

const codigoModosYReceta = `import { useState } from 'react';
import { ChatInput } from 'fireseed-ui';

export function ComposerControlado() {
  const [texto, setTexto] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [multiline, setMultiline] = useState(true);
  const [historial, setHistorial] = useState<string[]>([]);

  const enviar = (contenido = texto) => {
    const limpio = contenido.trim();
    if (!limpio) return;
    setIsLoading(true);
    setTexto('');
    setTimeout(() => {
      setHistorial((prev) => [...prev, limpio]);
      setIsLoading(false);
    }, 900);
  };

  return (
    <div className="max-w-lg w-full space-y-3">
      <div className="rounded-2xl overflow-hidden border border-[#9EA2E2]/25">
        <ChatInput
          value={texto}
          onChange={setTexto}
          onSend={() => enviar()}
          isLoading={isLoading}
          multiline={multiline}
          placeholder={multiline ? 'Enter envía · Shift+Enter nueva línea' : 'Modo 1 línea (input)...'}
          quickPrompts={['Reservar turno', 'Hablar con humana', 'Ver mi saldo']}
          onSelectPrompt={(prompt) => enviar(prompt)}
          onAttach={() => setHistorial((prev) => [...prev, '[Archivo adjunto]'])}
        />
      </div>

      {historial.length > 0 && (
        <p className="text-xs font-mono text-emerald-400">
          Último envío: {historial[historial.length - 1]}
        </p>
      )}
    </div>
  );
}`;

const codigoTailwind = `import { useState } from 'react';
import { ChatInput } from 'fireseed-ui';

export function ChatInputFlotante() {
  const [texto, setTexto] = useState('');

  return (
    <ChatInput
      value={texto}
      onChange={setTexto}
      onSend={() => setTexto('')}
      placeholder="Preguntale al asistente..."
      className="max-w-lg rounded-2xl border border-[#FBBF24]/30 shadow-2xl bg-[#1A0B2E]/95"
    />
  );
}`;

const codigoTipos = `import type { ChatInputProps } from 'fireseed-ui';

// Wrapper tipado para reutilizar la barra en distintos canales:
export type CanalChatInputProps = Omit<ChatInputProps, 'quickPrompts'> & {
  sugerencias?: string[];
};`;

export function ChatInputDocs() {
  const [heroValue, setHeroValue] = useState('');
  const [heroLastSent, setHeroLastSent] = useState<string | null>(null);

  const [recetaText, setRecetaText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDisabled, setIsDisabled] = useState(false);
  const [multiline, setMultiline] = useState(true);
  const [recetaLog, setRecetaLog] = useState<string>('Esperando mensaje...');

  const handleRecetaSend = (overrideText?: string) => {
    const content = (overrideText ?? recetaText).trim();
    if (!content) return;
    setIsLoading(true);
    setRecetaText('');
    setRecetaLog(`Procesando "${content}"...`);
    setTimeout(() => {
      setIsLoading(false);
      setRecetaLog(`Enviado con éxito: "${content}"`);
    }, 900);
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
            <Smartphone className="w-3.5 h-3.5" />
            ÁTOMO • BARRA DE ENTRADA MOBILE-NATIVE
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          ChatInput
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Barra controlada de composición de mensajes con auto-expansión vertical hasta <code className="text-[#9EA2E2]">120px</code>, envío con <code className="text-[#FBBF24]">Enter</code> (salto de línea con <code className="text-[#FBBF24]">Shift+Enter</code>), carrusel desplazable de <code className="text-[#9EA2E2]">quickPrompts</code>, botón opcional de adjuntos y estado de carga integrado.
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
        title="Probalo ahora — Barra de Entrada por Defecto"
        description="Tocá un Quick Prompt para precargarlo en el campo (comportamiento default cuando no pasás onSelectPrompt) o escribí y pulsá Enter."
        code={codigoQuickStart}
        filename="BarraChat.tsx"
        previewClassName="p-6 sm:p-8 bg-[#0B0217]"
      >
        <div className="max-w-lg w-full space-y-3">
          <div className="rounded-2xl overflow-hidden border border-[#9EA2E2]/25 shadow-xl">
            <ChatInput
              value={heroValue}
              onChange={setHeroValue}
              onSend={() => {
                setHeroLastSent(heroValue.trim());
                setHeroValue('');
              }}
              placeholder="Escribí tu consulta..."
              quickPrompts={['¿Cuáles son los horarios?', 'Precios de clases']}
            />
          </div>
          {heroLastSent && (
            <p className="text-xs font-mono text-emerald-400 text-center">
              ✓ Último envío: &quot;{heroLastSent}&quot;
            </p>
          )}
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN & QUICK START */}
      <section id="ci-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">ChatInput</code> es 100% controlado: siempre recibe <code className="text-[#9EA2E2]">value</code>, <code className="text-[#9EA2E2]">onChange</code> y <code className="text-[#9EA2E2]">onSend</code>. No dispara <code className="text-[#9EA2E2]">onSend</code> si el texto está vacío o contiene solo espacios.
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
            Paso 2 — Importá estilos y conectá tu estado
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="BarraChat.tsx" />
        </div>
      </section>

      {/* 4. MODOS, ESTADOS Y RECETA CONTROLADA */}
      <section id="ci-estados" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Modos (<code className="text-[#FBBF24]">multiline</code>), Estados y Envío Directo de Prompts
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Alterná entre <code className="text-[#FBBF24]">multiline=&#123;true&#125;</code> (<code className="text-[#9EA2E2]">&lt;textarea&gt;</code> auto-expandible) y <code className="text-[#FBBF24]">multiline=&#123;false&#125;</code> (<code className="text-[#9EA2E2]">&lt;input&gt;</code> de 1 línea), probá el envío inmediato vía <code className="text-[#9EA2E2]">onSelectPrompt</code> y el bloqueo de <code className="text-[#9EA2E2]">isLoading</code> / <code className="text-[#9EA2E2]">disabled</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Receta Completa: Envío Asíncrono, Adjuntos y Estados"
          description="Al tocar un Quick Prompt aquí, onSelectPrompt lo envía directamente y activa el spinner de isLoading."
          code={codigoModosYReceta}
          filename="ComposerControlado.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="max-w-lg w-full space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setMultiline((v) => !v)}
                className="px-3 py-1 rounded-lg bg-[#241142] border border-[#9EA2E2]/25 text-xs font-mono text-[#FBBF24] cursor-pointer"
              >
                multiline: {multiline ? 'true (textarea)' : 'false (input)'}
              </button>
              <button
                type="button"
                onClick={() => setIsDisabled((v) => !v)}
                className={`px-3 py-1 rounded-lg border text-xs font-mono cursor-pointer ${
                  isDisabled
                    ? 'bg-rose-500/15 border-rose-500/35 text-rose-300'
                    : 'bg-[#1A0B2E] border-[#9EA2E2]/20 text-[#9EA2E2]'
                }`}
              >
                disabled: {isDisabled ? 'true' : 'false'}
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#9EA2E2]/25 shadow-xl">
              <ChatInput
                value={recetaText}
                onChange={setRecetaText}
                onSend={() => handleRecetaSend()}
                isLoading={isLoading}
                disabled={isDisabled}
                multiline={multiline}
                placeholder={multiline ? 'Enter envía · Shift+Enter nueva línea' : 'Modo 1 línea (input)...'}
                quickPrompts={['Reservar turno', 'Hablar con humana', 'Ver mi saldo']}
                onSelectPrompt={(prompt) => handleRecetaSend(prompt)}
                onAttach={() => setRecetaLog('Botón de adjuntos disparado (onAttach)')}
              />
            </div>

            <p className="text-xs font-mono text-[#9EA2E2] text-center">{recetaLog}</p>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="ci-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            La barra raíz aplica <code className="text-[#9EA2E2]">w-full border-t backdrop-blur-md</code> pensada para fijarse al pie de un contenedor de chat. Pasando <code className="text-[#FBBF24]">className</code> podés transformarla en una cápsula flotante con bordes redondeados y sombra propia.
          </p>
        </div>

        <ComponentPlayground
          title="Barra Flotante Estilizada con className"
          description="Ideal para widgets de soporte o buscadores conversacionales independientes."
          code={codigoTailwind}
          filename="ChatInputFlotante.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <ChatInput
            value={heroValue}
            onChange={setHeroValue}
            onSend={() => setHeroValue('')}
            placeholder="Preguntale al asistente..."
            className="max-w-lg rounded-2xl border border-[#FBBF24]/30 shadow-2xl bg-[#1A0B2E]/95"
          />
        </ComponentPlayground>
      </section>

      {/* 6. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="ci-uso" className="space-y-4 scroll-mt-24">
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
              <li>Asistentes de IA, soporte al cliente, recepción conversacional y chats embebidos en mobile/desktop.</li>
              <li>Flujos donde <code className="text-emerald-300">quickPrompts</code> reduce la fricción de escritura en pantallas táctiles.</li>
              <li>Interfaces con adjunto de comprobantes o imágenes delegando el selector de archivo en <code className="text-emerald-300">onAttach</code>.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Campos de texto largos dentro de formularios tradicionales (usá <code className="text-rose-300">Textarea</code> o <code className="text-rose-300">InputField</code>).</li>
              <li>Uso no controlado: <code className="text-rose-300">value</code>, <code className="text-rose-300">onChange</code> y <code className="text-rose-300">onSend</code> son obligatorios.</li>
              <li>Editores enriquecidos con barra de formato Markdown/WYSIWYG.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="ci-a11y" className="space-y-4 scroll-mt-24">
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
                <td className="p-3 font-mono text-[#FBBF24]">Enter</td>
                <td className="p-3">Ejecuta <code className="text-[#9EA2E2]">onSend()</code> si el texto tiene contenido no vacío y el componente no está <code className="text-[#9EA2E2]">disabled</code> ni <code className="text-[#9EA2E2]">isLoading</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Shift + Enter</td>
                <td className="p-3">Inserta un salto de línea natural cuando <code className="text-[#9EA2E2]">multiline</code> es <code className="text-[#9EA2E2]">true</code> y auto-ajusta la altura hasta <code className="text-[#9EA2E2]">120px</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Etiquetas ARIA</td>
                <td className="p-3">Los botones de icono incluyen <code className="text-[#9EA2E2]">aria-label=&quot;Adjuntar archivo&quot;</code> y <code className="text-[#9EA2E2]">aria-label=&quot;Enviar mensaje&quot;</code> junto con <code className="text-[#9EA2E2]">title</code> descriptivo.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Sin animaciones de entrada ni resortes; el único indicador animado es <code className="text-[#9EA2E2]">animate-spin</code> en el spinner cuando <code className="text-[#9EA2E2]">isLoading</code> está activo.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="ci-api" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — ChatInput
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
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Texto actual del campo controlado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onChange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(value: string) =&gt; void</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Callback disparado al tipear y también al tocar un <code className="text-[#9EA2E2]">quickPrompt</code> si <code className="text-[#9EA2E2]">onSelectPrompt</code> no fue provisto.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onSend</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">() =&gt; void</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Callback ejecutado al enviar el formulario o pulsar <code className="text-[#9EA2E2]">Enter</code> (solo si <code className="text-[#9EA2E2]">value.trim()</code> no está vacío).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">placeholder</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;Escribe un mensaje...&apos;</td>
                  <td className="p-3">Texto guía mostrado cuando el campo está vacío.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">disabled</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Deshabilita el campo de texto, los prompts rápidos, el botón adjuntar y el botón enviar.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">isLoading</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Reemplaza el icono de envío por un spinner <code className="text-[#9EA2E2]">Loader2</code> y bloquea la entrada mientras la IA procesa.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onAttach</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">() =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Si se provee, muestra el botón de clip a la izquierda para abrir tu selector de archivos.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">quickPrompts</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string[]</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Lista de chips con sugerencias rápidas en una fila horizontal desplazable sobre el input.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onSelectPrompt</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(prompt: string) =&gt; void</td>
                  <td className="p-3 font-mono">onChange(prompt)</td>
                  <td className="p-3">Handler personalizado al pulsar un chip de <code className="text-[#9EA2E2]">quickPrompts</code> (útil para enviar al instante).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">multiline</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Renderiza <code className="text-[#9EA2E2]">&lt;textarea&gt;</code> con auto-resize hasta <code className="text-[#9EA2E2]">120px</code>; en <code className="text-[#9EA2E2]">false</code> usa un <code className="text-[#9EA2E2]">&lt;input type=&quot;text&quot;&gt;</code> de 1 línea.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;&apos;</td>
                  <td className="p-3">Clases utilitarias de Tailwind anexadas al contenedor raíz.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="ChatInputTypes.ts" />
        </div>
      </section>
    </div>
  );
}
