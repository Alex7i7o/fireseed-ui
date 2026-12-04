/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { Badge } from '../components/Badge';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  Download,
  FileCode2,
  Keyboard,
  Layers,
  Rocket,
  ShieldAlert,
  Wind,
  XCircle
} from 'lucide-react';

const QUICK_NAV_ITEMS = [
  { id: 'cb-quickstart', label: 'Quick Start' },
  { id: 'cb-variantes', label: 'Lenguajes y Receta' },
  { id: 'cb-tailwind', label: 'Tailwind CSS' },
  { id: 'cb-uso', label: 'Cuándo Usar' },
  { id: 'cb-a11y', label: 'Accesibilidad' },
  { id: 'cb-api', label: 'API & Tipos' }
];

const codigoInstalacion = `# Incluye peerDependencies estándar del ecosistema FireSeed:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoHeroSnippet = `import { Button, Badge } from 'fireseed-ui';

export function PanelEstado() {
  return (
    <div className="p-5 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 space-y-3">
      <Badge variant="success">En línea</Badge>
      <Button variant="glow" className="w-full">
        Desplegar Versión
      </Button>
    </div>
  );
}`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una vez:
import 'fireseed-ui/style.css';

// 2. Pasá el código fuente y el lenguaje soportado por PrismJS:
import { CodeBlock } from 'fireseed-ui';

const snippet = \`export const saludar = (nombre: string) => \\\`Hola, \${nombre}!\\\`;\`;

export function EjemploVisor() {
  return (
    <CodeBlock
      code={snippet}
      language="tsx"
      filename="saludar.tsx"
    />
  );
}`;

const SNIPPETS_POR_LENGUAJE = {
  tsx: {
    filename: 'PanelEstado.tsx',
    code: codigoHeroSnippet
  },
  typescript: {
    filename: 'clienteApi.ts',
    code: `export async function obtenerMetricas(tenantId: string): Promise<number> {
  const res = await fetch(\`/api/v1/tenants/\${tenantId}/metrics\`);
  if (!res.ok) throw new Error('Error consultando métricas');
  const data = (await res.json()) as { total: number };
  return data.total;
}`
  },
  css: {
    filename: 'src/theme.css',
    code: `@import "tailwindcss";

@theme {
  --color-primary: #120524;
  --color-accent: #FBBF24;
  --color-foreground: #FFF6DF;
}`
  },
  bash: {
    filename: 'Terminal',
    code: `npm install fireseed-ui framer-motion lucide-react
npm run dev`
  },
  json: {
    filename: 'client-config.json',
    code: `{
  "brand": "FireSeed",
  "accent": "#FBBF24",
  "plugins": ["pagos", "agenda", "comunicaciones"]
}`
  }
} as const;

const codigoSelectorLenguaje = `import { useState } from 'react';
import { CodeBlock } from 'fireseed-ui';

const ejemplos = {
  tsx: { filename: 'PanelEstado.tsx', code: 'export const hola = () => <p>FireSeed UI</p>;' },
  bash: { filename: 'Terminal', code: 'npm install fireseed-ui framer-motion lucide-react' },
  json: { filename: 'client-config.json', code: '{ "brand": "FireSeed", "accent": "#FBBF24" }' }
} as const;

export function VisorInteractivo() {
  const [lang, setLang] = useState<'tsx' | 'bash' | 'json'>('tsx');
  const [allowDownload, setAllowDownload] = useState(true);

  return (
    <div className="space-y-3 w-full">
      <div className="flex items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(['tsx', 'bash', 'json'] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setLang(item)}
              className="px-3 py-1 rounded-lg bg-[#241142] text-xs font-mono text-[#FFF6DF]"
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setAllowDownload((v) => !v)}
          className="px-3 py-1 rounded-lg bg-[#1A0B2E] text-xs font-mono text-[#FBBF24]"
        >
          Descarga: {allowDownload ? 'ON' : 'OFF'}
        </button>
      </div>

      <CodeBlock
        code={ejemplos[lang].code}
        language={lang}
        filename={ejemplos[lang].filename}
        allowDownload={allowDownload}
        downloadFilename={ejemplos[lang].filename}
      />
    </div>
  );
}`;

const codigoTailwind = `import { CodeBlock } from 'fireseed-ui';

export function CodeBlockConTailwind() {
  return (
    <CodeBlock
      code="npm install fireseed-ui"
      language="bash"
      className="max-w-lg w-full border-[#FBBF24]/40 shadow-[0_0_30px_rgba(251,191,36,0.12)]"
    />
  );
}`;

const codigoTipos = `import type { CodeBlockProps } from 'fireseed-ui';

// Lenguajes soportados extraídos directamente de CodeBlockProps:
export type LenguajeSoportado = NonNullable<CodeBlockProps['language']>;`;

export function CodeBlockDocs() {
  const [selectedLang, setSelectedLang] = useState<keyof typeof SNIPPETS_POR_LENGUAJE>('tsx');
  const [allowDownload, setAllowDownload] = useState(true);

  const activeSample = SNIPPETS_POR_LENGUAJE[selectedLang];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA COMPACTA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <FileCode2 className="w-3.5 h-3.5" />
            ORGANISMO • VISOR DE CÓDIGO IDE
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          CodeBlock
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Visor de código con resaltado de sintaxis listo para usar vía <strong>PrismJS</strong> (<code className="text-[#9EA2E2]">tsx</code>, <code className="text-[#9EA2E2]">typescript</code>, <code className="text-[#9EA2E2]">javascript</code>, <code className="text-[#9EA2E2]">css</code>, <code className="text-[#9EA2E2]">bash</code>, <code className="text-[#9EA2E2]">json</code>), cabecera tipo IDE, copiado en un clic con confirmación háptica y descarga directa de archivos.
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
        title="Probalo ahora — Visor TSX por Defecto"
        description="Probá el botón Copiar de la cabecera superior: copia el texto sin espacios extra y muestra confirmación durante 2 segundos."
        code={codigoQuickStart}
        filename="EjemploVisor.tsx"
        previewClassName="p-6 sm:p-8 bg-[#0B0217]"
      >
        <div className="w-full max-w-2xl">
          <CodeBlock code={codigoHeroSnippet} language="tsx" filename="PanelEstado.tsx" />
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN & QUICK START */}
      <section id="cb-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">CodeBlock</code> incluye <code className="text-[#9EA2E2]">prismjs</code> como dependencia directa de <code className="text-[#FBBF24]">fireseed-ui</code>; no necesitás configurar plugins ni hojas externas de resaltado.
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
            Paso 2 — Importá estilos y renderizá tu snippet
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="EjemploVisor.tsx" />
        </div>
      </section>

      {/* 4. LENGUAJES + RECETA CONTROLADA */}
      <section id="cb-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Gramáticas Soportadas y Descarga Controlada
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Cuando <code className="text-[#FBBF24]">language=&quot;bash&quot;</code>, la cabecera cambia automáticamente el icono a <code className="text-[#9EA2E2]">Terminal</code>. Activá <code className="text-[#FBBF24]">allowDownload</code> para ofrecer descarga directa del snippet como archivo UTF-8.
          </p>
        </div>

        <ComponentPlayground
          title="Selector de Lenguaje y Descarga en Vivo"
          description="Alterná la gramática y el botón allowDownload para ver la respuesta real del componente."
          code={codigoSelectorLenguaje}
          filename="VisorInteractivo.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1 bg-[#120524] p-1 rounded-xl border border-[#9EA2E2]/20">
                {(['tsx', 'typescript', 'css', 'bash', 'json'] as const).map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setSelectedLang(lang)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                      selectedLang === lang
                        ? 'bg-[#FBBF24] text-[#120524]'
                        : 'text-[#9EA2E2] hover:text-[#FFF6DF]'
                    }`}
                  >
                    {lang.toUpperCase()}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setAllowDownload((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border transition-colors cursor-pointer ${
                  allowDownload
                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/35'
                    : 'bg-[#1A0B2E] text-[#9EA2E2]/70 border-[#9EA2E2]/20'
                }`}
              >
                <Download className="w-3.5 h-3.5" />
                allowDownload: {allowDownload ? 'true' : 'false'}
              </button>
            </div>

            <CodeBlock
              code={activeSample.code}
              language={selectedLang}
              filename={activeSample.filename}
              allowDownload={allowDownload}
              downloadFilename={activeSample.filename}
            />
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="cb-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Usá <code className="text-[#9EA2E2]">className</code> para ajustar ancho máximo, bordes, sombras o radios (por ejemplo <code className="text-[#FBBF24]">border-0 rounded-t-none</code> al embeberlo dentro de otro contenedor, como hace <code className="text-[#9EA2E2]">ComponentPlayground</code>).
          </p>
        </div>

        <ComponentPlayground
          title="Acento Personalizado con className"
          description="El resaltado y los botones internos mantienen contraste mientras personalizás el marco exterior."
          code={codigoTailwind}
          filename="CodeBlockConTailwind.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <CodeBlock
            code="npm install fireseed-ui"
            language="bash"
            className="max-w-lg w-full border-[#FBBF24]/40 shadow-[0_0_30px_rgba(251,191,36,0.12)]"
          />
        </ComponentPlayground>
      </section>

      {/* 6. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="cb-uso" className="space-y-4 scroll-mt-24">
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
              <li>Documentación técnica, guías de instalación, payloads JSON de webhooks y comandos CLI copiables.</li>
              <li>Plantillas descargables (<code className="text-emerald-300">.css</code>, <code className="text-emerald-300">.json</code>, <code className="text-emerald-300">.tsx</code>) habilitando <code className="text-emerald-300">allowDownload</code>.</li>
              <li>Snippets multilínea que requieran scroll horizontal limpio en pantallas móviles.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Referencias cortas de una palabra o prop dentro de un párrafo (para eso usá <code className="text-rose-300">InlineCode</code>).</li>
              <li>Editores de código interactivos donde el usuario deba escribir o ejecutar código en vivo.</li>
              <li>Logs masivos de decenas de miles de líneas sin paginación o virtualización.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="cb-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Aspecto / Tecla</th>
                <th className="p-3">Comportamiento en CodeBlock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Semántica &lt;pre&gt;&lt;code&gt;</td>
                <td className="p-3">Renderiza marcado estándar <code className="text-[#9EA2E2]">&lt;pre&gt;&lt;code className=&quot;language-*&quot;&gt;</code> con <code className="text-[#9EA2E2]">overflow-x-auto</code> para desplazamiento horizontal accesible.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Tab / Enter en acciones</td>
                <td className="p-3">Los botones de Copiar y Descargar son <code className="text-[#9EA2E2]">&lt;button&gt;</code> nativos con atributo <code className="text-[#9EA2E2]">title</code> descriptivo y feedback visual inmediato.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Rendimiento (useMemo)</td>
                <td className="p-3">El tokenizado de PrismJS está memoizado por <code className="text-[#9EA2E2]">[code, language]</code> e incluye fallback seguro si una gramática falla.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">No ejecuta animaciones continuas ni resortes; solo transiciones CSS sutiles en botones, manteniendo estabilidad total para usuarios sensibles al movimiento.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="cb-api" className="space-y-6 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — CodeBlock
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
                  <td className="p-3 font-mono text-[#FBBF24]">code</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Código fuente a resaltar (se recorta con <code className="text-[#9EA2E2]">.trim()</code> al renderizar, copiar y descargar).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">language</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;tsx&apos; | &apos;typescript&apos; | &apos;javascript&apos; | &apos;css&apos; | &apos;bash&apos; | &apos;json&apos;</td>
                  <td className="p-3 font-mono">&apos;tsx&apos;</td>
                  <td className="p-3">Gramática de PrismJS aplicada al resaltado. <code className="text-[#9EA2E2]">&apos;bash&apos;</code> muestra icono de terminal en la barra superior.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">filename</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;Terminal&apos; | language.toUpperCase()</td>
                  <td className="p-3">Nombre o ruta del archivo mostrado en la cabecera estilo IDE.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">allowDownload</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Muestra el botón de descarga directa en la barra superior generando un <code className="text-[#9EA2E2]">Blob</code> UTF-8.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">downloadFilename</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">filename | &apos;fireseed-&#123;lang&#125;.&#123;lang&#125;&apos;</td>
                  <td className="p-3">Nombre sugerido del archivo descargado en el dispositivo del usuario.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">showLineNumbers</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Agrega la clase <code className="text-[#9EA2E2]">line-numbers</code> al elemento <code className="text-[#9EA2E2]">&lt;pre&gt;</code> para estilos numerados.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases utilitarias adicionales de Tailwind fusionadas sobre el contenedor raíz.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="CodeBlockTypes.ts" />
        </div>
      </section>
    </div>
  );
}
