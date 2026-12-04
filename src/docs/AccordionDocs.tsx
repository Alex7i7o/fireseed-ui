/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { Accordion, type AccordionItem } from '../components/Accordion';
import { Badge } from '../components/Badge';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  CreditCard,
  HelpCircle,
  Keyboard,
  Layers,
  Moon,
  Rocket,
  ShieldAlert,
  SlidersHorizontal,
  Sun,
  Wind,
  XCircle
} from 'lucide-react';

// ==============================================================================
// SNIPPETS COPIABLES DE INTEGRACIÓN (100% COMPATIBLES CON fireseed-ui)
// ==============================================================================

const codigoInstalacion = `# Incluye peerDependencies requeridas (Framer Motion AnimatePresence + Lucide Chevron):
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Renderizá tus secciones plegables:
import { Accordion } from 'fireseed-ui';
import { Clock, HelpCircle } from 'lucide-react';

export function PreguntasFrecuentes() {
  return (
    <Accordion
      defaultExpandedIds={['cancelacion']}
      items={[
        {
          id: 'cancelacion',
          title: '¿Cuál es la política de cancelación de clases?',
          icon: <Clock className="w-4 h-4" />,
          content:
            'Las cancelaciones deben realizarse con al menos 25 horas de anticipación para recuperar el crédito de tu abono.'
        },
        {
          id: 'indumentaria',
          title: '¿Qué indumentaria es obligatoria en Reformer?',
          icon: <HelpCircle className="w-4 h-4" />,
          content:
            'Por higiene y tracción en las camillas, es obligatorio asistir con medias antideslizantes.'
        }
      ]}
    />
  );
}`;

const codigoModos = `import { Accordion } from 'fireseed-ui';
import { Clock, CreditCard, ShieldAlert } from 'lucide-react';

const items = [
  {
    id: 'pagos',
    title: 'Medios de pago habilitados',
    icon: <CreditCard className="w-4 h-4" />,
    content: 'Transferencia bancaria, Mercado Pago y efectivo en recepción.'
  },
  {
    id: 'horarios',
    title: 'Horarios de atención',
    icon: <Clock className="w-4 h-4" />,
    content: 'Lunes a viernes de 07:30 a 21:00 hs y sábados de 09:00 a 13:00 hs.'
  },
  {
    id: 'seguridad',
    title: 'Privacidad de datos',
    icon: <ShieldAlert className="w-4 h-4" />,
    content: 'Bases de datos aisladas por estudio y cifrado en tránsito.'
  }
];

export function ModosAccordion() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Modo exclusivo (default: allowMultiple={false}) */}
      <Accordion items={items} defaultExpandedIds={['pagos']} />

      {/* Modo múltiple (allowMultiple={true}) */}
      <Accordion
        items={items}
        allowMultiple
        defaultExpandedIds={['pagos', 'horarios']}
      />
    </div>
  );
}`;

const codigoTailwind = `import { Accordion } from 'fireseed-ui';

export function AccordionEstilizado() {
  return (
    <Accordion
      defaultExpandedIds={['detalle']}
      className="max-w-xl space-y-4 p-4 rounded-3xl bg-[#1A0B2E] border border-[#FBBF24]/25"
      items={[
        {
          id: 'detalle',
          title: 'Contenido JSX enriquecido',
          content: (
            <div className="space-y-2 pt-2">
              <p>La prop content acepta cualquier ReactNode: listas, badges o botones.</p>
              <ul className="list-disc pl-4 space-y-1 text-[#9EA2E2]">
                <li>Animación fluida height: 0 → auto con AnimatePresence.</li>
                <li>Cero parpadeos al alternar paneles consecutivos.</li>
              </ul>
            </div>
          )
        }
      ]}
    />
  );
}`;

const codigoIntegracion = `import { useState } from 'react';
import { Accordion, type AccordionItem } from 'fireseed-ui';

const BASE_FAQS: Record<'clases' | 'pagos', AccordionItem[]> = {
  clases: [
    {
      id: 'cupos',
      title: '¿Cómo funciona la lista de espera?',
      content: 'Cuando se libera una camilla, el asistente avisa por WhatsApp en orden de prioridad.'
    },
    {
      id: 'recupero',
      title: '¿Cuándo puedo recuperar una clase cancelada?',
      content: 'Tenés 15 días corridos dentro del mismo mes calendario para reprogramarla.'
    }
  ],
  pagos: [
    {
      id: 'vencimiento',
      title: '¿Hasta qué día puedo abonar la cuota mensual?',
      content: 'Del 1 al 10 de cada mes sin recargo desde el portal de alumnas.'
    },
    {
      id: 'sena',
      title: '¿La seña de clase de prueba es reembolsable?',
      content: 'Se descuenta automáticamente de tu primer abono mensual si te inscribís.'
    }
  ]
};

export function CentroAyudaFiltrado() {
  const [categoria, setCategoria] = useState<'clases' | 'pagos'>('clases');
  const items = BASE_FAQS[categoria];

  return (
    <div className="space-y-4">
      <div className="inline-flex gap-1 p-1 rounded-xl bg-[#120524] border border-[#9EA2E2]/20">
        {(['clases', 'pagos'] as const).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoria(cat)}
            className={\`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize cursor-pointer \${
              categoria === cat ? 'bg-[#FBBF24] text-[#120524]' : 'text-[#9EA2E2]'
            }\`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Usar key={categoria} reinicia defaultExpandedIds al cambiar de categoría */}
      <Accordion key={categoria} items={items} defaultExpandedIds={[items[0].id]} />
    </div>
  );
}`;

const codigoTipos = `import type {
  AccordionProps,
  AccordionItem   // { id: string; title: string; content: React.ReactNode; icon?: React.ReactNode }
} from 'fireseed-ui';`;

const QUICK_NAV_ITEMS = [
  { id: 'ac-quickstart', label: 'Quick Start' },
  { id: 'ac-variantes', label: 'Modos y Temas' },
  { id: 'ac-tailwind', label: 'Tailwind CSS' },
  { id: 'ac-integracion', label: 'Centro de Ayuda' },
  { id: 'ac-uso', label: 'Cuándo Usar' },
  { id: 'ac-a11y', label: 'Accesibilidad' },
  { id: 'ac-api', label: 'API y Tipos' }
] as const;

const HERO_ITEMS: AccordionItem[] = [
  {
    id: 'cancelacion',
    title: '¿Cuál es la política de cancelación de clases?',
    icon: <Clock className="w-4 h-4" />,
    content:
      'Las cancelaciones deben realizarse con al menos 25 horas de anticipación para que el cupo retorne automáticamente al saldo de tu plan.'
  },
  {
    id: 'indumentaria',
    title: '¿Qué indumentaria es obligatoria en Reformer?',
    icon: <HelpCircle className="w-4 h-4" />,
    content:
      'Por cuestiones de higiene y tracción en las camillas, es obligatorio asistir con medias antideslizantes.'
  },
  {
    id: 'seguridad',
    title: '¿Qué medidas de privacidad protegen mis datos?',
    icon: <ShieldAlert className="w-4 h-4" />,
    content:
      'Cada estudio cuenta con aislamiento multi-tenant de base de datos y cifrado de extremo a extremo.'
  }
];

const MODE_ITEMS: AccordionItem[] = [
  {
    id: 'pagos',
    title: 'Medios de pago habilitados',
    icon: <CreditCard className="w-4 h-4" />,
    content: 'Transferencia bancaria, Mercado Pago y efectivo en recepción.'
  },
  {
    id: 'horarios',
    title: 'Horarios de atención',
    icon: <Clock className="w-4 h-4" />,
    content: 'Lunes a viernes de 07:30 a 21:00 hs y sábados de 09:00 a 13:00 hs.'
  }
];

const FAQ_POR_CATEGORIA: Record<'clases' | 'pagos', AccordionItem[]> = {
  clases: [
    {
      id: 'cupos',
      title: '¿Cómo funciona la lista de espera?',
      icon: <Clock className="w-4 h-4" />,
      content: 'Cuando se libera una camilla, el asistente avisa por WhatsApp en orden de prioridad.'
    },
    {
      id: 'recupero',
      title: '¿Cuándo puedo recuperar una clase cancelada?',
      icon: <HelpCircle className="w-4 h-4" />,
      content: 'Tenés 15 días corridos dentro del mismo mes calendario para reprogramarla.'
    }
  ],
  pagos: [
    {
      id: 'vencimiento',
      title: '¿Hasta qué día puedo abonar la cuota mensual?',
      icon: <CreditCard className="w-4 h-4" />,
      content: 'Del 1 al 10 de cada mes sin recargo desde el portal de alumnas.'
    },
    {
      id: 'sena',
      title: '¿La seña de clase de prueba es reembolsable?',
      icon: <ShieldAlert className="w-4 h-4" />,
      content: 'Se descuenta automáticamente de tu primer abono mensual si te inscribís.'
    }
  ]
};

export function AccordionDocs() {
  const [categoria, setCategoria] = useState<'clases' | 'pagos'>('clases');
  const filteredItems = FAQ_POR_CATEGORIA[categoria];

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA EN ESTA PÁGINA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <ChevronDown className="w-3.5 h-3.5" />
            MOLÉCULA • PANELES PLEGABLES
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          Accordion
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Contenedor de secciones colapsables con transición fluida de altura (<code className="text-[#FBBF24]">height: auto</code>) vía Framer Motion <code className="text-[#9EA2E2]">AnimatePresence</code>, soporte de apertura exclusiva o múltiple y feedback háptico móvil.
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
        description="Modo exclusivo por defecto (allowMultiple={false}): al abrir una pregunta se pliega la anterior."
        code={codigoQuickStart}
        filename="PreguntasFrecuentes.tsx"
        previewClassName="p-6 sm:p-10 bg-[#0B0217]"
      >
        <div className="w-full max-w-2xl">
          <Accordion items={HERO_ITEMS} defaultExpandedIds={['cancelacion']} />
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN & QUICK START */}
      <section id="ac-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Pasá un arreglo de <code className="text-[#9EA2E2]">AccordionItem</code> y opcionalmente <code className="text-[#FBBF24]">defaultExpandedIds</code> para definir qué secciones inician abiertas.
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
            Paso 2 — Importá los estilos y definí tus ítems
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="PreguntasFrecuentes.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES Y MODOS (OSCURO / CLARO) */}
      <section id="ac-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Modos de Apertura y Superficies
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Elegí entre modo exclusivo (<code className="text-[#9EA2E2]">allowMultiple=false</code>) para FAQs enfocadas o modo múltiple (<code className="text-[#FBBF24]">allowMultiple=true</code>) para filtros y configuraciones donde el usuario necesita comparar varias secciones a la vez.
          </p>
        </div>

        <ComponentPlayground
          title="Exclusivo vs Múltiple + Superficie Clara"
          description="Probá abrir ambos paneles en cada tarjeta para notar la diferencia de comportamiento."
          code={codigoModos}
          filename="ModosAccordion.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-3">
                <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#FBBF24]">
                    <Moon className="w-3.5 h-3.5" /> Exclusivo (Default)
                  </span>
                  <span className="text-[10px] font-mono text-[#9EA2E2]/70">allowMultiple=false</span>
                </div>
                <Accordion items={MODE_ITEMS} defaultExpandedIds={['pagos']} />
              </div>

              <div className="rounded-2xl bg-[#120524] p-5 border border-[#9EA2E2]/25 space-y-3">
                <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#9EA2E2]">
                    <Layers className="w-3.5 h-3.5" /> Múltiple
                  </span>
                  <span className="text-[10px] font-mono text-[#9EA2E2]/70">allowMultiple=true</span>
                </div>
                <Accordion items={MODE_ITEMS} allowMultiple defaultExpandedIds={['pagos', 'horarios']} />
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFF6DF] p-5 border border-[#120524]/15 space-y-3">
              <div className="flex items-center justify-between border-b border-[#120524]/10 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#120524]">
                  <Sun className="w-3.5 h-3.5" /> Sobre Superficie Clara (Contenedor Oscuro)
                </span>
                <span className="text-[10px] font-mono text-[#120524]/60">bg-[#1A0B2E] p-3</span>
              </div>
              <Accordion
                items={MODE_ITEMS.slice(0, 1)}
                defaultExpandedIds={['pagos']}
                className="p-3 rounded-2xl bg-[#1A0B2E] shadow-lg"
              />
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="ac-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Combiná <code className="text-[#9EA2E2]">className</code> (fusionado con <code className="text-[#9EA2E2]">tailwind-merge</code>) para ajustar el espaciado entre filas (<code className="text-[#9EA2E2]">space-y-4</code>) o el contenedor externo, y aprovechá que <code className="text-[#FBBF24]">content</code> acepta cualquier JSX estilizado.
          </p>
        </div>

        <ComponentPlayground
          title="Contenedor Editorial y Contenido JSX"
          description="El cuerpo del ítem puede contener listas, badges o acciones secundarias estilizadas con Tailwind."
          code={codigoTailwind}
          filename="AccordionEstilizado.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <Accordion
            defaultExpandedIds={['detalle']}
            className="max-w-xl space-y-4 p-4 rounded-3xl bg-[#1A0B2E] border border-[#FBBF24]/25"
            items={[
              {
                id: 'detalle',
                title: 'Contenido JSX enriquecido',
                content: (
                  <div className="space-y-2 pt-2">
                    <p>La prop content acepta cualquier ReactNode: listas, badges o botones.</p>
                    <ul className="list-disc pl-4 space-y-1 text-[#9EA2E2]">
                      <li>Animación fluida height: 0 → auto con AnimatePresence.</li>
                      <li>Cero parpadeos al alternar paneles consecutivos.</li>
                    </ul>
                  </div>
                )
              }
            ]}
          />
        </ComponentPlayground>
      </section>

      {/* 6. INTEGRACIÓN REAL */}
      <section id="ac-integracion" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-[#FBBF24]" />
            Integración Real: Centro de Ayuda por Categoría
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Como <code className="text-[#FBBF24]">Accordion</code> maneja su estado interno a partir de <code className="text-[#9EA2E2]">defaultExpandedIds</code>, pasar <code className="text-[#9EA2E2]">key=&#123;categoria&#125;</code> reinicia limpiamente el ítem expandido al cambiar de pestaña.
          </p>
        </div>

        <ComponentPlayground
          title="FAQ Filtrada con Reset Automático"
          description="Cambiá entre Clases y Pagos para ver cómo se abre automáticamente la primera pregunta de la categoría."
          code={codigoIntegracion}
          filename="CentroAyudaFiltrado.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full max-w-2xl space-y-4">
            <div className="inline-flex gap-1 p-1 rounded-xl bg-[#120524] border border-[#9EA2E2]/20">
              {(['clases', 'pagos'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoria(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                    categoria === cat
                      ? 'bg-[#FBBF24] text-[#120524]'
                      : 'text-[#9EA2E2] hover:text-[#FFF6DF]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <Accordion key={categoria} items={filteredItems} defaultExpandedIds={[filteredItems[0].id]} />
          </div>
        </ComponentPlayground>
      </section>

      {/* 7. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="ac-uso" className="space-y-4 scroll-mt-24">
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
              <li>Preguntas frecuentes (FAQs), políticas de cancelación y ayuda contextual.</li>
              <li>Grupos de filtros secundarios o paneles de configuración avanzada en barras laterales.</li>
              <li>Reducir scroll vertical en pantallas móviles con bloques temáticos independientes.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>Flujos paso a paso obligatorios donde el orden importa (usá <code className="text-rose-300">Stepper</code>).</li>
              <li>Vistas principales de igual jerarquía que alternan contenido amplio (usá <code className="text-rose-300">Tabs</code>).</li>
              <li>Ocultar información crítica de error o alertas urgentes que el usuario debe ver de inmediato.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="ac-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Tecla / Aspecto</th>
                <th className="p-3">Comportamiento Real</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Tab / Shift + Tab</td>
                <td className="p-3">Navega secuencialmente entre cada cabecera nativa <code className="text-[#9EA2E2]">&lt;button type=&quot;button&quot;&gt;</code> y el contenido interactivo expandido.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Enter / Space</td>
                <td className="p-3">Expande o contrae el panel enfocado y rota el indicador chevron 180°.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Área Táctil</td>
                <td className="p-3">Cada trigger garantiza <code className="text-[#9EA2E2]">min-h-[44px]</code> para accesibilidad táctil en dispositivos móviles.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Las transiciones de altura (<code className="text-[#9EA2E2]">0.25s</code>) y rotación (<code className="text-[#9EA2E2]">0.2s</code>) corren sobre Framer Motion; envolvé la app en <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> para respetar la preferencia del SO.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 8. REFERENCIA COMPLETA DE API + TIPOS EXPORTADOS */}
      <section id="ac-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — Accordion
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
                  <td className="p-3 font-mono text-[#FBBF24]">items</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">AccordionItem[]</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Arreglo de paneles con <code className="text-[#9EA2E2]">id</code>, <code className="text-[#9EA2E2]">title</code>, <code className="text-[#9EA2E2]">content</code> e <code className="text-[#9EA2E2]">icon</code> opcional.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">allowMultiple</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Permite mantener varias secciones abiertas en simultáneo si es <code className="text-[#9EA2E2]">true</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">defaultExpandedIds</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string[]</td>
                  <td className="p-3 font-mono">[]</td>
                  <td className="p-3">IDs de paneles que inician expandidos al montarse el componente.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales sobre el contenedor raíz (<code className="text-[#9EA2E2]">tailwind-merge</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">enableHaptics</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Dispara vibración háptica ligera al expandir o colapsar una fila.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Interfaz — AccordionItem
          </h3>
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
                  <td className="p-3 font-mono text-[#FBBF24]">id</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Identificador único del ítem para <code className="text-[#9EA2E2]">key</code> y control de apertura.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">title</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Texto visible en la cabecera clickeable.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">content</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Contenido desplegable (cadena de texto o árbol JSX completo).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">icon</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">React.ReactNode</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Ícono opcional alineado a la izquierda del título en color de acento.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="AccordionTypes.ts" />
        </div>
      </section>
    </div>
  );
}
