/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption
} from '../components/Table';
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
  Table2,
  XCircle
} from 'lucide-react';

const QUICK_NAV = [
  { id: 'tbl-quickstart', label: 'Quick Start' },
  { id: 'tbl-anatomia', label: 'Anatomía' },
  { id: 'tbl-variantes', label: 'Secciones y Temas' },
  { id: 'tbl-tailwind', label: 'Tailwind CSS' },
  { id: 'tbl-recetas', label: 'Integración' },
  { id: 'tbl-a11y', label: 'Uso y A11y' },
  { id: 'tbl-api', label: 'API y Tipos' }
] as const;

const OPERACIONES = [
  { id: 'OP-101', alumna: 'Camila Rossi', plan: 'Pack 8 Reformer', estado: 'Pagado', monto: 78000 },
  { id: 'OP-102', alumna: 'Valentina Gómez', plan: 'Membresía Full', estado: 'Pendiente', monto: 92500 },
  { id: 'OP-103', alumna: 'Lucía Fernández', plan: 'Clase Suelta', estado: 'Pagado', monto: 18000 }
] as const;

const codigoInstalacion = `# Incluye peerDependencies del ecosistema FireSeed UI:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya las tiene instaladas:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. Importá los estilos globales una sola vez (main.tsx / App.tsx):
import 'fireseed-ui/style.css';

// 2. Componé la tabla con sus 8 piezas semánticas HTML:
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
  Badge
} from 'fireseed-ui';

export function TablaOperaciones() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Operación</TableHead>
          <TableHead>Alumna</TableHead>
          <TableHead>Estado</TableHead>
          <TableHead className="text-right">Importe</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-mono text-[#9EA2E2]">OP-101</TableCell>
          <TableCell className="font-medium text-[#FFF6DF]">Camila Rossi</TableCell>
          <TableCell><Badge variant="success" size="sm" dot>Pagado</Badge></TableCell>
          <TableCell className="text-right font-mono font-bold text-[#FBBF24]">$ 78.000</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`;

const codigoAnatomia = `import {
  Table,        // Wrapper overflow-x-auto + <table>
  TableCaption, // <caption> descriptivo al pie (caption-bottom)
  TableHeader,  // <thead> con tipografía mono y acento dorado
  TableBody,    // <tbody> con divisores divide-y
  TableFooter,  // <tfoot> ideal para totales o resúmenes
  TableRow,     // <tr> con hover y soporte data-[state=selected]
  TableHead,    // <th> alineado con h-11 px-4
  TableCell     // <td> con p-4 align-middle
} from 'fireseed-ui';

<Table containerClassName="max-h-96">
  <TableCaption>Movimientos recientes del mes.</TableCaption>
  <TableHeader>
    <TableRow>
      <TableHead>Concepto</TableHead>
      <TableHead className="text-right">Total</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow data-state="selected">
      <TableCell>Pack 8 Clases</TableCell>
      <TableCell className="text-right">$ 78.000</TableCell>
    </TableRow>
  </TableBody>
  <TableFooter>
    <TableRow>
      <TableCell>Subtotal</TableCell>
      <TableCell className="text-right">$ 78.000</TableCell>
    </TableRow>
  </TableFooter>
</Table>`;

const codigoTemas = `import {
  Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, TableCaption
} from 'fireseed-ui';

export function TablaConTotales() {
  return (
    <Table>
      <TableCaption>Resumen de cobranzas de la semana.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Alumna</TableHead>
          <TableHead className="text-right">Monto</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Camila Rossi</TableCell>
          <TableCell className="text-right font-mono">$ 78.000</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell className="text-right font-mono text-[#FBBF24]">$ 78.000</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}`;

const codigoTailwind = `import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from 'fireseed-ui';

export function TablaCompacta() {
  return (
    <Table
      containerClassName="rounded-xl border-[#FBBF24]/25 bg-[#120524]"
      className="[&_td]:py-2.5 [&_th]:h-9"
    >
      <TableHeader className="bg-[#241142]">
        <TableRow>
          <TableHead>Código</TableHead>
          <TableHead>Plan</TableHead>
          <TableHead className="text-right">Cupo</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-mono text-[#FBBF24]">REF-08</TableCell>
          <TableCell>Reformer Mañana</TableCell>
          <TableCell className="text-right font-mono">8 / 8</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`;

const codigoReceta = `import { useState } from 'react';
import {
  Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell, Badge
} from 'fireseed-ui';

const FILAS = [
  { id: 'OP-101', alumna: 'Camila Rossi', plan: 'Pack 8 Reformer', estado: 'Pagado', monto: 78000 },
  { id: 'OP-102', alumna: 'Valentina Gómez', plan: 'Membresía Full', estado: 'Pendiente', monto: 92500 },
  { id: 'OP-103', alumna: 'Lucía Fernández', plan: 'Clase Suelta', estado: 'Pagado', monto: 18000 }
];

export function TablaSeleccionable() {
  const [selectedId, setSelectedId] = useState<string>('OP-101');
  const total = FILAS.reduce((acc, f) => acc + f.monto, 0);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>ID</TableHead>
          <TableHead>Alumna</TableHead>
          <TableHead>Estado</TableHead>
          <TableHead className="text-right">Importe</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {FILAS.map((f) => (
          <TableRow
            key={f.id}
            data-state={selectedId === f.id ? 'selected' : undefined}
            onClick={() => setSelectedId(f.id)}
            className="cursor-pointer"
          >
            <TableCell className="font-mono">{f.id}</TableCell>
            <TableCell className="font-medium text-[#FFF6DF]">{f.alumna}</TableCell>
            <TableCell>
              <Badge size="sm" dot variant={f.estado === 'Pagado' ? 'success' : 'warning'}>
                {f.estado}
              </Badge>
            </TableCell>
            <TableCell className="text-right font-mono">$ {f.monto.toLocaleString('es-AR')}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={3}>Total ({FILAS.length} operaciones)</TableCell>
          <TableCell className="text-right font-mono text-[#FBBF24]">
            $ {total.toLocaleString('es-AR')}
          </TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}`;

const codigoTipos = `import type { TableProps } from 'fireseed-ui';

// TableProps extiende React.HTMLAttributes<HTMLTableElement> + containerClassName?: string.
// TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell y TableCaption
// aceptan directamente las interfaces nativas de React (HTMLAttributes / ThHTMLAttributes / TdHTMLAttributes).
type TablaWrapperProps = Pick<TableProps, 'containerClassName' | 'className'>;`;

export function TableDocs() {
  const [selectedId, setSelectedId] = useState<string>('OP-101');
  const totalMonto = OPERACIONES.reduce((acc, op) => acc + op.monto, 0);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA EN ESTA PÁGINA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <Table2 className="w-3.5 h-3.5" />
            ORGANISMO • TABLA DE DATOS
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Table
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Sistema componible de 8 primitivas HTML semánticas (<code className="text-[#FBBF24]">Table</code>, <code className="text-[#FBBF24]">TableHeader</code>, <code className="text-[#FBBF24]">TableBody</code>, <code className="text-[#FBBF24]">TableFooter</code>, <code className="text-[#FBBF24]">TableRow</code>, <code className="text-[#FBBF24]">TableHead</code>, <code className="text-[#FBBF24]">TableCell</code>, <code className="text-[#FBBF24]">TableCaption</code>) con scroll horizontal integrado y soporte nativo de filas seleccionadas vía <code className="text-[#FBBF24]">data-state=&quot;selected&quot;</code>.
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
        title="Vista Previa Principal — Tabla de Operaciones"
        description="Scroll horizontal automático en pantallas chicas y cabecera tipográfica dorada."
        code={codigoQuickStart}
        filename="TablaOperaciones.tsx"
        previewClassName="p-6 sm:p-8 bg-[#0B0217]"
      >
        <div className="w-full">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Operación</TableHead>
                <TableHead>Alumna</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="text-right">Importe</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {OPERACIONES.map((op) => (
                <TableRow key={op.id}>
                  <TableCell className="font-mono text-[#9EA2E2]">{op.id}</TableCell>
                  <TableCell className="font-medium text-[#FFF6DF]">{op.alumna}</TableCell>
                  <TableCell>
                    <Badge variant={op.estado === 'Pagado' ? 'success' : 'warning'} size="sm" dot>
                      {op.estado}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-mono font-bold text-[#FBBF24]">
                    $ {op.monto.toLocaleString('es-AR')}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="tbl-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Importá únicamente las piezas de tabla que tu vista necesite y componelas igual que una tabla HTML estándar.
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
            Paso 2 — Importá los estilos globales y componé la tabla
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="TablaOperaciones.tsx" />
        </div>
      </section>

      {/* 4. ANATOMÍA */}
      <section id="tbl-anatomia" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía: Las 8 Primitivas Componibles
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            <code className="text-[#FBBF24]">Table</code> envuelve un <code className="text-[#9EA2E2]">&lt;div className=&quot;w-full overflow-x-auto ...&quot;&gt;</code> alrededor de <code className="text-[#9EA2E2]">&lt;table&gt;</code>; usá <code className="text-[#FBBF24]">containerClassName</code> para el borde/altura del contenedor y <code className="text-[#FBBF24]">className</code> para el elemento <code className="text-[#9EA2E2]">&lt;table&gt;</code>.
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="AnatomiaTable.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">data-state=&quot;selected&quot;</code>
            <p className="text-[#FFF6DF]/75"><code className="text-[#9EA2E2]">TableRow</code> detecta <code className="text-[#9EA2E2]">data-[state=selected]:bg-accent/10</code> para resaltar filas seleccionadas sin lógica extra de clases.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">Ajuste automático para Checkbox</code>
            <p className="text-[#FFF6DF]/75"><code className="text-[#9EA2E2]">TableHead</code> y <code className="text-[#9EA2E2]">TableCell</code> incluyen <code className="text-[#9EA2E2]">[&amp;:has([role=checkbox])]:pr-0</code> para columnas de selección.</p>
          </div>
        </div>
      </section>

      {/* 5. SECCIONES Y MODO OSCURO / CLARO */}
      <section id="tbl-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Footer, Caption y Comparativa de Superficies
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Incluí <code className="text-[#FBBF24]">TableFooter</code> para totales y <code className="text-[#FBBF24]">TableCaption</code> para notas al pie, o adaptá la tabla a un tema claro con <code className="text-[#9EA2E2]">containerClassName</code> y <code className="text-[#9EA2E2]">className</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Modo Oscuro Nativo vs Modo Claro Personalizado"
          code={codigoTemas}
          filename="TablaConTotales.tsx"
          previewClassName="p-5 sm:p-7 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className="rounded-2xl bg-[#120524] p-4 border border-[#FBBF24]/25 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#FBBF24]">
                <Moon className="w-3.5 h-3.5" /> Modo Oscuro
              </span>
              <Table>
                <TableCaption className="pb-3">Cobranzas confirmadas.</TableCaption>
                <TableHeader>
                  <TableRow>
                    <TableHead>Alumna</TableHead>
                    <TableHead className="text-right">Monto</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>Camila Rossi</TableCell>
                    <TableCell className="text-right font-mono">$ 78.000</TableCell>
                  </TableRow>
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell>Total</TableCell>
                    <TableCell className="text-right font-mono text-[#FBBF24]">$ 78.000</TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] text-slate-900 p-4 border border-slate-200 space-y-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-slate-800">
                <Sun className="w-3.5 h-3.5" /> Modo Claro (vía className)
              </span>
              <Table
                containerClassName="bg-white border-slate-200 shadow-sm"
                className="text-slate-800"
              >
                <TableCaption className="pb-3 text-slate-500">Cobranzas confirmadas.</TableCaption>
                <TableHeader className="bg-slate-50 border-slate-200">
                  <TableRow>
                    <TableHead className="text-slate-700">Alumna</TableHead>
                    <TableHead className="text-right text-slate-700">Monto</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="divide-slate-200">
                  <TableRow className="hover:bg-slate-50">
                    <TableCell className="text-slate-800">Camila Rossi</TableCell>
                    <TableCell className="text-right font-mono text-slate-900">$ 78.000</TableCell>
                  </TableRow>
                </TableBody>
                <TableFooter className="bg-slate-50 border-slate-200 text-slate-900">
                  <TableRow>
                    <TableCell className="text-slate-900 font-semibold">Total</TableCell>
                    <TableCell className="text-right font-mono text-amber-700 font-bold">$ 78.000</TableCell>
                  </TableRow>
                </TableFooter>
              </Table>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. ESTILIZADO CON TAILWIND CSS */}
      <section id="tbl-tailwind" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Estilizado con Tailwind CSS (<code className="text-[#FBBF24]">containerClassName</code> y <code className="text-[#FBBF24]">className</code>)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Ajustá densidad de celdas, cabeceras fijas o bordes del marco contenedor usando utilidades Tailwind sin tocar el componente fuente.
          </p>
        </div>

        <ComponentPlayground
          title="Densidad Compacta con Clases Tailwind"
          code={codigoTailwind}
          filename="TablaCompacta.tsx"
          previewClassName="p-6 bg-[#0B0217]"
        >
          <div className="w-full max-w-lg">
            <Table
              containerClassName="rounded-xl border-[#FBBF24]/25 bg-[#120524]"
              className="[&_td]:py-2.5 [&_th]:h-9"
            >
              <TableHeader className="bg-[#241142]">
                <TableRow>
                  <TableHead>Código</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead className="text-right">Cupo</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell className="font-mono text-[#FBBF24]">REF-08</TableCell>
                  <TableCell>Reformer Mañana</TableCell>
                  <TableCell className="text-right font-mono">8 / 8</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-mono text-[#FBBF24]">REF-18</TableCell>
                  <TableCell>Reformer Tarde</TableCell>
                  <TableCell className="text-right font-mono">6 / 8</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </ComponentPlayground>
      </section>

      {/* 7. INTEGRACIÓN REAL */}
      <section id="tbl-recetas" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Integración Real: Filas Seleccionables + Fila de Totales
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Hacé clic en cualquier fila para marcarla con <code className="text-[#FBBF24]">data-state=&quot;selected&quot;</code> y mostrar su detalle.
          </p>
        </div>

        <ComponentPlayground
          title="Tabla Interactiva con Selección de Fila"
          description="Tocá cualquier operación para resaltar la fila activa."
          code={codigoReceta}
          filename="TablaSeleccionable.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full space-y-3">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Alumna</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Importe</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {OPERACIONES.map((f) => (
                  <TableRow
                    key={f.id}
                    data-state={selectedId === f.id ? 'selected' : undefined}
                    onClick={() => setSelectedId(f.id)}
                    className="cursor-pointer"
                  >
                    <TableCell className="font-mono text-[#9EA2E2]">{f.id}</TableCell>
                    <TableCell className="font-medium text-[#FFF6DF]">{f.alumna}</TableCell>
                    <TableCell>{f.plan}</TableCell>
                    <TableCell>
                      <Badge size="sm" dot variant={f.estado === 'Pagado' ? 'success' : 'warning'}>
                        {f.estado}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      $ {f.monto.toLocaleString('es-AR')}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFooter>
                <TableRow>
                  <TableCell colSpan={4}>Total ({OPERACIONES.length} operaciones)</TableCell>
                  <TableCell className="text-right font-mono text-[#FBBF24]">
                    $ {totalMonto.toLocaleString('es-AR')}
                  </TableCell>
                </TableRow>
              </TableFooter>
            </Table>
            <p className="text-xs font-mono text-[#9EA2E2]/80">
              Fila seleccionada: <strong className="text-[#FBBF24]">{selectedId}</strong>
            </p>
          </div>
        </ComponentPlayground>
      </section>

      {/* 8. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="tbl-a11y" className="space-y-6 scroll-mt-24">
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
                <li>Datos tabulares comparables por columnas: transacciones, alumnas, horarios, inventario o auditorías.</li>
                <li>Combinar con <code className="text-emerald-300">Pagination</code> o <code className="text-emerald-300">@tanstack/react-table</code> manteniendo 100% control del marcado.</li>
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
              <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
                <XCircle className="w-4 h-4" /> No usar para
              </h3>
              <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
                <li>Maquetación de páginas o grillas de tarjetas (usá CSS Grid + <code className="text-rose-300">Card</code>).</li>
                <li>Listados extensos sin paginar ni virtualizar (combiná siempre con <code className="text-rose-300">Pagination</code>).</li>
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
                  <td className="p-3 font-mono text-[#FBBF24]">Semántica nativa</td>
                  <td className="p-3">Usa elementos nativos <code className="text-[#9EA2E2]">&lt;table&gt;</code>, <code className="text-[#9EA2E2]">&lt;thead&gt;</code>, <code className="text-[#9EA2E2]">&lt;tbody&gt;</code>, <code className="text-[#9EA2E2]">&lt;tfoot&gt;</code>, <code className="text-[#9EA2E2]">&lt;th&gt;</code>, <code className="text-[#9EA2E2]">&lt;td&gt;</code> y <code className="text-[#9EA2E2]">&lt;caption&gt;</code> legibles por cualquier lector de pantalla.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Teclado / Controles</td>
                  <td className="p-3">Mantené foco nativo sobre botones, checkboxes o enlaces dentro de <code className="text-[#9EA2E2]">TableCell</code>; agregá <code className="text-[#9EA2E2]">scope=&quot;col&quot;</code> en <code className="text-[#9EA2E2]">TableHead</code> para tablas complejas.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                  <td className="p-3">Sin animaciones de movimiento ni resortes; solo transiciones CSS suaves de color en <code className="text-[#9EA2E2]">TableRow</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. REFERENCIA COMPLETA DE API Y TIPOS */}
      <section id="tbl-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Table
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
                  <td className="p-3 font-mono text-[#FBBF24]">containerClassName</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind para el <code className="text-[#9EA2E2]">&lt;div&gt;</code> externo con scroll horizontal, borde y fondo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind aplicadas directamente al elemento <code className="text-[#9EA2E2]">&lt;table&gt;</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">...props</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLAttributes&lt;HTMLTableElement&gt;</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Reenvía atributos HTML nativos de tabla (<code className="text-[#9EA2E2]">aria-label</code>, <code className="text-[#9EA2E2]">id</code>, etc.).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Sub-componentes
          </h3>
          <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
                <tr>
                  <th className="p-3">Componente</th>
                  <th className="p-3">Tipo de Props</th>
                  <th className="p-3">Por Defecto</th>
                  <th className="p-3">Descripción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">TableHeader</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLAttributes&lt;HTMLTableSectionElement&gt;</td>
                  <td className="p-3 font-mono">&lt;thead&gt; bg-card mono</td>
                  <td className="p-3">Agrupa filas de cabecera en mayúsculas y color de acento.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">TableBody</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLAttributes&lt;HTMLTableSectionElement&gt;</td>
                  <td className="p-3 font-mono">&lt;tbody&gt; divide-y</td>
                  <td className="p-3">Cuerpo principal con divisores horizontales entre filas.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">TableFooter</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLAttributes&lt;HTMLTableSectionElement&gt;</td>
                  <td className="p-3 font-mono">&lt;tfoot&gt; border-t bg-card</td>
                  <td className="p-3">Pie destacado para totales y resúmenes de columna.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">TableRow</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLAttributes&lt;HTMLTableRowElement&gt;</td>
                  <td className="p-3 font-mono">&lt;tr&gt; hover + selected</td>
                  <td className="p-3">Fila con hover sutil y resaltado automático ante <code className="text-[#9EA2E2]">data-state=&quot;selected&quot;</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">TableHead</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">ThHTMLAttributes&lt;HTMLTableCellElement&gt;</td>
                  <td className="p-3 font-mono">&lt;th&gt; h-11 px-4</td>
                  <td className="p-3">Celda de encabezado de columna alineada verticalmente.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">TableCell</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">TdHTMLAttributes&lt;HTMLTableCellElement&gt;</td>
                  <td className="p-3 font-mono">&lt;td&gt; p-4 text-xs</td>
                  <td className="p-3">Celda de datos compatible con <code className="text-[#9EA2E2]">colSpan</code> y <code className="text-[#9EA2E2]">rowSpan</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">TableCaption</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLAttributes&lt;HTMLTableCaptionElement&gt;</td>
                  <td className="p-3 font-mono">&lt;caption&gt; mt-4 mono</td>
                  <td className="p-3">Leyenda accesible renderizada al pie (<code className="text-[#9EA2E2]">caption-bottom</code>).</td>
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
