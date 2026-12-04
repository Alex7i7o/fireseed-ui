/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Pagination } from '../components/Pagination';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  ArrowLeftRight,
  CheckCircle2,
  Keyboard,
  Moon,
  Palette,
  Rocket,
  ShieldAlert,
  Sun,
  Wind,
  XCircle
} from 'lucide-react';

const codigoInstalacion = `# Incluye peerDependencies requeridas por el paquete (ChevronLeft/Right y MoreHorizontal):
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Conectá Pagination a tu estado de página actual:
import { useState } from 'react';
import { Pagination } from 'fireseed-ui';

export function ListadoAlumnos() {
  const [page, setPage] = useState(1);

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="text-xs font-mono text-[#9EA2E2]">
        Mostrando página {page} de 10
      </p>
      <Pagination
        currentPage={page}
        totalPages={10}
        onPageChange={setPage}
      />
    </div>
  );
}`;

const codigoVariantes = `import { useState } from 'react';
import { Pagination } from 'fireseed-ui';

export function EscenariosPagination() {
  const [corta, setCorta] = useState(2);
  const [larga, setLarga] = useState(7);
  const [amplia, setAmplia] = useState(10);

  return (
    <div className="flex flex-col items-center gap-6">
      {/* 1. Colección corta sin elipsis */}
      <Pagination currentPage={corta} totalPages={5} onPageChange={setCorta} />

      {/* 2. Colección extensa con siblingCount={1} (default) y doble elipsis */}
      <Pagination currentPage={larga} totalPages={20} onPageChange={setLarga} />

      {/* 3. Más páginas vecinas visibles con siblingCount={2} */}
      <Pagination
        currentPage={amplia}
        totalPages={20}
        siblingCount={2}
        onPageChange={setAmplia}
      />
    </div>
  );
}`;

const codigoTailwind = `import { useState } from 'react';
import { Pagination } from 'fireseed-ui';

export function PieDeTablaPaginado() {
  const [page, setPage] = useState(3);

  return (
    <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20">
      <span className="text-xs font-mono text-[#9EA2E2]">
        Registros {(page - 1) * 10 + 1}–{page * 10} de 120
      </span>
      <Pagination
        currentPage={page}
        totalPages={12}
        onPageChange={setPage}
        className="justify-end"
      />
    </div>
  );
}`;

const codigoTipos = `import type { PaginationProps } from 'fireseed-ui';`;

const QUICK_NAV_ITEMS = [
  { id: 'pg-quickstart', label: 'Quick Start' },
  { id: 'pg-variantes', label: 'Escenarios y Temas' },
  { id: 'pg-tailwind', label: 'Tailwind CSS' },
  { id: 'pg-a11y', label: 'Uso y Accesibilidad' },
  { id: 'pg-api', label: 'API y Tipos' }
] as const;

export function PaginationDocs() {
  const [heroPage, setHeroPage] = useState(1);
  const [shortPage, setShortPage] = useState(2);
  const [longPage, setLongPage] = useState(7);
  const [widePage, setWidePage] = useState(10);
  const [tablePage, setTablePage] = useState(3);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA "EN ESTA PÁGINA" */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <ArrowLeftRight className="w-3.5 h-3.5" />
            MOLÉCULA • NAVEGACIÓN NUMÉRICA
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Pagination
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Control de paginación numérica para tablas y listados extensos con algoritmo reactivo de elipsis (<code className="text-[#9EA2E2]">...</code>), configuración de vecinos visibles (<code className="text-[#FBBF24]">siblingCount</code>), ocultamiento automático cuando <code className="text-[#9EA2E2]">totalPages &lt;= 1</code> y feedback háptico táctil.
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
        title="Vista Previa Principal — Paginación Controlada"
        description="Navegá con los números o las flechas laterales para observar el recálculo dinámico de elipsis."
        code={codigoQuickStart}
        filename="ListadoAlumnos.tsx"
        previewClassName="flex-col gap-4 p-8 sm:p-12 bg-[#0B0217]"
      >
        <span className="text-xs font-mono text-[#9EA2E2]">
          Mostrando página <strong className="text-[#FBBF24]">{heroPage}</strong> de 10
        </span>
        <Pagination currentPage={heroPage} totalPages={10} onPageChange={setHeroPage} />
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="pg-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">Pagination</code> es 100% controlado: le pasás <code className="text-[#9EA2E2]">currentPage</code>, <code className="text-[#9EA2E2]">totalPages</code> y <code className="text-[#9EA2E2]">onPageChange</code>. Si solo existe 1 página (<code className="text-[#9EA2E2]">totalPages &lt;= 1</code>), retorna <code className="text-[#9EA2E2]">null</code> sin ensuciar la interfaz.
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 1 — Instalá el paquete y sus peer dependencies
          </p>
          <CodeBlock code={codigoInstalacion} language="bash" filename="Terminal" />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 2 — Importá los estilos globales y conectá el estado de página
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="ListadoAlumnos.tsx" />
        </div>
      </section>

      {/* 4. ESCENARIOS, SIBLINGCOUNT Y MODO CLARO/OSCURO */}
      <section id="pg-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Truncamiento Inteligente, siblingCount y Modo Claro/Oscuro
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Ajustá cuántos botones vecinos se muestran alrededor de la página activa mediante <code className="text-[#FBBF24]">siblingCount</code> y comprobá su adaptación cromática por tokens CSS.
          </p>
        </div>

        <ComponentPlayground
          title="Colecciones Cortas, Extensas y Superficies"
          description="Probá interactuar con los tres escenarios en vivo."
          code={codigoVariantes}
          filename="EscenariosPagination.tsx"
          previewClassName="flex-col items-stretch gap-5 p-5 sm:p-7 bg-[#0B0217]"
        >
          <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#FBBF24]">
              <Moon className="w-3.5 h-3.5" /> Modo Oscuro
            </span>
            <div className="flex flex-col items-center gap-5">
              <div className="flex flex-col items-center gap-2">
                <span className="text-[11px] font-mono text-[#9EA2E2]/80">
                  5 páginas (sin elipsis) — Activa: {shortPage}
                </span>
                <Pagination currentPage={shortPage} totalPages={5} onPageChange={setShortPage} />
              </div>

              <div className="flex flex-col items-center gap-2 pt-4 border-t border-[#9EA2E2]/15 w-full">
                <span className="text-[11px] font-mono text-[#9EA2E2]/80">
                  20 páginas · siblingCount=1 (default) — Activa: {longPage}
                </span>
                <Pagination currentPage={longPage} totalPages={20} onPageChange={setLongPage} />
              </div>

              <div className="flex flex-col items-center gap-2 pt-4 border-t border-[#9EA2E2]/15 w-full">
                <span className="text-[11px] font-mono text-[#9EA2E2]/80">
                  20 páginas · siblingCount=2 — Activa: {widePage}
                </span>
                <Pagination
                  currentPage={widePage}
                  totalPages={20}
                  siblingCount={2}
                  onPageChange={setWidePage}
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#FFFFFF] p-5 border border-slate-200 space-y-4 [--color-primary:#F8FAFC] [--color-card:#E2E8F0] [--color-foreground:#0F172A] [--color-muted:#64748B] [--color-accent:#D97706]">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
              <Sun className="w-3.5 h-3.5" /> Modo Claro (tokens CSS)
            </span>
            <Pagination currentPage={longPage} totalPages={20} onPageChange={setLongPage} />
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="pg-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Usá <code className="text-[#9EA2E2]">className</code> sobre el contenedor <code className="text-[#FBBF24]">&lt;nav&gt;</code> para alinear la paginación a la derecha en pies de tabla (<code className="text-[#9EA2E2]">justify-end</code>) o ajustar el espaciado entre botones (<code className="text-[#9EA2E2]">gap-2</code>).
          </p>
        </div>

        <ComponentPlayground
          title="Integración en Pie de Tabla con className"
          description="Patrón real combinando contador de registros a la izquierda y Pagination alineada a la derecha."
          code={codigoTailwind}
          filename="PieDeTablaPaginado.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20">
            <span className="text-xs font-mono text-[#9EA2E2]">
              Registros {(tablePage - 1) * 10 + 1}–{tablePage * 10} de 120
            </span>
            <Pagination
              currentPage={tablePage}
              totalPages={12}
              onPageChange={setTablePage}
              className="justify-end"
            />
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="pg-a11y" className="space-y-6 scroll-mt-24">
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
              <li>Tablas administrativas, resultados de búsqueda y catálogos donde importa saltar a una página exacta.</li>
              <li>Consultas paginadas por API (<code className="text-emerald-300">?page=3&amp;limit=20</code>) con total conocido.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Asistentes o flujos paso a paso con validación secuencial (usá <code className="text-rose-300">Stepper</code>).</li>
              <li>Feeds sociales o timelines por cursor sin total de páginas (usá carga incremental / &quot;Cargar más&quot;).</li>
            </ul>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Keyboard className="w-5 h-5 text-[#FBBF24]" />
            Accesibilidad, Teclado y Movimiento Reducido
          </h3>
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
                  <td className="p-3 font-mono text-[#FBBF24]">Landmark WAI-ARIA</td>
                  <td className="p-3">Renderiza <code className="text-[#9EA2E2]">&lt;nav role=&quot;navigation&quot; aria-label=&quot;Paginación&quot;&gt;</code>, marca el botón activo con <code className="text-[#9EA2E2]">aria-current=&quot;page&quot;</code> y etiqueta las flechas como &quot;Página anterior&quot; / &quot;Página siguiente&quot;.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Tab</td>
                  <td className="p-3">Recorre botones habilitados; deshabilita con <code className="text-[#9EA2E2]">disabled</code> el botón Anterior en página 1 y Siguiente en <code className="text-[#9EA2E2]">totalPages</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Enter / Space</td>
                  <td className="p-3">Dispara <code className="text-[#9EA2E2]">onPageChange(page)</code> sobre el botón de página o flecha enfocado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                  <td className="p-3">No utiliza animaciones de desplazamiento ni resortes; únicamente transiciones suaves de color/borde.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 7. REFERENCIA COMPLETA DE API + TIPOS */}
      <section id="pg-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Pagination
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
                  <td className="p-3 font-mono text-[#FBBF24]">currentPage</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Número de página activa actualmente seleccionada (base 1).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">totalPages</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Cantidad total de páginas disponibles. <strong>Caso borde:</strong> si es <code className="text-[#9EA2E2]">&lt;= 1</code>, el componente retorna <code className="text-[#9EA2E2]">null</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onPageChange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(page: number) =&gt; void</td>
                  <td className="p-3 font-mono">Requerido</td>
                  <td className="p-3">Callback emitido al seleccionar una página válida distinta de <code className="text-[#9EA2E2]">currentPage</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">siblingCount</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">1</td>
                  <td className="p-3">Cantidad de páginas adyacentes visibles a izquierda y derecha de <code className="text-[#9EA2E2]">currentPage</code> antes de truncar con <code className="text-[#9EA2E2]">...</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Activa microvibración háptica ligera al cambiar de página en móviles compatibles.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales aplicadas al <code className="text-[#9EA2E2]">&lt;nav&gt;</code> raíz.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="PaginationTypes.ts" />
        </div>
      </section>
    </div>
  );
}
