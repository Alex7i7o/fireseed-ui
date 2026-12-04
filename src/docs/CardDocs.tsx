/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter
} from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  Keyboard,
  Layers,
  LayoutGrid,
  Moon,
  Palette,
  Rocket,
  ShieldAlert,
  Sparkles,
  Sun,
  XCircle
} from 'lucide-react';

const QUICK_NAV = [
  { id: 'crd-quickstart', label: 'Quick Start' },
  { id: 'crd-anatomia', label: 'Anatomía' },
  { id: 'crd-variantes', label: 'Variantes y Temas' },
  { id: 'crd-tailwind', label: 'Tailwind CSS' },
  { id: 'crd-recetas', label: 'Integración' },
  { id: 'crd-a11y', label: 'Uso y A11y' },
  { id: 'crd-api', label: 'API y Tipos' }
] as const;

const PLANES = [
  { id: 'basico', nombre: 'Plan Básico', precio: '$ 48.000/mes', clases: '4 clases de Reformer' },
  { id: 'pro', nombre: 'Plan Pro', precio: '$ 78.000/mes', clases: '8 clases de Reformer + evaluación' }
] as const;

const codigoInstalacion = `# Incluye peerDependencies requeridas por el efecto hoverEffect con Framer Motion:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya las tiene instaladas:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. Importá los estilos globales una sola vez (main.tsx / App.tsx):
import 'fireseed-ui/style.css';

// 2. Componé una tarjeta usando Card y sus sub-componentes semánticos:
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button
} from 'fireseed-ui';

export function TarjetaResumen() {
  return (
    <Card className="max-w-sm w-full">
      <CardHeader>
        <CardTitle>Membresía Reformer</CardTitle>
        <CardDescription>Acceso a 8 sesiones mensuales con reserva online.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-extrabold text-[#FBBF24]">$ 78.000</p>
      </CardContent>
      <CardFooter className="pt-4 justify-end">
        <Button size="sm">Activar Plan</Button>
      </CardFooter>
    </Card>
  );
}`;

const codigoAnatomia = `import {
  Card,            // Contenedor <motion.div> con variant y hoverEffect
  CardHeader,      // Cabecera con padding p-6 y space-y-1.5
  CardTitle,       // Título <h3> bold en alto contraste
  CardDescription, // Subtítulo <p> atenuado
  CardContent,     // Cuerpo principal (p-6 pt-0)
  CardFooter       // Pie con borde superior (border-t border-white/5 mt-4)
} from 'fireseed-ui';

<Card variant="default" hoverEffect>
  <CardHeader>
    <CardTitle>Título de sección</CardTitle>
    <CardDescription>Contexto breve de la tarjeta.</CardDescription>
  </CardHeader>
  <CardContent>Contenido principal</CardContent>
  <CardFooter className="pt-4">Acciones de cierre</CardFooter>
</Card>`;

const codigoVariantes = `import { Card, CardHeader, CardTitle, CardDescription } from 'fireseed-ui';

export function VariantesCard() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
      <Card variant="default" hoverEffect>
        <CardHeader>
          <CardTitle>default</CardTitle>
          <CardDescription>Vidrio sutil bg-white/5 + borde translúcido.</CardDescription>
        </CardHeader>
      </Card>
      <Card variant="glow" hoverEffect>
        <CardHeader>
          <CardTitle>glow</CardTitle>
          <CardDescription>Borde dorado accent/30 con halo lumínico glow-md.</CardDescription>
        </CardHeader>
      </Card>
      <Card variant="inset">
        <CardHeader>
          <CardTitle>inset</CardTitle>
          <CardDescription>Sombra interior hundida sobre bg-primary/90.</CardDescription>
        </CardHeader>
      </Card>
      <Card variant="elevated" hoverEffect>
        <CardHeader>
          <CardTitle>elevated</CardTitle>
          <CardDescription>Superficie elevada bg-white/10 con shadow-xl.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  );
}`;

const codigoTailwind = `import { Card, CardHeader, CardTitle, CardContent } from 'fireseed-ui';

export function CardTailwind() {
  return (
    <Card className="w-full max-w-md rounded-3xl bg-gradient-to-br from-[#1A0B2E] to-[#120524] border-[#FBBF24]/35">
      <CardHeader className="pb-3">
        <CardTitle className="text-[#FBBF24] text-lg">Estilizado con Tailwind</CardTitle>
      </CardHeader>
      <CardContent className="text-sm text-[#FFF6DF]/80">
        Cada sub-componente acepta className y fusiona clases mediante tailwind-merge.
      </CardContent>
    </Card>
  );
}`;

const codigoReceta = `import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, Badge } from 'fireseed-ui';

const PLANES = [
  { id: 'basico', nombre: 'Plan Básico', precio: '$ 48.000/mes', clases: '4 clases de Reformer' },
  { id: 'pro', nombre: 'Plan Pro', precio: '$ 78.000/mes', clases: '8 clases de Reformer + evaluación' }
] as const;

export function SelectorPlanesCard() {
  const [activo, setActivo] = useState<'basico' | 'pro'>('pro');

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
      {PLANES.map((plan) => {
        const seleccionado = activo === plan.id;
        return (
          <Card
            key={plan.id}
            variant={seleccionado ? 'glow' : 'default'}
            hoverEffect
            role="button"
            tabIndex={0}
            onClick={() => setActivo(plan.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActivo(plan.id);
              }
            }}
            className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
          >
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base">{plan.nombre}</CardTitle>
                {seleccionado && <Badge variant="glow" size="sm">Elegido</Badge>}
              </div>
              <CardDescription>{plan.clases}</CardDescription>
            </CardHeader>
            <CardContent>
              <strong className="text-xl text-[#FBBF24]">{plan.precio}</strong>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}`;

const codigoTipos = `import type { CardProps } from 'fireseed-ui';

// CardProps extiende HTMLMotionProps<'div'> con forwardRef<HTMLDivElement>.
// Los sub-componentes CardHeader, CardTitle, CardDescription, CardContent y CardFooter
// aceptan atributos HTML nativos (React.HTMLAttributes) y forwardRef.
type CardVariant = NonNullable<CardProps['variant']>;`;

export function CardDocs() {
  const [planActivo, setPlanActivo] = useState<'basico' | 'pro'>('pro');

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA EN ESTA PÁGINA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <LayoutGrid className="w-3.5 h-3.5" />
            ORGANISMO • CONTENEDOR MODULAR
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Card
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Contenedor componible de 6 piezas (<code className="text-[#FBBF24]">Card</code>, <code className="text-[#FBBF24]">CardHeader</code>, <code className="text-[#FBBF24]">CardTitle</code>, <code className="text-[#FBBF24]">CardDescription</code>, <code className="text-[#FBBF24]">CardContent</code>, <code className="text-[#FBBF24]">CardFooter</code>) con 5 variantes de profundidad y elevación opcional en hover.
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
        title="Vista Previa Principal — Variante por Defecto"
        description="Composición completa con cabecera, contenido y pie de acción."
        code={codigoQuickStart}
        filename="TarjetaResumen.tsx"
        previewClassName="p-8 sm:p-12 flex items-center justify-center bg-[#0B0217]"
      >
        <Card className="max-w-sm w-full">
          <CardHeader>
            <CardTitle>Membresía Reformer</CardTitle>
            <CardDescription>Acceso a 8 sesiones mensuales con reserva online.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-extrabold text-[#FBBF24]">$ 78.000</p>
          </CardContent>
          <CardFooter className="pt-4 justify-end">
            <Button size="sm">Activar Plan</Button>
          </CardFooter>
        </Card>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN Y QUICK START */}
      <section id="crd-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Importá <code className="text-[#FBBF24]">Card</code> y los sub-componentes que necesites para armar tu layout.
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
            Paso 2 — Importá los estilos globales y componé la tarjeta
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="TarjetaResumen.tsx" />
        </div>
      </section>

      {/* 4. ANATOMÍA */}
      <section id="crd-anatomia" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía: Cómo Encajan las 6 Piezas
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Todos los sub-componentes son opcionales y usan <code className="text-[#9EA2E2]">React.forwardRef</code>, así podés omitir cabecera o pie sin romper el espaciado.
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="AnatomiaCard.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;Card /&gt;</code>
            <p className="text-[#FFF6DF]/75">Envoltorio <code className="text-[#9EA2E2]">motion.div</code> con bordes <code className="text-[#9EA2E2]">rounded-2xl</code>, <code className="text-[#9EA2E2]">overflow-hidden</code>, variantes y <code className="text-[#9EA2E2]">hoverEffect</code>.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;CardHeader /&gt;</code>
            <p className="text-[#FFF6DF]/75">Bloque superior (<code className="text-[#9EA2E2]">p-6 space-y-1.5</code>) pensado para agrupar título, descripción o badges.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;CardTitle /&gt; + Description</code>
            <p className="text-[#FFF6DF]/75">Renderizan <code className="text-[#9EA2E2]">&lt;h3&gt;</code> y <code className="text-[#9EA2E2]">&lt;p&gt;</code> con jerarquía tipográfica lista.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;CardContent /&gt;</code>
            <p className="text-[#FFF6DF]/75">Cuerpo principal (<code className="text-[#9EA2E2]">p-6 pt-0</code>) que evita doble padding superior al ir debajo de <code className="text-[#9EA2E2]">CardHeader</code>.</p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1 sm:col-span-2">
            <code className="text-[#FBBF24] font-bold">&lt;CardFooter /&gt;</code>
            <p className="text-[#FFF6DF]/75">Barra flex con divisor superior (<code className="text-[#9EA2E2]">border-t border-white/5 mt-4 p-6 pt-0</code>); agregá <code className="text-[#9EA2E2]">pt-4</code> cuando necesites aire debajo de la línea divisoria.</p>
          </div>
        </div>
      </section>

      {/* 5. VARIANTES Y MODO OSCURO / CLARO */}
      <section id="crd-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Las 5 Variantes y Comparativa de Superficies
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Cinco niveles de profundidad (<code className="text-[#FBBF24]">default</code>, <code className="text-[#FBBF24]">glow</code>, <code className="text-[#FBBF24]">inset</code>, <code className="text-[#FBBF24]">elevated</code>, <code className="text-[#FBBF24]">ghost</code>) más adaptación a tema claro vía <code className="text-[#9EA2E2]">className</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Variantes Estructurales en Modo Oscuro y Modo Claro"
          description="Pasá el cursor por las tarjetas con hoverEffect para comprobar la elevación de -3 px."
          code={codigoVariantes}
          filename="VariantesCard.tsx"
          previewClassName="p-5 sm:p-7 bg-[#0B0217]"
        >
          <div className="w-full space-y-4">
            <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-4">
              <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#FBBF24]">
                  <Moon className="w-3.5 h-3.5" /> Modo Oscuro (5 variantes)
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <Card variant="default" hoverEffect>
                  <CardHeader className="p-4">
                    <CardTitle className="text-sm">default</CardTitle>
                    <CardDescription className="text-xs">bg-white/5 + blur</CardDescription>
                  </CardHeader>
                </Card>
                <Card variant="glow" hoverEffect>
                  <CardHeader className="p-4">
                    <CardTitle className="text-sm flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#FBBF24]" /> glow
                    </CardTitle>
                    <CardDescription className="text-xs">border-accent/30</CardDescription>
                  </CardHeader>
                </Card>
                <Card variant="inset">
                  <CardHeader className="p-4">
                    <CardTitle className="text-sm">inset</CardTitle>
                    <CardDescription className="text-xs">Sombra interior</CardDescription>
                  </CardHeader>
                </Card>
                <Card variant="elevated" hoverEffect>
                  <CardHeader className="p-4">
                    <CardTitle className="text-sm">elevated</CardTitle>
                    <CardDescription className="text-xs">bg-white/10 + shadow-xl</CardDescription>
                  </CardHeader>
                </Card>
                <Card variant="ghost" className="border border-dashed border-[#9EA2E2]/25">
                  <CardHeader className="p-4">
                    <CardTitle className="text-sm">ghost</CardTitle>
                    <CardDescription className="text-xs">Sin fondo ni borde</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFFFFF] text-slate-900 p-5 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-slate-800">
                  <Sun className="w-3.5 h-3.5" /> Modo Claro (Sobrescritura Tailwind)
                </span>
              </div>
              <Card hoverEffect className="bg-slate-50 border-slate-200 text-slate-900 shadow-sm">
                <CardHeader className="p-4">
                  <CardTitle className="text-base text-slate-900">Superficie Clara</CardTitle>
                  <CardDescription className="text-slate-600 text-xs">
                    Usá clases como bg-slate-50, border-slate-200 y text-slate-900 en Card y sus sub-componentes.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. ESTILIZADO CON TAILWIND CSS */}
      <section id="crd-tailwind" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Estilizado con Tailwind CSS (<code className="text-[#FBBF24]">className</code>)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Tanto <code className="text-[#FBBF24]">Card</code> como sus 5 sub-componentes fusionan <code className="text-[#9EA2E2]">className</code> con <code className="text-[#9EA2E2]">cn</code>, permitiendo ajustar radios, degradados, paddings y colores.
          </p>
        </div>

        <ComponentPlayground
          title="Personalización Granular con Tailwind"
          code={codigoTailwind}
          filename="CardTailwind.tsx"
          previewClassName="p-6 bg-[#0B0217]"
        >
          <Card className="w-full max-w-md rounded-3xl bg-gradient-to-br from-[#1A0B2E] to-[#120524] border-[#FBBF24]/35">
            <CardHeader className="pb-3">
              <CardTitle className="text-[#FBBF24] text-lg">Estilizado con Tailwind</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-[#FFF6DF]/80">
              Cada sub-componente acepta <code className="text-[#FBBF24]">className</code> y fusiona clases mediante <code className="text-[#9EA2E2]">tailwind-merge</code>.
            </CardContent>
          </Card>
        </ComponentPlayground>
      </section>

      {/* 7. INTEGRACIÓN REAL */}
      <section id="crd-recetas" className="space-y-4 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Integración Real: Tarjetas Seleccionables con Estado
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Alterná dinámicamente entre <code className="text-[#FBBF24]">variant=&quot;default&quot;</code> y <code className="text-[#FBBF24]">variant=&quot;glow&quot;</code> según el ítem elegido en <code className="text-[#9EA2E2]">useState</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Selector de Planes Interactivo"
          description="Hacé clic o usá Tab + Enter sobre cualquiera de las dos tarjetas."
          code={codigoReceta}
          filename="SelectorPlanesCard.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            {PLANES.map((plan) => {
              const seleccionado = planActivo === plan.id;
              return (
                <Card
                  key={plan.id}
                  variant={seleccionado ? 'glow' : 'default'}
                  hoverEffect
                  role="button"
                  tabIndex={0}
                  onClick={() => setPlanActivo(plan.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setPlanActivo(plan.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]"
                >
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle className="text-base">{plan.nombre}</CardTitle>
                      {seleccionado && (
                        <Badge variant="glow" size="sm">
                          Elegido
                        </Badge>
                      )}
                    </div>
                    <CardDescription>{plan.clases}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <strong className="text-xl text-[#FBBF24]">{plan.precio}</strong>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </ComponentPlayground>
      </section>

      {/* 8. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="crd-a11y" className="space-y-6 scroll-mt-24">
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
                <li>Agrupar información relacionada: perfiles, planes, configuraciones o formularios por sección.</li>
                <li>Destacar un bloque principal con <code className="text-emerald-300">variant=&quot;glow&quot;</code> dentro de un grid.</li>
              </ul>
            </div>
            <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
              <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
                <XCircle className="w-4 h-4" /> No usar para
              </h3>
              <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
                <li>Métricas KPI estandarizadas con tendencia (usá <code className="text-rose-300">StatCard</code>).</li>
                <li>Mensajes de alerta o advertencia editorial (usá <code className="text-rose-300">Callout</code>).</li>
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
                  <td className="p-3 font-mono text-[#FBBF24]">Jerarquía semántica</td>
                  <td className="p-3"><code className="text-[#9EA2E2]">CardTitle</code> renderiza <code className="text-[#9EA2E2]">&lt;h3&gt;</code>; asegurate de tener un <code className="text-[#9EA2E2]">&lt;h2&gt;</code> padre en la sección para conservar orden de encabezados.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">Tarjetas clicables</td>
                  <td className="p-3"><code className="text-[#9EA2E2]">Card</code> es un <code className="text-[#9EA2E2]">&lt;div&gt;</code>; si la hacés interactiva, agregá <code className="text-[#9EA2E2]">role=&quot;button&quot;</code>, <code className="text-[#9EA2E2]">tabIndex=0</code> y manejador <code className="text-[#9EA2E2]">Enter/Space</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                  <td className="p-3">El desplazamiento <code className="text-[#9EA2E2]">y: -3</code> de <code className="text-[#9EA2E2]">hoverEffect</code> se desactiva automáticamente dentro de <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9. REFERENCIA COMPLETA DE API Y TIPOS */}
      <section id="crd-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Card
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
                  <td className="p-3 font-mono text-[#FBBF24]">variant</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;default&apos; | &apos;glow&apos; | &apos;inset&apos; | &apos;elevated&apos; | &apos;ghost&apos;</td>
                  <td className="p-3 font-mono">&apos;default&apos;</td>
                  <td className="p-3">Define fondo, borde, sombra y elevación de la superficie.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">hoverEffect</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Si es <code className="text-[#9EA2E2]">true</code>, eleva la tarjeta <code className="text-[#9EA2E2]">-3px</code> en 200 ms al pasar el puntero.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales fusionadas mediante <code className="text-[#9EA2E2]">cn</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">...props</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLMotionProps&lt;&apos;div&apos;&gt;</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Reenvía eventos, atributos ARIA, <code className="text-[#9EA2E2]">ref</code> y propiedades de Framer Motion.</td>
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
                  <th className="p-3">Elemento / Tipo</th>
                  <th className="p-3">Por Defecto</th>
                  <th className="p-3">Descripción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">CardHeader</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLAttributes&lt;HTMLDivElement&gt;</td>
                  <td className="p-3 font-mono">p-6 space-y-1.5</td>
                  <td className="p-3">Contenedor flex vertical para título y subtítulo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">CardTitle</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLAttributes&lt;HTMLHeadingElement&gt;</td>
                  <td className="p-3 font-mono">&lt;h3&gt; text-xl bold</td>
                  <td className="p-3">Encabezado principal de la tarjeta.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">CardDescription</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLAttributes&lt;HTMLParagraphElement&gt;</td>
                  <td className="p-3 font-mono">&lt;p&gt; text-sm white/60</td>
                  <td className="p-3">Texto descriptivo secundario debajo del título.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">CardContent</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLAttributes&lt;HTMLDivElement&gt;</td>
                  <td className="p-3 font-mono">p-6 pt-0</td>
                  <td className="p-3">Área principal para formularios, métricas o contenido libre.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">CardFooter</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">HTMLAttributes&lt;HTMLDivElement&gt;</td>
                  <td className="p-3 font-mono">border-t mt-4 p-6 pt-0</td>
                  <td className="p-3">Pie horizontal separado por borde sutil para botones o metadatos.</td>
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
