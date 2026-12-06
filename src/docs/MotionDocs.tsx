/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Play, RotateCcw, Gauge, Sliders, ShieldCheck } from 'lucide-react';
import { FireSeedProvider, useFireSeedMotion } from '../components/Provider';
import { Button } from '../components/Button';
import { Switch } from '../components/Switch';
import { Checkbox } from '../components/Checkbox';
import { StarRating } from '../components/StarRating';
import { Tabs } from '../components/Tabs';
import { SelectField } from '../components/SelectField';
import { Pagination } from '../components/Pagination';
import { CodeBlock } from '../components/CodeBlock';
import { Callout } from '../components/Callout';
import { InlineCode } from '../components/InlineCode';
import {
  fireseedMotionPresets,
  type FireSeedMotionPreset,
} from '../utils/motion';

const scrollToSection = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const QUICK_NAV = [
  { id: 'laboratorio', label: 'Laboratorio Global' },
  { id: 'fisicas', label: 'Las 5 Físicas' },
  { id: 'personalizacion', label: 'Cómo Personalizar' },
  { id: 'contencion', label: 'Accesibilidad y Contención' },
  { id: 'api', label: 'API y Tipos' },
];

const PRESET_META: Array<{
  id: FireSeedMotionPreset;
  label: string;
  desc: string;
}> = [
  {
    id: 'default',
    label: 'default',
    desc: 'Equilibrio FireSeed: resortes ágiles con peso orgánico (estilo Apple / Linear).',
  },
  {
    id: 'snappy',
    label: 'snappy',
    desc: 'Más tenso y veloz. Ideal para dashboards densos, POS o herramientas de alta frecuencia.',
  },
  {
    id: 'gentle',
    label: 'gentle',
    desc: 'Desaceleración suave y editorial. Ideal para marcas boutique y experiencias calmadas.',
  },
  {
    id: 'reduced',
    label: 'reduced',
    desc: 'Sin desplazamientos ni escalas (duración 0). Mismo comportamiento que prefers-reduced-motion.',
  },
];

const DEMO_TABS = [
  { id: 'fisica', label: 'Físicas' },
  { id: 'tokens', label: 'Tokens', badge: '5' },
  { id: 'a11y', label: 'Accesibilidad' },
];

const DEMO_SELECT_OPTIONS = [
  { value: 'spring', label: 'Resortes físicos (Spring)' },
  { value: 'expo', label: 'Curva Expo Apple' },
  { value: 'reduced', label: 'Movimiento reducido' },
];

const codigoOverrideGlobal = `import 'fireseed-ui/style.css';
import { FireSeedProvider, Button, Switch } from 'fireseed-ui';

// 1. Cambiar la personalidad de toda tu app con un preset:
export function AppRapida() {
  return (
    <FireSeedProvider theme="fireseed" motion="snappy" global>
      <Button variant="glow">Acción veloz</Button>
      <Switch label="Modo turbo" defaultChecked />
    </FireSeedProvider>
  );
}

// 2. O ajustar resortes puntuales para toda tu app:
export function AppEditorial() {
  return (
    <FireSeedProvider
      motion={{
        tactile: { type: 'spring', stiffness: 360, damping: 24, mass: 0.9 },
        smooth: { type: 'spring', stiffness: 240, damping: 28, mass: 1.1 },
      }}
    >
      <Button variant="solid">Física a medida</Button>
    </FireSeedProvider>
  );
}`;

const codigoOverrideComponente = `import { Button, Card, AnimateIn, FS_SPRING_BOUNCY } from 'fireseed-ui';

export function OverridesPuntuales() {
  return (
    <div className="space-y-4">
      {/* Sobreescribir la física solo en un botón específico */}
      <Button
        variant="glow"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.94 }}
        transition={FS_SPRING_BOUNCY}
      >
        Botón con rebote extra
      </Button>

      {/* Configurar dirección y retardo en AnimateIn */}
      <AnimateIn variant="bare" direction="up" delay={0.12}>
        <Card hoverEffect>Contenido con entrada escalonada</Card>
      </AnimateIn>
    </div>
  );
}`;

const codigoHookCustom = `import { motion } from 'framer-motion';
import { useFireSeedMotion } from 'fireseed-ui';

export function TarjetaPropia() {
  // Hereda automáticamente <FireSeedProvider motion="..." /> y prefers-reduced-motion
  const m = useFireSeedMotion();

  return (
    <motion.div
      initial={m.reduced ? false : { opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={m.reduced ? undefined : { y: -3 }}
      transition={m.smooth}
      className="rounded-2xl border border-border bg-card p-6 text-card-foreground"
    >
      Tu componente propio con exactamente la misma física que FireSeed UI.
    </motion.div>
  );
}`;

const codigoTiposExportados = `import {
  FireSeedProvider,
  useFireSeedMotion,
  fireseedMotionPresets,
  FS_SPRING_TACTILE,
  FS_SPRING_SNAPPY,
  FS_SPRING_SMOOTH,
  FS_SPRING_GENTLE,
  FS_SPRING_BOUNCY,
  FS_EASE_EXPO,
  FS_EASE_DRAWER,
  FS_TRANSITION_INSTANT,
} from 'fireseed-ui';

import type {
  FireSeedMotionPreset,
  FireSeedMotionTokens,
  ResolvedFireSeedMotion,
} from 'fireseed-ui';`;

function MotionSandboxControls() {
  const [toggleOn, setToggleOn] = useState(true);
  const [checked, setChecked] = useState(true);
  const [stars, setStars] = useState(4);
  const [activeTab, setActiveTab] = useState('fisica');
  const [selected, setSelected] = useState('spring');
  const [page, setPage] = useState(2);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="glow">Probar tap táctil</Button>
        <Button variant="outline">Secundario</Button>
        <Switch label="Switch físico" checked={toggleOn} onChange={setToggleOn} />
        <Checkbox label="Check elástico" checked={checked} onChange={setChecked} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Tabs con layoutId deslizante
          </p>
          <Tabs items={DEMO_TABS} activeId={activeTab} onChange={setActiveTab} />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Estrellas con resorte bouncy
          </p>
          <StarRating value={stars} onChange={setStars} size="lg" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-end">
        <SelectField
          label="Popover con origin-top y spring snappy"
          options={DEMO_SELECT_OPTIONS}
          value={selected}
          onChange={setSelected}
        />

        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Pagination con pastilla deslizante
          </p>
          <Pagination currentPage={page} totalPages={5} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
}

function PhysicsRaceTrack({ preset }: { preset: FireSeedMotionPreset }) {
  const [pushed, setPushed] = useState(false);
  const m = useFireSeedMotion();

  const tracks: Array<{
    key: keyof typeof fireseedMotionPresets.default;
    name: string;
    usage: string;
    accent: string;
  }> = [
    { key: 'tactile', name: 'm.tactile', usage: 'Botones, Switch, Slider, Chips', accent: 'bg-[#FBBF24]' },
    { key: 'snappy', name: 'm.snappy', usage: 'Popovers, Select, Tabs, Pagination, Tooltip', accent: 'bg-sky-400' },
    { key: 'smooth', name: 'm.smooth', usage: 'Modal, Drawer, Card, ChatWidget, Stepper', accent: 'bg-purple-400' },
    { key: 'gentle', name: 'm.gentle', usage: 'EmptyState, Callout, ChatBubble', accent: 'bg-emerald-400' },
    { key: 'bouncy', name: 'm.bouncy', usage: 'Checkbox, Radio, StarRating, Checks', accent: 'bg-rose-400' },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[#9EA2E2]">
          Preset activo en la pista:{' '}
          <span className="font-mono text-[#FBBF24] font-semibold">{preset}</span>
        </p>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="solid"
            leftIcon={pushed ? <RotateCcw className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            onClick={() => setPushed((v) => !v)}
          >
            {pushed ? 'Volver al inicio' : 'Disparar comparación'}
          </Button>
        </div>
      </div>

      <div className="space-y-3">
        {tracks.map((track) => (
          <div
            key={track.key}
            className="rounded-xl border border-[#9EA2E2]/15 bg-[#120524]/80 p-3 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono font-bold text-[#FFF6DF]">{track.name}</span>
              <span className="text-[#9EA2E2]/75">{track.usage}</span>
            </div>
            <div className="relative h-8 rounded-lg bg-[#241142]/70 border border-[#9EA2E2]/15 overflow-hidden">
              <motion.div
                animate={{ left: pushed ? 'calc(100% - 62px)' : '6px' }}
                transition={m[track.key]}
                className={`absolute top-1.5 h-5 w-14 rounded-md shadow-md ${track.accent}`}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MotionDocs() {
  const [preset, setPreset] = useState<FireSeedMotionPreset>('default');

  const liveCode = `<FireSeedProvider theme="fireseed"${preset !== 'default' ? ` motion="${preset}"` : ''}>
  {/* Todos los Legos dentro heredan automáticamente el preset "${preset}" */}
  <Button variant="glow">Probar tap táctil</Button>
  <Switch label="Switch físico" defaultChecked />
  <Tabs items={tabs} activeId={activeTab} onChange={setActiveTab} />
</FireSeedProvider>`;

  return (
    <div className="space-y-12 pb-16 min-w-0 max-w-full overflow-x-hidden">
      {/* 1. ENCABEZADO + ÍNDICE RÁPIDO */}
      <div className="space-y-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/15 border border-[#FBBF24]/30 text-[11px] font-mono font-bold uppercase tracking-widest text-[#FBBF24]">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          Fundamentos · Sistema de Movimiento
        </div>

        <h1
          className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#FFF6DF]"
          style={{ fontFamily: "'PosteramaCustom', 'Plus Jakarta Sans', sans-serif" }}
        >
          ANIMACIONES &amp; FÍSICAS
        </h1>

        <p className="text-base sm:text-lg text-[#9EA2E2] max-w-3xl leading-relaxed">
          En FireSeed UI las animaciones no son adornos con curvas CSS genéricas: cada interacción usa{' '}
          <strong className="text-[#FFF6DF]">resortes físicos reales de Framer Motion</strong>{' '}
          controlados desde un motor central. Podés cambiar la sensación táctil de toda tu aplicación
          con una sola prop en <InlineCode>FireSeedProvider</InlineCode> o sobreescribirla por componente.
        </p>

        {/* Barra de salto rápido HashRouter-safe */}
        <nav aria-label="En esta página" className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#9EA2E2]/60 mr-1">
            En esta página:
          </span>
          {QUICK_NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="px-2.5 py-1 rounded-lg text-xs font-medium text-[#9EA2E2] bg-[#241142]/60 hover:bg-[#241142] hover:text-[#FBBF24] border border-[#9EA2E2]/20 transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* 2. LABORATORIO GLOBAL DE PRESETS */}
      <section id="laboratorio" className="scroll-mt-24 space-y-5">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-display tracking-tight flex items-center gap-2.5">
            <Gauge className="w-5 h-5 text-[#FBBF24]" aria-hidden="true" />
            Laboratorio Global de Presets
          </h2>
          <p className="text-sm text-[#9EA2E2] leading-relaxed">
            Cambiá el preset abajo e interactuá con los componentes: todos heredan la nueva física
            en tiempo real sin tocar una sola prop individual.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PRESET_META.map((item) => {
            const active = preset === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setPreset(item.id)}
                className={`text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#241142] border-[#FBBF24] shadow-[0_0_20px_rgba(251,191,36,0.2)]'
                    : 'bg-[#120524]/80 border-[#9EA2E2]/20 hover:border-[#9EA2E2]/45'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-mono text-sm font-bold text-[#FFF6DF]">{item.label}</span>
                  {active && (
                    <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-[#FBBF24] text-[#120524]">
                      Activo
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#9EA2E2]/80 leading-relaxed">{item.desc}</p>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-[#9EA2E2]/20 bg-[#120524]/85 p-6 shadow-xl">
          <FireSeedProvider theme="fireseed" motion={preset}>
            <MotionSandboxControls />
          </FireSeedProvider>
        </div>

        <CodeBlock code={liveCode} language="tsx" filename="AppMotionPreset.tsx" />
      </section>

      {/* 3. LAS 5 FÍSICAS OFICIALES */}
      <section id="fisicas" className="scroll-mt-24 space-y-5">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-display tracking-tight flex items-center gap-2.5">
            <Sliders className="w-5 h-5 text-[#FBBF24]" aria-hidden="true" />
            Las 5 Físicas Oficiales en Acción
          </h2>
          <p className="text-sm text-[#9EA2E2] leading-relaxed">
            En lugar de inventar números distintos en cada componente, toda la librería comparte 5
            resortes calibrados por tamaño y propósito (más 2 curvas Expo para backdrops y colapsos).
          </p>
        </div>

        <div className="rounded-2xl border border-[#9EA2E2]/20 bg-[#120524]/70 p-6">
          <FireSeedProvider theme="fireseed" motion={preset}>
            <PhysicsRaceTrack preset={preset} />
          </FireSeedProvider>
        </div>
      </section>

      {/* 4. LAS 3 FORMAS DE PERSONALIZAR */}
      <section id="personalizacion" className="scroll-mt-24 space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-display tracking-tight">
            Las 3 Formas de Personalizar Animaciones
          </h2>
          <p className="text-sm text-[#9EA2E2] leading-relaxed">
            Siguiendo la arquitectura de los design systems modernos (Apple, Linear, Radix), podés
            controlar el movimiento en tres niveles según lo que necesites:
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#FFF6DF]">
            1. Globalmente con <InlineCode>FireSeedProvider</InlineCode>
          </h3>
          <p className="text-sm text-[#9EA2E2]">
            Pasá un preset (<InlineCode>default</InlineCode>, <InlineCode>snappy</InlineCode>,{' '}
            <InlineCode>gentle</InlineCode>, <InlineCode>reduced</InlineCode>) o sobreescribí solo
            los resortes que quieras para toda la aplicación.
          </p>
          <CodeBlock code={codigoOverrideGlobal} language="tsx" filename="GlobalMotion.tsx" />
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#FFF6DF]">
            2. Override puntual por componente
          </h3>
          <p className="text-sm text-[#9EA2E2]">
            Los componentes basados en <InlineCode>motion.*</InlineCode> (<InlineCode>Button</InlineCode>,{' '}
            <InlineCode>Card</InlineCode>, <InlineCode>AnimateIn</InlineCode>,{' '}
            <InlineCode>ChatBubble</InlineCode>, <InlineCode>PrivacyToggle</InlineCode>) aceptan
            directamente <InlineCode>transition</InlineCode>, <InlineCode>whileHover</InlineCode> y{' '}
            <InlineCode>whileTap</InlineCode>. Componentes especializados como{' '}
            <InlineCode>PrivacySpoiler</InlineCode> exponen sus propias props de física (
            <InlineCode>revealAnimation</InlineCode>, <InlineCode>hideAnimation</InlineCode>,{' '}
            <InlineCode>animationDuration</InlineCode>).
          </p>
          <CodeBlock code={codigoOverrideComponente} language="tsx" filename="ComponentOverride.tsx" />
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#FFF6DF]">
            3. En tus propios componentes con <InlineCode>useFireSeedMotion()</InlineCode>
          </h3>
          <p className="text-sm text-[#9EA2E2]">
            Si creás una vista o tarjeta propia en tu proyecto, usá el hook oficial para heredar el
            mismo lenguaje físico y el respeto automático a{' '}
            <InlineCode>prefers-reduced-motion</InlineCode>.
          </p>
          <CodeBlock code={codigoHookCustom} language="tsx" filename="TarjetaPropia.tsx" />
        </div>
      </section>

      {/* 5. ACCESIBILIDAD Y CONTENCIÓN ELEGANTE */}
      <section id="contencion" className="scroll-mt-24 space-y-5">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-display tracking-tight flex items-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-[#FBBF24]" aria-hidden="true" />
          Accesibilidad (<InlineCode>prefers-reduced-motion</InlineCode>) y Contención
        </h2>

        <Callout variant="info" title="Reducción de movimiento automática sin configuración extra">
          <InlineCode>FireSeedProvider</InlineCode> envuelve tu app automáticamente en{' '}
          <InlineCode>&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</InlineCode> y{' '}
          <InlineCode>useFireSeedMotion()</InlineCode> detecta tanto la preferencia del sistema
          operativo como <InlineCode>motion=&quot;reduced&quot;</InlineCode>. Al activarse, se
          eliminan escalas, rebotes y loops infinitos manteniendo la interfaz 100% funcional.
        </Callout>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-5 space-y-2.5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-300 font-mono">
              Sí animan con Framer Motion
            </h3>
            <ul className="text-xs text-[#FFF6DF]/80 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li>Controles táctiles: <InlineCode>Button</InlineCode>, <InlineCode>Switch</InlineCode>, <InlineCode>Checkbox</InlineCode>, <InlineCode>Radio</InlineCode>, <InlineCode>Slider</InlineCode>, <InlineCode>StarRating</InlineCode>.</li>
              <li>Popovers y overlays con <InlineCode>origin</InlineCode> direccional: <InlineCode>Modal</InlineCode>, <InlineCode>Drawer</InlineCode>, <InlineCode>SelectField</InlineCode>, <InlineCode>DropdownMenu</InlineCode>, <InlineCode>DatePicker</InlineCode>, <InlineCode>Tooltip</InlineCode>, <InlineCode>ChatWidget</InlineCode>.</li>
              <li>Indicadores deslizantes <InlineCode>layoutId</InlineCode>: <InlineCode>Tabs</InlineCode>, <InlineCode>Pagination</InlineCode>, <InlineCode>SidebarLink</InlineCode>.</li>
              <li>Feedback de estado: <InlineCode>FeedbackButton</InlineCode>, <InlineCode>MultiSelect</InlineCode> chips, <InlineCode>Stepper</InlineCode>, <InlineCode>CodeBlock</InlineCode> copiar, errores en <InlineCode>InputField</InlineCode>/<InlineCode>Textarea</InlineCode>.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#9EA2E2]/25 bg-[#241142]/40 p-5 space-y-2.5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#9EA2E2] font-mono">
              Contención elegante (sin sobre-animar)
            </h3>
            <ul className="text-xs text-[#FFF6DF]/80 space-y-1.5 list-disc pl-4 leading-relaxed">
              <li>Primitivas estáticas o informativas: <InlineCode>Badge</InlineCode>, <InlineCode>InlineCode</InlineCode>, <InlineCode>StepBadge</InlineCode>, <InlineCode>Separator</InlineCode> (sin hover falso de botón).</li>
              <li>Celdas de <InlineCode>Table</InlineCode>: evita overhead de JavaScript en tablas de cientos de filas.</li>
              <li><InlineCode>Skeleton</InlineCode>: usa <InlineCode>@keyframes shimmer</InlineCode> acelerado por GPU en CSS puro con soporte <InlineCode>motion-reduce:animate-none</InlineCode>.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. API Y TIPOS */}
      <section id="api" className="scroll-mt-24 space-y-5">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-display tracking-tight">
          Referencia de API y Tipos Exportados
        </h2>

        <div className="w-full max-w-full overflow-x-auto rounded-2xl border border-[#9EA2E2]/20 bg-[#120524]/80 custom-scrollbar">
          <table className="w-full min-w-[600px] text-left border-collapse text-xs text-[#FFF6DF]/85">
            <thead className="bg-[#241142]/60 font-semibold text-[#FBBF24] uppercase tracking-wider font-mono text-[10px] border-b border-[#9EA2E2]/20">
              <tr>
                <th className="p-3">Export / Token</th>
                <th className="p-3">Tipo</th>
                <th className="p-3">Valores Base (default)</th>
                <th className="p-3">Uso Principal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">FireSeedProvider.motion</td>
                <td className="p-3 font-mono text-[#9EA2E2]">FireSeedMotionPreset | Partial&lt;FireSeedMotionTokens&gt;</td>
                <td className="p-3 font-mono">&apos;default&apos;</td>
                <td className="p-3">Define la personalidad física global o desactiva animaciones con &apos;reduced&apos;.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">useFireSeedMotion()</td>
                <td className="p-3 font-mono text-[#9EA2E2]">ResolvedFireSeedMotion</td>
                <td className="p-3 font-mono">{'{ tactile, snappy, smooth, gentle, bouncy, backdrop, collapse, reduced }'}</td>
                <td className="p-3">Hook reactivo para consumir las físicas activas respetando prefers-reduced-motion.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">FS_SPRING_TACTILE</td>
                <td className="p-3 font-mono text-[#9EA2E2]">Transition</td>
                <td className="p-3 font-mono">stiffness: 480, damping: 28, mass: 0.8</td>
                <td className="p-3">Respuesta inmediata al toque en botones, switches, sliders y chips.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">FS_SPRING_SNAPPY</td>
                <td className="p-3 font-mono text-[#9EA2E2]">Transition</td>
                <td className="p-3 font-mono">stiffness: 500, damping: 34, mass: 0.9</td>
                <td className="p-3">Popovers, dropdowns, tooltips e indicadores layoutId (Tabs, Pagination).</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">FS_SPRING_SMOOTH</td>
                <td className="p-3 font-mono text-[#9EA2E2]">Transition</td>
                <td className="p-3 font-mono">stiffness: 340, damping: 30, mass: 1</td>
                <td className="p-3">Superficies grandes: Modal, Drawer, ChatWidget, Card y Stepper.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">FS_SPRING_GENTLE</td>
                <td className="p-3 font-mono text-[#9EA2E2]">Transition</td>
                <td className="p-3 font-mono">stiffness: 260, damping: 28, mass: 1</td>
                <td className="p-3">Entradas editoriales suaves: EmptyState, Callout y ChatBubble.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">FS_SPRING_BOUNCY</td>
                <td className="p-3 font-mono text-[#9EA2E2]">Transition</td>
                <td className="p-3 font-mono">stiffness: 460, damping: 20, mass: 0.85</td>
                <td className="p-3">Micro-rebote elástico en confirmaciones (checkmarks, StarRating, copiar).</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">FS_EASE_EXPO / DRAWER</td>
                <td className="p-3 font-mono text-[#9EA2E2]">[number, number, number, number]</td>
                <td className="p-3 font-mono">[0.23, 1, 0.32, 1] / [0.32, 0.72, 0, 1]</td>
                <td className="p-3">Curvas Expo para backdrops, opacidades y paneles colapsables.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <CodeBlock code={codigoTiposExportados} language="typescript" filename="motion-types.ts" />
      </section>
    </div>
  );
}
