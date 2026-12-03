/* Developed by FireSeed - Fueling Innovation */
import { useMemo, useState } from 'react';
import {
  PrivacyProvider,
  PrivacySpoiler,
  PrivacyToggle,
  usePrivacyMode,
  type PrivacySpoilerAnimation,
  type PrivacySpoilerVariant
} from '../components/PrivacySpoiler';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { Badge } from '../components/Badge';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  XCircle,
  Keyboard,
  Layers,
  Lock,
  Moon,
  Palette,
  Rocket,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Wind
} from 'lucide-react';

// ==============================================================================
// SNIPPETS COPIABLES DE INTEGRACIÓN (100% COMPATIBLES CON fireseed-ui)
// ==============================================================================

const codigoInstalacion = `# Incluye peerDependencies requeridas por las animaciones y el botón PrivacyToggle:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. En cualquier componente de tu proyecto, envolvé el dato sensible:
import { PrivacySpoiler } from 'fireseed-ui';

export function TarjetaFacturacion() {
  return (
    <div className="p-4 rounded-xl bg-[#1A0B2E] text-[#FBBF24]">
      <span className="text-xs text-[#9EA2E2] block">Facturación del Mes</span>
      <strong className="text-2xl font-extrabold">
        {/* Por defecto nace oculto; el usuario hace clic para revelar/ocultar */}
        <PrivacySpoiler variant="pill" maskedWidth="10ch">
          $ 1.840.000
        </PrivacySpoiler>
      </strong>
    </div>
  );
}`;

const codigoAnatomia = `import {
  PrivacyProvider, // (Opcional) Sincroniza todos los spoilers + persiste en localStorage
  PrivacyToggle,   // (Opcional) Botón "ojito" listo para tu cabecera o toolbar
  PrivacySpoiler,  // Envoltorio con partículas Canvas 2D + física Framer Motion
  usePrivacyMode   // (Opcional) Hook para leer/controlar el estado desde tu propia lógica
} from 'fireseed-ui';

<PrivacyProvider storageKey="mi-app:privacy" defaultRevealed={false}>
  <header>
    <PrivacyToggle variant="pill" />
  </header>

  <main>
    <PrivacySpoiler variant="solid" backgroundColor="#2E1065" maskedWidth="10ch">$ 1.840.000</PrivacySpoiler>
    <PrivacySpoiler variant="ghost" maskedWidth="8ch">$ 55.000</PrivacySpoiler>
  </main>
</PrivacyProvider>`;

const codigoVariantes = `import { PrivacySpoiler } from 'fireseed-ui';

{/* 1. pill (default): cápsula translúcida con borde · animación por defecto: "burst" */}
<PrivacySpoiler variant="pill" maskedWidth="10ch">
  $ 1.840.000
</PrivacySpoiler>

{/* 2. solid: fondo 100% sólido elegible · animación por defecto: "ripple" (onda circular desde el clic) */}
<PrivacySpoiler
  variant="solid"
  backgroundColor="#2E1065"
  particleColor="#FBBF24"
  maskedWidth="10ch"
>
  $ 1.840.000
</PrivacySpoiler>

{/* 3. ghost: sin fondo ni borde · animación por defecto: "sweep" (barrido izquierda -> derecha) */}
<PrivacySpoiler variant="ghost" maskedWidth="10ch">
  $ 1.840.000
</PrivacySpoiler>

{/* También podés combinar cualquier variante o separar animación de entrada y salida: */}
<PrivacySpoiler variant="pill" animation="ripple" maskedWidth="10ch">
  $ 945.200
</PrivacySpoiler>
<PrivacySpoiler
  variant="solid"
  backgroundColor="#1E293B"
  revealAnimation="ripple"
  hideAnimation="sweep"
  maskedWidth="10ch"
>
  $ 492.000
</PrivacySpoiler>`;

const codigoTailwind = `import { PrivacySpoiler, PrivacyToggle } from 'fireseed-ui';

{/* 1. Color automático con text-*: las partículas heredan el color de Tailwind */}
<PrivacySpoiler className="text-emerald-400 px-3 py-1 rounded-full text-lg font-bold">
  $ 1.840.000
</PrivacySpoiler>

{/* 2. Modo claro / oscuro nativo con prefijo dark: de Tailwind */}
<PrivacySpoiler
  variant="pill"
  className="text-slate-900 dark:text-amber-400 px-3 py-1 rounded-xl font-mono"
  maskedWidth="10ch"
>
  $ 945.200
</PrivacySpoiler>

{/* 3. Alineación y ancho completo dentro de tablas o tarjetas KPI */}
<PrivacySpoiler
  variant="solid"
  backgroundColor="#1E1B4B"
  className="w-full justify-center px-4 py-2 rounded-2xl text-2xl font-extrabold text-sky-300"
>
  $ 3.420.000
</PrivacySpoiler>

{/* 4. Personalizar el botón PrivacyToggle directamente con Tailwind */}
<PrivacyToggle
  variant="pill"
  className="bg-indigo-600 text-white border-indigo-500 hover:bg-indigo-700 hover:text-white shadow-md"
/>`;

const codigoControlado = `import { useState } from 'react';
import { PrivacySpoiler } from 'fireseed-ui';

export function SaldoControlado() {
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex items-center gap-4">
      <PrivacySpoiler
        variant="solid"
        backgroundColor="#2E1065"
        revealed={visible}
        onRevealChange={setVisible}
        maskedWidth="10ch"
      >
        $ 945.200
      </PrivacySpoiler>

      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        className="px-3 py-1.5 rounded-lg border text-xs"
      >
        {visible ? 'Ocultar saldo' : 'Ver saldo'}
      </button>
    </div>
  );
}`;

const codigoHookCustom = `import { usePrivacyMode } from 'fireseed-ui';

export function BannerModoCaptura() {
  const { isRevealed, setRevealed, toggle } = usePrivacyMode();

  return (
    <div className="flex items-center gap-3">
      <span>{isRevealed ? 'Montos visibles' : 'Modo captura activo'}</span>
      <button onClick={toggle}>Alternar</button>
      <button onClick={() => setRevealed(false)}>Ocultar todo ahora</button>
    </div>
  );
}`;

const codigoDashboard = `import {
  PrivacyProvider,
  PrivacyToggle,
  PrivacySpoiler,
  usePrivacyMode
} from 'fireseed-ui';

function EstadoBadge() {
  const { isRevealed } = usePrivacyMode();
  return <span>{isRevealed ? 'Cifras visibles' : 'Modo captura seguro'}</span>;
}

export function EstadisticasDashboard() {
  return (
    <PrivacyProvider storageKey="violett:stats-privacy" defaultRevealed={false}>
      <header className="flex items-center justify-between mb-6">
        <div>
          <h2>Panel Financiero</h2>
          <EstadoBadge />
        </div>
        <PrivacyToggle
          variant="pill"
          labelHidden="Mostrar montos"
          labelVisible="Ocultar montos"
        />
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-[#1A0B2E] border border-white/10">
          <span className="text-xs text-[#9EA2E2] block">Facturación del Mes</span>
          <strong className="text-xl font-bold text-[#FBBF24]">
            <PrivacySpoiler variant="solid" backgroundColor="#2E1065" maskedWidth="10ch">
              $ 1.840.000
            </PrivacySpoiler>
          </strong>
        </div>

        <div className="p-4 rounded-xl bg-[#1A0B2E] border border-white/10">
          <span className="text-xs text-[#9EA2E2] block">Ticket Promedio</span>
          <strong className="text-xl font-bold">
            <PrivacySpoiler variant="pill" maskedWidth="8ch">$ 55.000</PrivacySpoiler>
          </strong>
        </div>

        <div className="p-4 rounded-xl bg-[#1A0B2E] border border-white/10">
          <span className="text-xs text-[#9EA2E2] block">Margen Neto</span>
          <strong className="text-xl font-bold text-emerald-400">
            <PrivacySpoiler variant="ghost" maskedWidth="7ch">68,4 %</PrivacySpoiler>
          </strong>
        </div>
      </div>
    </PrivacyProvider>
  );
}`;

const codigoTipos = `import type {
  PrivacySpoilerProps,
  PrivacySpoilerVariant,      // 'pill' | 'solid' | 'ghost'
  PrivacySpoilerAnimation,    // 'burst' | 'ripple' | 'sweep'
  PrivacySpoilerParticleSize, // 'sm' | 'md' | 'lg' | number
  PrivacyProviderProps,
  PrivacyContextValue,
  PrivacyToggleProps
} from 'fireseed-ui';`;

const DEFAULT_DURATION_BY_ANIM: Record<PrivacySpoilerAnimation, number> = {
  burst: 460,
  ripple: 700,
  sweep: 650
};

const QUICK_NAV_ITEMS = [
  { id: 'ps-quickstart', label: 'Quick Start' },
  { id: 'ps-anatomia', label: 'Anatomía' },
  { id: 'ps-variantes', label: 'Variantes y Animaciones' },
  { id: 'ps-tailwind', label: 'Tailwind CSS' },
  { id: 'ps-recetas', label: 'Recetas' },
  { id: 'ps-lab', label: 'Laboratorio' },
  { id: 'ps-a11y', label: 'Accesibilidad' },
  { id: 'ps-api', label: 'API y Tipos' }
] as const;

const COLOR_PRESETS = [
  { label: 'Auto', value: '' },
  { label: 'Oro', value: '#FBBF24' },
  { label: 'Esmeralda', value: '#34D399' },
  { label: 'Celeste', value: '#38BDF8' },
  { label: 'Violeta', value: '#A78BFA' },
  { label: 'Rosa', value: '#F472B6' }
] as const;

const SOLID_BG_PRESETS = [
  { label: 'Violeta', value: '#2E1065' },
  { label: 'Pizarra', value: '#1E293B' },
  { label: 'Índigo', value: '#312E81' },
  { label: 'Esmeralda', value: '#064E3B' },
  { label: 'Gris Claro', value: '#CBD5E1' }
] as const;

const SAMPLE_TRANSACTIONS = [
  { id: 'TX-901', client: 'Camila Rossi', service: 'Pack 8 Clases Reformer', amount: '$ 68.000', phone: '+54 9 11 4820-1192' },
  { id: 'TX-902', client: 'Valentina Gómez', service: 'Membresía Full Pilates', amount: '$ 92.500', phone: '+54 9 11 6314-8820' },
  { id: 'TX-903', client: 'Lucía Fernández', service: 'Tratamiento Facial Glow', amount: '$ 54.000', phone: '+54 9 11 5502-3911' },
  { id: 'TX-904', client: 'Sofía Martínez', service: 'Pack 12 Clases + Evaluac.', amount: '$ 118.000', phone: '+54 9 11 3918-7740' },
  { id: 'TX-905', client: 'Martina Pereyra', service: 'Seña Turno Reformer', amount: '$ 15.000', phone: '+54 9 11 2290-6415' },
  { id: 'TX-906', client: 'Agustina Díaz', service: 'Abono Trimestral VIP', amount: '$ 245.000', phone: '+54 9 11 5109-4402' }
];

function DashboardStatusPill() {
  const { isRevealed } = usePrivacyMode();
  return (
    <Badge
      variant={isRevealed ? 'warning' : 'success'}
      size="sm"
      dot
      className="font-mono text-[10px]"
    >
      {isRevealed ? 'CIFRAS VISIBLES' : 'MODO CAPTURA SEGURO'}
    </Badge>
  );
}

function DashboardLiveDemo() {
  return (
    <PrivacyProvider defaultRevealed={false}>
      <div className="w-full space-y-5 text-left">
        <div className="flex flex-col gap-3 pb-4 border-b border-[#9EA2E2]/15">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base sm:text-lg font-bold text-[#FFF6DF]">
                Panel Financiero — Violett Pilates
              </h3>
              <DashboardStatusPill />
            </div>
            <p className="text-xs text-[#9EA2E2]/80">
              Tocá cualquiera de los controles globales para sincronizar todo, o hacé clic en un monto individual para espiar solo ese dato.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PrivacyToggle variant="pill" size="sm" />
            <PrivacyToggle variant="icon" size="sm" />
            <PrivacyToggle
              variant="ghost"
              size="sm"
              labelHidden="Ver"
              labelVisible="Ocultar"
            />
          </div>
        </div>

        {/* 4 KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#FBBF24]/25 space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#9EA2E2]/75">
              Facturación Mes
            </span>
            <div className="text-xl font-extrabold text-[#FBBF24]">
              <PrivacySpoiler variant="solid" backgroundColor="#2E1065" maskedWidth="10ch" className="px-2 py-0.5">
                $ 1.840.000
              </PrivacySpoiler>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#9EA2E2]/75">
              Ticket Promedio
            </span>
            <div className="text-xl font-extrabold text-[#FFF6DF]">
              <PrivacySpoiler variant="pill" maskedWidth="8ch" className="px-2 py-0.5">
                $ 55.000
              </PrivacySpoiler>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#9EA2E2]/75">
              Señas Mercado Pago
            </span>
            <div className="text-xl font-extrabold text-sky-300">
              <PrivacySpoiler variant="pill" maskedWidth="9ch" className="px-2 py-0.5">
                $ 492.000
              </PrivacySpoiler>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-emerald-500/25 space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#9EA2E2]/75">
              Margen Neto
            </span>
            <div className="text-xl font-extrabold text-emerald-400">
              <PrivacySpoiler variant="ghost" maskedWidth="7ch" className="px-2 py-0.5">
                68,4 %
              </PrivacySpoiler>
            </div>
          </div>
        </div>

        {/* Tabla con 12 spoilers adicionales (16 simultáneos) */}
        <div className="overflow-x-auto rounded-2xl border border-[#9EA2E2]/15 bg-[#120524]/80">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142]/70 text-[#9EA2E2] font-mono text-[10px] uppercase tracking-wider">
              <tr>
                <th className="px-3.5 py-2.5">Operación</th>
                <th className="px-3.5 py-2.5">Alumna</th>
                <th className="px-3.5 py-2.5 hidden sm:table-cell">WhatsApp</th>
                <th className="px-3.5 py-2.5 text-right">Importe</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/10">
              {SAMPLE_TRANSACTIONS.map((tx) => (
                <tr key={tx.id} className="hover:bg-white/[0.02]">
                  <td className="px-3.5 py-2.5 font-mono text-[#9EA2E2]/70">{tx.id}</td>
                  <td className="px-3.5 py-2.5">
                    <div className="font-medium text-[#FFF6DF]">{tx.client}</div>
                    <div className="text-[10px] text-[#9EA2E2]/65">{tx.service}</div>
                  </td>
                  <td className="px-3.5 py-2.5 hidden sm:table-cell font-mono text-[#9EA2E2]">
                    <PrivacySpoiler variant="ghost" maskedWidth="15ch" className="px-2 py-0.5">
                      {tx.phone}
                    </PrivacySpoiler>
                  </td>
                  <td className="px-3.5 py-2.5 text-right font-mono font-bold text-[#FBBF24]">
                    <PrivacySpoiler variant="pill" maskedWidth="9ch" className="px-2 py-0.5 justify-end">
                      {tx.amount}
                    </PrivacySpoiler>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </PrivacyProvider>
  );
}

function ControlledDemo() {
  const [visible, setVisible] = useState(false);

  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <div className="px-5 py-3.5 rounded-2xl bg-[#1A0B2E] border border-[#FBBF24]/25">
        <span className="text-[10px] font-mono uppercase text-[#9EA2E2]/70 block mb-1">
          Saldo en cuenta
        </span>
        <strong className="text-xl font-extrabold text-[#FBBF24]">
          <PrivacySpoiler
            variant="solid"
            backgroundColor="#2E1065"
            revealed={visible}
            onRevealChange={setVisible}
            maskedWidth="10ch"
            className="px-2 py-0.5"
          >
            $ 945.200
          </PrivacySpoiler>
        </strong>
      </div>

      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        className="px-4 py-2.5 rounded-xl border border-[#FBBF24]/40 bg-[#FBBF24]/15 text-[#FBBF24] hover:bg-[#FBBF24]/25 text-xs font-mono font-bold transition-colors cursor-pointer"
      >
        {visible ? 'Ocultar desde mi estado' : 'Revelar desde mi estado'}
      </button>
    </div>
  );
}

export function PrivacySpoilerDocs() {
  // Estado del Laboratorio Interactivo con Generador de Código en Vivo
  const [labVariant, setLabVariant] = useState<PrivacySpoilerVariant>('solid');
  const [labRevealAnim, setLabRevealAnim] = useState<'auto' | PrivacySpoilerAnimation>('auto');
  const [labHideAnim, setLabHideAnim] = useState<'auto' | PrivacySpoilerAnimation>('auto');
  const [labDuration, setLabDuration] = useState<number | null>(null);
  const [labSize, setLabSize] = useState<'sm' | 'md' | 'lg'>('md');
  const [labRevealOn, setLabRevealOn] = useState<'click' | 'hover' | 'none'>('click');
  const [labColor, setLabColor] = useState<string>('#FBBF24');
  const [labBgColor, setLabBgColor] = useState<string>('#2E1065');
  const [density, setDensity] = useState(1.0);
  const [speed, setSpeed] = useState(0.35);
  const [burstStrength, setBurstStrength] = useState(1.0);
  const [fps, setFps] = useState(30);
  const [strictMask, setStrictMask] = useState(true);

  const effectiveLabRevealAnim: PrivacySpoilerAnimation =
    labRevealAnim === 'auto'
      ? labVariant === 'solid'
        ? 'ripple'
        : labVariant === 'ghost'
          ? 'sweep'
          : 'burst'
      : labRevealAnim;

  const defaultDurationForActiveAnim = DEFAULT_DURATION_BY_ANIM[effectiveLabRevealAnim];
  const sliderDurationValue = labDuration ?? defaultDurationForActiveAnim;

  const scrollToSection = (id: string) => {
    if (typeof document === 'undefined') return;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const generatedLabCode = useMemo(() => {
    const props: string[] = [];
    if (labVariant !== 'pill') props.push(`  variant="${labVariant}"`);
    if (labRevealAnim !== 'auto' && labRevealAnim === labHideAnim) {
      props.push(`  animation="${labRevealAnim}"`);
    } else {
      if (labRevealAnim !== 'auto') props.push(`  revealAnimation="${labRevealAnim}"`);
      if (labHideAnim !== 'auto') props.push(`  hideAnimation="${labHideAnim}"`);
    }
    if (labDuration !== null) props.push(`  animationDuration={${labDuration}}`);
    if (labVariant === 'solid' && labBgColor) props.push(`  backgroundColor="${labBgColor}"`);
    if (labSize !== 'md') props.push(`  particleSize="${labSize}"`);
    if (labRevealOn !== 'click') props.push(`  revealOn="${labRevealOn}"`);
    if (labColor) props.push(`  particleColor="${labColor}"`);
    if (density !== 1.0) props.push(`  density={${density.toFixed(2)}}`);
    if (speed !== 0.35) props.push(`  speed={${speed.toFixed(2)}}`);
    if (burstStrength !== 1.0) props.push(`  burstStrength={${burstStrength.toFixed(1)}}`);
    if (fps !== 30) props.push(`  fps={${fps}}`);
    if (!strictMask) props.push(`  strictMask={false}`);
    props.push(`  maskedWidth="10ch"`);

    return `import { PrivacySpoiler } from 'fireseed-ui';

export function MiMontoProtegido() {
  return (
    <PrivacySpoiler
${props.join('\n')}
    >
      $ 1.840.000
    </PrivacySpoiler>
  );
}`;
  }, [labVariant, labRevealAnim, labHideAnim, labDuration, labBgColor, labSize, labRevealOn, labColor, density, speed, burstStrength, fps, strictMask]);

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* ==================================================================== */}
      {/* 1. ENCABEZADO DE IDENTIDAD                                           */}
      {/* ==================================================================== */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <Lock className="w-3.5 h-3.5" />
            MOLÉCULA • PRIVACIDAD ANTI-CAPTURA
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            v0.2.0 · ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          PrivacySpoiler
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Envoltorio de privacidad estilo <em>Telegram Spoiler</em> / <em>Apple Invisible Ink</em> para ocultar montos, KPIs y datos sensibles durante demos o capturas de pantalla. Combina <strong>HTML5 Canvas 2D</strong> (nube estratificada uniforme + 3 animaciones físicas + 0% CPU ocioso) con <strong>Framer Motion springs</strong>.
        </p>

        {/* Índice compacto de salto rápido (compatible con HashRouter vía scrollIntoView) */}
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

      {/* ==================================================================== */}
      {/* 2. VISTA PREVIA PRINCIPAL (HERO PLAYGROUND)                          */}
      {/* ==================================================================== */}
      <div className="space-y-4">
        <ComponentPlayground
          title="Probalo ahora — Hacé clic sobre el monto"
          description="Observá cómo las partículas cubren de forma uniforme toda la cápsula y se dispersan físicamente desde el punto donde hacés clic."
          code={codigoQuickStart}
          filename="TarjetaFacturacion.tsx"
          previewClassName="p-8 sm:p-12 flex flex-col items-center justify-center gap-3 bg-[#0B0217]"
        >
          <div className="p-5 rounded-2xl bg-[#1A0B2E] border border-[#FBBF24]/30 text-center space-y-1.5 min-w-[240px] shadow-xl">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#9EA2E2]/80 block">
              Facturación del Mes
            </span>
            <div className="text-3xl font-extrabold text-[#FBBF24]">
              <PrivacySpoiler variant="pill" maskedWidth="10ch" className="px-2.5 py-0.5 justify-center">
                $ 1.840.000
              </PrivacySpoiler>
            </div>
            <span className="text-[11px] text-[#9EA2E2]/60 block pt-1">
              Tocá la cifra para revelar / ocultar
            </span>
          </div>
        </ComponentPlayground>
      </div>

      {/* ==================================================================== */}
      {/* 3. INSTALACIÓN Y QUICK START (CÓDIGO VISIBLE DIRECTO)                */}
      {/* ==================================================================== */}
      <section id="ps-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Uso en 10 Segundos
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Si recién descargaste <code className="text-[#FBBF24]">fireseed-ui</code> en tu proyecto React, seguí estos dos pasos y ya queda funcionando:
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 1 — Instalá el paquete en tu proyecto
          </p>
          <CodeBlock code={codigoInstalacion} language="bash" filename="Terminal" />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-mono uppercase tracking-wider text-[#9EA2E2]">
            Paso 2 — Importá los estilos globales y envolvé el dato sensible
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="TarjetaFacturacion.tsx" />
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4. ANATOMÍA DEL SISTEMA (CÓMO ENCAJAN LAS 4 PIEZAS)                  */}
      {/* ==================================================================== */}
      <section id="ps-anatomia" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Anatomía: Cómo Encajan las 4 Piezas
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Podés usar <code className="text-[#FBBF24]">PrivacySpoiler</code> solo (sin Provider) para un dato aislado, o combinar las 4 piezas para sincronizar una pantalla entera con un solo botón:
          </p>
        </div>

        <CodeBlock code={codigoAnatomia} language="tsx" filename="AnatomiaPrivacy.tsx" />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;PrivacySpoiler /&gt;</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Envuelve cada número, monto o dato sensible. Funciona solo o conectado al Provider permitiendo override individual por clic.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;PrivacyProvider /&gt;</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Contexto global opcional con persistencia en <code className="text-[#9EA2E2]">localStorage</code> (<code className="text-[#9EA2E2]">storageKey</code>). Al alternar globalmente, resetea cualquier spoiler destapado a mano.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">&lt;PrivacyToggle /&gt;</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Botón ojito (<code className="text-[#9EA2E2]">Eye / EyeOff</code>) con variantes <code className="text-[#9EA2E2]">pill</code>, <code className="text-[#9EA2E2]">icon</code> y <code className="text-[#9EA2E2]">ghost</code>. Se conecta solo al Provider o acepta props manuales.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">usePrivacyMode()</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Hook público que expone <code className="text-[#9EA2E2]">{'{ isRevealed, setRevealed, toggle }'}</code> para leer el estado o disparar el modo captura desde tu propia barra o atajo de teclado.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 5. LAS 3 VARIANTES ESTRUCTURALES + MODO CLARO / OSCURO               */}
      {/* ==================================================================== */}
      <section id="ps-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FBBF24]" />
            Las 3 Variantes y sus 3 Animaciones (Modo Oscuro y Modo Claro)
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Cada variante tiene su propia estructura visual <strong>y su propia animación por defecto</strong> (que igual podés cambiar libremente con <code className="text-[#FBBF24]">animation</code>, <code className="text-[#FBBF24]">revealAnimation</code> y <code className="text-[#FBBF24]">hideAnimation</code>): <code className="text-[#FBBF24]">pill</code> → <code className="text-[#9EA2E2]">burst</code> (dispersión radial clásica), <code className="text-[#FBBF24]">solid</code> → <code className="text-[#9EA2E2]">ripple</code> (onda circular expansiva desde el punto que tocás) y <code className="text-[#FBBF24]">ghost</code> → <code className="text-[#9EA2E2]">sweep</code> (barrido izquierda → derecha al revelar y derecha → izquierda al ocultar).
          </p>
        </div>

        <ComponentPlayground
          title="Comparativa Estructural y de Animación: pill (burst) · solid (ripple) · ghost (sweep)"
          description="Hacé clic en cada una: en solid (ripple) probá tocar en distintos puntos para ver nacer el círculo desde el clic; en ghost (sweep) abre izquierda → derecha y cierra derecha → izquierda. Abrí la pestaña Código para copiar."
          code={codigoVariantes}
          filename="PrivacyVariantes.tsx"
          previewClassName="p-5 sm:p-7 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            {/* Superficie Modo Oscuro */}
            <div className="rounded-2xl bg-[#120524] text-[#FFF6DF] p-5 border border-[#FBBF24]/25 space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#FBBF24]">
                  <Moon className="w-3.5 h-3.5" /> Modo Oscuro
                </span>
                <span className="text-[10px] font-mono text-[#9EA2E2]/70">burst · ripple · sweep</span>
              </div>
              <div className="space-y-3.5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <div>
                    <span className="text-[#FFF6DF] font-mono block">variant=&quot;pill&quot;</span>
                    <span className="text-[10px] text-[#9EA2E2]/65">Traslúcida + borde · animation=&quot;burst&quot;</span>
                  </div>
                  <strong className="text-base sm:text-lg font-extrabold text-[#FBBF24]">
                    <PrivacySpoiler variant="pill" maskedWidth="11ch" className="px-2.5 py-0.5 justify-end">
                      $ 14.850.000
                    </PrivacySpoiler>
                  </strong>
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <div>
                    <span className="text-[#FFF6DF] font-mono block">variant=&quot;solid&quot;</span>
                    <span className="text-[10px] text-[#9EA2E2]/65">Fondo 100% sólido · animation=&quot;ripple&quot;</span>
                  </div>
                  <strong className="text-base sm:text-lg font-extrabold text-[#FBBF24]">
                    <PrivacySpoiler
                      variant="solid"
                      backgroundColor="#2E1065"
                      particleColor="#FBBF24"
                      maskedWidth="11ch"
                      className="px-2.5 py-0.5 justify-end"
                    >
                      $ 1.840.000
                    </PrivacySpoiler>
                  </strong>
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <div>
                    <span className="text-[#FFF6DF] font-mono block">variant=&quot;ghost&quot;</span>
                    <span className="text-[10px] text-[#9EA2E2]/65">Sin fondo · animation=&quot;sweep&quot;</span>
                  </div>
                  <strong className="text-base sm:text-lg font-extrabold text-[#FBBF24]">
                    <PrivacySpoiler variant="ghost" maskedWidth="11ch" className="px-2.5 py-0.5 justify-end">
                      $ 85.000
                    </PrivacySpoiler>
                  </strong>
                </div>
              </div>
            </div>

            {/* Superficie Modo Claro */}
            <div className="rounded-2xl bg-[#FFFFFF] text-[#1E1033] p-5 border border-slate-200 space-y-4 shadow-lg">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
                  <Sun className="w-3.5 h-3.5" /> Modo Claro
                </span>
                <span className="text-[10px] font-mono text-slate-500">burst · ripple · sweep</span>
              </div>
              <div className="space-y-3.5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <div>
                    <span className="text-slate-900 font-mono block">variant=&quot;pill&quot;</span>
                    <span className="text-[10px] text-slate-500">Traslúcida + borde · burst</span>
                  </div>
                  <strong className="text-base sm:text-lg font-extrabold text-slate-900">
                    <PrivacySpoiler
                      variant="pill"
                      particleColor="#0F172A"
                      backgroundColor="rgba(15, 23, 42, 0.18)"
                      maskedWidth="11ch"
                      className="px-2.5 py-0.5 justify-end"
                    >
                      $ 14.850.000
                    </PrivacySpoiler>
                  </strong>
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <div>
                    <span className="text-slate-900 font-mono block">variant=&quot;solid&quot;</span>
                    <span className="text-[10px] text-slate-500">100% sólido contrastante · ripple</span>
                  </div>
                  <strong className="text-base sm:text-lg font-extrabold text-slate-900">
                    <PrivacySpoiler
                      variant="solid"
                      backgroundColor="#1E293B"
                      particleColor="#F8FAFC"
                      maskedWidth="11ch"
                      className="px-2.5 py-0.5 justify-end"
                    >
                      $ 1.840.000
                    </PrivacySpoiler>
                  </strong>
                </div>
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <div>
                    <span className="text-slate-900 font-mono block">variant=&quot;ghost&quot;</span>
                    <span className="text-[10px] text-slate-500">Sin fondo, solo partículas · sweep</span>
                  </div>
                  <strong className="text-base sm:text-lg font-extrabold text-slate-900">
                    <PrivacySpoiler
                      variant="ghost"
                      particleColor="#0F172A"
                      maskedWidth="11ch"
                      className="px-2.5 py-0.5 justify-end"
                    >
                      $ 85.000
                    </PrivacySpoiler>
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* ==================================================================== */}
      {/* 5B. ESTILIZADO CON TAILWIND CSS                                      */}
      {/* ==================================================================== */}
      <section id="ps-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Tanto <code className="text-[#FBBF24]">&lt;PrivacySpoiler /&gt;</code> como <code className="text-[#FBBF24]">&lt;PrivacyToggle /&gt;</code> aceptan <code className="text-[#9EA2E2]">className</code> con <code className="text-[#9EA2E2]">tailwind-merge</code> integrado: podés controlar color de partículas, bordes redondeados, relleno, ancho completo y modo oscuro directo con utilidades de Tailwind sin escribir CSS aparte.
          </p>
        </div>

        <ComponentPlayground
          title="Recetas Directas con Clases Tailwind"
          description="El color text-* tiñe automáticamente las partículas (currentColor), rounded-* se hereda en el fondo y el canvas, y el botón estilizado controla ambos montos en vivo."
          code={codigoTailwind}
          filename="PrivacyConTailwind.tsx"
          previewClassName="p-5 sm:p-7 bg-[#0B0217]"
        >
          <PrivacyProvider defaultRevealed={false}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
              <div className="p-4 rounded-2xl bg-[#120524] border border-emerald-500/25 flex flex-col items-center justify-center gap-2 text-center">
                <span className="text-[10px] font-mono text-emerald-300/80">
                  text-emerald-400 · rounded-full
                </span>
                <PrivacySpoiler className="text-emerald-400 text-lg font-extrabold px-3.5 py-1 rounded-full">
                  $ 450.000
                </PrivacySpoiler>
              </div>

              <div className="p-4 rounded-2xl bg-[#120524] border border-indigo-400/25 flex flex-col items-center justify-center gap-2 text-center">
                <span className="text-[10px] font-mono text-indigo-300/80">
                  variant=&quot;solid&quot; · w-full · rounded-2xl
                </span>
                <PrivacySpoiler
                  variant="solid"
                  backgroundColor="#312E81"
                  particleColor="#E0E7FF"
                  className="w-full justify-center py-2 px-3 rounded-2xl text-lg font-bold tracking-tight text-indigo-100"
                >
                  $ 14.850.000
                </PrivacySpoiler>
              </div>

              <div className="p-4 rounded-2xl bg-[#120524] border border-[#FBBF24]/25 flex flex-col items-center justify-center gap-2 text-center">
                <span className="text-[10px] font-mono text-[#FBBF24]/80">
                  PrivacyToggle + className
                </span>
                <PrivacyToggle
                  variant="pill"
                  className="bg-[#1A0B2E] border-[#FBBF24]/40 text-[#FBBF24] hover:bg-[#FBBF24]/15 rounded-full"
                />
              </div>
            </div>
          </PrivacyProvider>
        </ComponentPlayground>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">text-* / dark:text-*</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Sin <code className="text-[#9EA2E2]">particleColor</code>, hereda <code className="text-[#9EA2E2]">currentColor</code> del texto (excepto en <code className="text-[#9EA2E2]">solid</code> sin <code className="text-[#9EA2E2]">backgroundColor</code>, donde usa <code className="text-[#9EA2E2]">#FFF6DF</code> para asegurar contraste sobre <code className="text-[#9EA2E2]">#241142</code>).
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">rounded-full / rounded-2xl</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              La cápsula y el canvas usan <code className="text-[#9EA2E2]">rounded-[inherit]</code>, así que cualquier radio Tailwind recorta las partículas limpiamente.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">px-* · py-* · w-full</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              El ResizeObserver recalcula la grilla de partículas al instante si agrandás el relleno, el tamaño de fuente o lo hacés <code className="text-[#9EA2E2]">w-full</code>.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-[#1A0B2E]/80 border border-[#9EA2E2]/20 space-y-1">
            <code className="text-[#FBBF24] font-bold">justify-center / justify-end</code>
            <p className="text-[#FFF6DF]/75 leading-relaxed">
              Como es <code className="text-[#9EA2E2]">inline-flex</code>, alineás montos a la derecha en tablas financieras o al centro en tarjetas KPI.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 6. GUÍA DE INTEGRACIÓN & RECETAS DEL MUNDO REAL                      */}
      {/* ==================================================================== */}
      <section id="ps-recetas" className="space-y-10 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Guía de Integración &amp; Recetas Reales
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Patrones listos para copiar según cómo manejes el estado en tu aplicación.
          </p>
        </div>

        {/* Receta A: Estado Controlado */}
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#FFF6DF]">
              A. Modo Controlado (conectado a tu propio <code className="text-[#FBBF24]">useState</code>)
            </h3>
            <p className="text-xs text-[#FFF6DF]/70">
              Pasá <code className="text-[#FBBF24]">revealed</code> y <code className="text-[#FBBF24]">onRevealChange</code> cuando querés controlar la visibilidad desde tu propio botón o lógica de estado.
            </p>
          </div>
          <ComponentPlayground
            title="Ejemplo Controlado con useState"
            description="Abrí la pestaña Código para copiar el ejemplo completo con useState."
            code={codigoControlado}
            filename="SaldoControlado.tsx"
            previewClassName="p-6 sm:p-8 bg-[#0B0217]"
          >
            <ControlledDemo />
          </ComponentPlayground>
        </div>

        {/* Receta B: Dashboard Global + Hook */}
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#FFF6DF]">
              B. Dashboard Completo con Modo Privacidad Global + Persistencia
            </h3>
            <p className="text-xs text-[#FFF6DF]/70">
              Envolvé la vista con <code className="text-[#FBBF24]">&lt;PrivacyProvider storageKey=&quot;...&quot;&gt;</code>. Todos los KPIs y celdas se sincronizan con <code className="text-[#FBBF24]">&lt;PrivacyToggle /&gt;</code> y recuerdan la preferencia al recargar.
            </p>
          </div>
          <ComponentPlayground
            title="Demo en Vivo — 16 Spoilers Simultáneos"
            description="Probá destapar un solo monto con clic y luego tocar el botón global: todos vuelven a sincronizarse."
            code={codigoDashboard}
            filename="EstadisticasDashboard.tsx"
            previewClassName="p-4 sm:p-6 bg-[#0B0217]"
          >
            <DashboardLiveDemo />
          </ComponentPlayground>
          <CodeBlock code={codigoHookCustom} language="tsx" filename="UsoDeUsePrivacyMode.tsx" />
        </div>

        {/* Receta C: Laboratorio Interactivo de Físicas + Generador de Código en Vivo */}
        <div id="ps-lab" className="space-y-4 scroll-mt-24">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#FFF6DF] flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#FBBF24]" />
              C. Personalización de Físicas, Tamaño, Color y Modos (con Código en Vivo)
            </h3>
            <p className="text-xs text-[#FFF6DF]/70">
              Ajustá cualquier parámetro abajo y copiá directamente el JSX generado en tiempo real para tu proyecto.
            </p>
          </div>

          <div className="rounded-2xl border border-[#9EA2E2]/20 bg-[#0B0217] p-5 sm:p-7 space-y-6 shadow-2xl">
            {/* Vista Previa Interactiva del Laboratorio */}
            <div className="flex flex-col items-center justify-center py-8 px-4 rounded-2xl border border-[#9EA2E2]/15 bg-[#120524] gap-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#9EA2E2]/70 text-center">
                {labRevealOn === 'click' && effectiveLabRevealAnim === 'burst' && 'Hacé clic sobre la cifra para probar la dispersión radial (burst)'}
                {labRevealOn === 'click' && effectiveLabRevealAnim === 'ripple' && 'Hacé clic en cualquier punto de la cifra para expandir la onda circular (ripple)'}
                {labRevealOn === 'click' && effectiveLabRevealAnim === 'sweep' && 'Hacé clic sobre la cifra para probar el barrido izquierda → derecha (sweep)'}
                {labRevealOn === 'hover' && 'Pasá el mouse por encima para revelar'}
                {labRevealOn === 'none' && 'Bloqueado al clic individual (revealOn="none")'}
              </span>

              <div className="text-3xl sm:text-4xl font-extrabold text-[#FFF6DF]">
                <PrivacySpoiler
                  variant={labVariant}
                  revealAnimation={labRevealAnim === 'auto' ? undefined : labRevealAnim}
                  hideAnimation={labHideAnim === 'auto' ? undefined : labHideAnim}
                  animationDuration={labDuration ?? undefined}
                  backgroundColor={labVariant === 'solid' ? labBgColor : undefined}
                  particleSize={labSize}
                  revealOn={labRevealOn}
                  particleColor={labColor || undefined}
                  density={density}
                  speed={speed}
                  burstStrength={burstStrength}
                  fps={fps}
                  strictMask={strictMask}
                  maskedWidth="10ch"
                  className="px-3 py-1 justify-center"
                >
                  $ 1.840.000
                </PrivacySpoiler>
              </div>
            </div>

            {/* Selectores separados de animación: entrada (revelar) y salida (ocultar) */}
            <div className="p-3.5 rounded-xl bg-[#120524] border border-[#9EA2E2]/20 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#FBBF24] block">
                  revealAnimation (al revelar / entrada)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(['auto', 'burst', 'ripple', 'sweep'] as const).map((anim) => (
                    <button
                      key={anim}
                      type="button"
                      onClick={() => setLabRevealAnim(anim)}
                      className={`py-1.5 px-2.5 rounded-lg font-mono text-[11px] border transition-colors cursor-pointer ${
                        labRevealAnim === anim
                          ? 'bg-[#FBBF24] text-[#120524] border-[#FBBF24] font-bold'
                          : 'bg-[#1A0B2E] text-[#9EA2E2] border-[#9EA2E2]/20 hover:text-[#FFF6DF]'
                      }`}
                    >
                      {anim}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#FBBF24] block">
                  hideAnimation (al ocultar / salida)
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {(['auto', 'burst', 'ripple', 'sweep'] as const).map((anim) => (
                    <button
                      key={anim}
                      type="button"
                      onClick={() => setLabHideAnim(anim)}
                      className={`py-1.5 px-2.5 rounded-lg font-mono text-[11px] border transition-colors cursor-pointer ${
                        labHideAnim === anim
                          ? 'bg-[#FBBF24] text-[#120524] border-[#FBBF24] font-bold'
                          : 'bg-[#1A0B2E] text-[#9EA2E2] border-[#9EA2E2]/20 hover:text-[#FFF6DF]'
                      }`}
                    >
                      {anim}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Selectores rápidos: variant, particleSize, revealOn, particleColor */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#9EA2E2] block">
                  variant
                </span>
                <div className="flex gap-1.5">
                  {(['pill', 'solid', 'ghost'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setLabVariant(v)}
                      className={`flex-1 py-1.5 px-2 rounded-lg font-mono text-[11px] border transition-colors cursor-pointer ${
                        labVariant === v
                          ? 'bg-[#FBBF24] text-[#120524] border-[#FBBF24] font-bold'
                          : 'bg-[#1A0B2E] text-[#9EA2E2] border-[#9EA2E2]/20 hover:text-[#FFF6DF]'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#9EA2E2] block">
                  particleSize
                </span>
                <div className="flex gap-1.5">
                  {(['sm', 'md', 'lg'] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setLabSize(s)}
                      className={`flex-1 py-1.5 px-2 rounded-lg font-mono text-[11px] border transition-colors cursor-pointer ${
                        labSize === s
                          ? 'bg-[#FBBF24] text-[#120524] border-[#FBBF24] font-bold'
                          : 'bg-[#1A0B2E] text-[#9EA2E2] border-[#9EA2E2]/20 hover:text-[#FFF6DF]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#9EA2E2] block">
                  revealOn
                </span>
                <div className="flex gap-1.5">
                  {(['click', 'hover', 'none'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setLabRevealOn(mode)}
                      className={`flex-1 py-1.5 px-2 rounded-lg font-mono text-[11px] border transition-colors cursor-pointer ${
                        labRevealOn === mode
                          ? 'bg-[#FBBF24] text-[#120524] border-[#FBBF24] font-bold'
                          : 'bg-[#1A0B2E] text-[#9EA2E2] border-[#9EA2E2]/20 hover:text-[#FFF6DF]'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#9EA2E2] block">
                  particleColor
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {COLOR_PRESETS.map((c) => (
                    <button
                      key={c.label}
                      type="button"
                      onClick={() => setLabColor(c.value)}
                      title={c.label}
                      className={`h-7 px-2 rounded-lg font-mono text-[10px] border flex items-center gap-1 transition-all cursor-pointer ${
                        labColor === c.value
                          ? 'border-[#FBBF24] bg-[#FBBF24]/20 text-[#FFF6DF] font-bold'
                          : 'border-[#9EA2E2]/20 bg-[#1A0B2E] text-[#9EA2E2]'
                      }`}
                    >
                      {c.value && (
                        <span
                          className="w-2.5 h-2.5 rounded-full inline-block"
                          style={{ backgroundColor: c.value }}
                        />
                      )}
                      {!c.value && <span>Auto</span>}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Selector de color de fondo 100% sólido (cuando variant="solid") */}
            {labVariant === 'solid' && (
              <div className="p-3.5 rounded-xl bg-[#120524] border border-[#FBBF24]/25 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#FBBF24] block">
                    backgroundColor (100% sólido)
                  </span>
                  <span className="text-[11px] text-[#9EA2E2]/75">
                    Elegí un preset o cualquier color hexadecimal distinto al fondo de tu página
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {SOLID_BG_PRESETS.map((bg) => (
                    <button
                      key={bg.label}
                      type="button"
                      onClick={() => setLabBgColor(bg.value)}
                      className={`h-7 px-2.5 rounded-lg font-mono text-[10px] border flex items-center gap-1.5 transition-all cursor-pointer ${
                        labBgColor === bg.value
                          ? 'border-[#FBBF24] bg-[#FBBF24]/20 text-[#FFF6DF] font-bold'
                          : 'border-[#9EA2E2]/20 bg-[#1A0B2E] text-[#9EA2E2]'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-sm border border-white/25 inline-block"
                        style={{ backgroundColor: bg.value }}
                      />
                      <span>{bg.label}</span>
                    </button>
                  ))}
                  <label className="h-7 px-2 rounded-lg font-mono text-[10px] border border-[#9EA2E2]/25 bg-[#1A0B2E] text-[#9EA2E2] flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="color"
                      value={labBgColor}
                      onChange={(e) => setLabBgColor(e.target.value)}
                      className="w-4 h-4 rounded border-0 bg-transparent cursor-pointer"
                    />
                    <span>Custom</span>
                  </label>
                </div>
              </div>
            )}

            {/* Sliders numéricos de física y duración de animación */}
            <div className="p-4 rounded-xl bg-[#120524] border border-[#9EA2E2]/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <label className="space-y-1.5 block">
                <span className="flex items-center justify-between font-mono text-[11px] text-[#9EA2E2]">
                  <span className="flex items-center gap-1.5">
                    <span>animationDuration</span>
                    {labDuration !== null && (
                      <button
                        type="button"
                        onClick={() => setLabDuration(null)}
                        className="px-1.5 py-0.5 rounded bg-[#1A0B2E] border border-[#9EA2E2]/25 text-[9px] text-[#9EA2E2] hover:text-[#FBBF24] cursor-pointer"
                      >
                        Auto
                      </button>
                    )}
                  </span>
                  <strong className="text-[#FBBF24]">
                    {labDuration === null ? `Auto (${defaultDurationForActiveAnim} ms)` : `${labDuration} ms`}
                  </strong>
                </span>
                <input
                  type="range"
                  min={200}
                  max={1600}
                  step={50}
                  value={sliderDurationValue}
                  onChange={(e) => setLabDuration(Number(e.target.value))}
                  className="w-full accent-[#FBBF24]"
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="flex items-center justify-between font-mono text-[11px] text-[#9EA2E2]">
                  <span>density</span>
                  <strong className="text-[#FBBF24]">{density.toFixed(2)}</strong>
                </span>
                <input
                  type="range"
                  min={0.3}
                  max={1.8}
                  step={0.05}
                  value={density}
                  onChange={(e) => setDensity(Number(e.target.value))}
                  className="w-full accent-[#FBBF24]"
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="flex items-center justify-between font-mono text-[11px] text-[#9EA2E2]">
                  <span>speed</span>
                  <strong className="text-[#FBBF24]">{speed.toFixed(2)}</strong>
                </span>
                <input
                  type="range"
                  min={0.1}
                  max={1.2}
                  step={0.05}
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="w-full accent-[#FBBF24]"
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="flex items-center justify-between font-mono text-[11px] text-[#9EA2E2]">
                  <span>burstStrength</span>
                  <strong className="text-[#FBBF24]">{burstStrength.toFixed(1)}</strong>
                </span>
                <input
                  type="range"
                  min={0}
                  max={2.2}
                  step={0.1}
                  value={burstStrength}
                  onChange={(e) => setBurstStrength(Number(e.target.value))}
                  className="w-full accent-[#FBBF24]"
                />
              </label>

              <label className="space-y-1.5 block">
                <span className="flex items-center justify-between font-mono text-[11px] text-[#9EA2E2]">
                  <span>fps</span>
                  <strong className="text-[#FBBF24]">{fps}</strong>
                </span>
                <input
                  type="range"
                  min={15}
                  max={60}
                  step={5}
                  value={fps}
                  onChange={(e) => setFps(Number(e.target.value))}
                  className="w-full accent-[#FBBF24]"
                />
              </label>

              <label className="flex items-center gap-2 cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  checked={strictMask}
                  onChange={(e) => setStrictMask(e.target.checked)}
                  className="h-4 w-4 accent-[#FBBF24] rounded"
                />
                <span className="font-mono text-[11px] text-[#FFF6DF]">
                  strictMask
                </span>
              </label>
            </div>

            {/* Código JSX generado dinámicamente en vivo */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#FBBF24] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Código listo para copiar (se actualiza en vivo con tus controles)
                </span>
              </div>
              <CodeBlock code={generatedLabCode} language="tsx" filename="MiMontoProtegido.tsx" />
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 7. CUÁNDO USAR Y CUÁNDO NO USAR (DO'S & DON'TS + SEGURIDAD)          */}
      {/* ==================================================================== */}
      <section className="space-y-4">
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
              <li>Ocultar facturación, ingresos y tickets al grabar videos, demos o sacar capturas de pantalla.</li>
              <li>Evitar miradas indiscretas en mostradores o recepciones donde el monitor es visible para clientes.</li>
              <li>Proteger teléfonos, CBU o emails en tablas usando <code className="text-emerald-300">maskedWidth</code> uniforme.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>
                <strong>Control de permisos (RBAC):</strong> El texto oculto sigue existiendo en el DOM/memoria del navegador. Si un rol no debe ver un dato, <strong>no lo envíes desde tu API backend</strong>.
              </li>
              <li>Claves o secretos que nunca deberían llegar al frontend del cliente.</li>
              <li>Bloques de texto de varios párrafos (para eso conviene ocultar la sección o usar un <code className="text-rose-300">Accordion</code>).</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 8. ACCESIBILIDAD, TECLADO Y MOVIMIENTO REDUCIDO                      */}
      {/* ==================================================================== */}
      <section id="ps-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Rendimiento
        </h2>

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
                <td className="p-3 font-mono text-[#FBBF24]">Tab</td>
                <td className="p-3">Enfoca cada spoiler interactivo (<code className="text-[#9EA2E2]">tabIndex=0</code>) y el botón <code className="text-[#9EA2E2]">PrivacyToggle</code> con anillo de foco visible.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Enter / Space</td>
                <td className="p-3">Revela u oculta el spoiler enfocado y actualiza <code className="text-[#9EA2E2]">aria-pressed</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Lectores de pantalla</td>
                <td className="p-3">Mientras está oculto aplica <code className="text-[#9EA2E2]">aria-hidden=&quot;true&quot;</code>, <code className="text-[#9EA2E2]">select-none</code> y <code className="text-[#9EA2E2]">pointer-events-none</code> al dato sensible.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">Dibuja un único frame estático de partículas (sin bucle ni dispersión) y reemplaza resortes por un crossfade suave de opacidad.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 9. REFERENCIA COMPLETA DE API (PROPS POR COMPONENTE)                 */}
      {/* ==================================================================== */}
      <section id="ps-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — PrivacySpoiler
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
                  <td className="p-3 font-mono text-[#FBBF24]">children</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">ReactNode</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Contenido sensible a proteger (montos, KPIs, teléfonos).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">variant</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;pill&apos; | &apos;solid&apos; | &apos;ghost&apos;</td>
                  <td className="p-3 font-mono">&apos;pill&apos;</td>
                  <td className="p-3">Estructura de la máscara: cápsula traslúcida con borde (pill → burst), bloque 100% sólido (solid → ripple) o sin fondo solo partículas (ghost → sweep).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">animation</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;burst&apos; | &apos;ripple&apos; | &apos;sweep&apos;</td>
                  <td className="p-3 font-mono">Según variant</td>
                  <td className="p-3">Atajo general para aplicar la misma animación al revelar y ocultar: dispersión clásica (burst), onda circular (ripple) o barrido horizontal (sweep).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">revealAnimation</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;burst&apos; | &apos;ripple&apos; | &apos;sweep&apos;</td>
                  <td className="p-3 font-mono">Hereda animation</td>
                  <td className="p-3">Animación específica de entrada (cuando se revela el dato).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">hideAnimation</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;burst&apos; | &apos;ripple&apos; | &apos;sweep&apos;</td>
                  <td className="p-3 font-mono">Hereda animation</td>
                  <td className="p-3">Animación específica de salida (cuando vuelve a ocultarse el dato).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">animationDuration</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number (ms)</td>
                  <td className="p-3 font-mono">460 / 700 / 650</td>
                  <td className="p-3">Velocidad / duración en milisegundos del efecto de revelado (de 120ms a 3000ms; al ocultar escala proporcionalmente).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">particleSize</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;sm&apos; | &apos;md&apos; | &apos;lg&apos; | number</td>
                  <td className="p-3 font-mono">&apos;md&apos;</td>
                  <td className="p-3">Tamaño de las partículas o multiplicador numérico (0.4 a 3).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">particleColor</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">currentColor</td>
                  <td className="p-3">Color CSS de las partículas (hex, rgb, oklch o variable CSS). Si se omite, hereda text-* de Tailwind.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">backgroundColor</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">Según variante (#241142 en solid)</td>
                  <td className="p-3">Color de fondo personalizado para la máscara (100% opaco en variant=&quot;solid&quot; o traslúcido en pill).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">density</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">1.0</td>
                  <td className="p-3">Cantidad de partículas por cada 100px² (grilla estratificada con órbitas ancladas — cero apilamientos).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">speed</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">0.35</td>
                  <td className="p-3">Velocidad base de deriva orgánica en reposo.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">burstStrength</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">1</td>
                  <td className="p-3">Fuerza del impulso radial al hacer clic (0 desactiva la dispersión).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">fps</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                  <td className="p-3 font-mono">30</td>
                  <td className="p-3">Tasa de cuadros en reposo (durante revelar/ocultar corre automáticamente a 60fps según animationDuration).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">revealed / defaultRevealed</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">undefined / false</td>
                  <td className="p-3">Control externo de visibilidad o estado inicial no controlado.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">onRevealChange</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(revealed: boolean) =&gt; void</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Callback disparado al cambiar visibilidad individual.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">revealOn</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;click&apos; | &apos;hover&apos; | &apos;none&apos;</td>
                  <td className="p-3 font-mono">&apos;click&apos;</td>
                  <td className="p-3">Interacción que revela individualmente el contenido.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">allowIndividualToggle</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Dentro de PrivacyProvider, habilita destapar solo este dato al hacer clic.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">strictMask</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">true</td>
                  <td className="p-3">Oculta el texto con opacity: 0 y user-select: none (anti-captura).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">maskedWidth</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Ancho mínimo estable (ej. &quot;10ch&quot; o &quot;110px&quot;): no delata magnitud y mantiene fijo el tamaño de la tarjeta al revelar (0 layout shift).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">borderRadius</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">Hereda rounded-lg</td>
                  <td className="p-3">Radio de borde explícito por prop (opcional; por defecto hereda clases Tailwind como rounded-full o rounded-xl).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className / ariaLabel</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales y etiqueta accesible personalizada.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Tabla 2: PrivacyProvider & usePrivacyMode */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            PrivacyProvider &amp; usePrivacyMode()
          </h3>
          <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
                <tr>
                  <th className="p-3">Prop / Retorno</th>
                  <th className="p-3">Tipo</th>
                  <th className="p-3">Por Defecto</th>
                  <th className="p-3">Descripción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">defaultRevealed</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Estado inicial cuando no existe valor guardado en localStorage.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">storageKey</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clave opcional de localStorage (ej. &quot;fireseed:privacy-mode&quot;).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">usePrivacyMode()</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">{'{ isRevealed, setRevealed, toggle }'}</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Lee o cambia el estado global y resetea todos los overrides individuales. Lanza un <code className="text-[#9EA2E2]">Error</code> si se invoca fuera de <code className="text-[#9EA2E2]">&lt;PrivacyProvider /&gt;</code>.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Tabla 3: PrivacyToggle */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            PrivacyToggle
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
                  <td className="p-3 font-mono text-[#FBBF24]">revealed / onToggle</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean / () =&gt; void</td>
                  <td className="p-3 font-mono">Contexto</td>
                  <td className="p-3">Permite controlar el botón manualmente sin PrivacyProvider.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">variant</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;icon&apos; | &apos;pill&apos; | &apos;ghost&apos;</td>
                  <td className="p-3 font-mono">&apos;pill&apos;</td>
                  <td className="p-3">Estilo visual del botón ojito para cabeceras o barras de herramientas.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">size</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">&apos;sm&apos; | &apos;md&apos;</td>
                  <td className="p-3 font-mono">&apos;md&apos;</td>
                  <td className="p-3">Tamaño compacto o estándar.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">labelHidden / labelVisible</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">&apos;Mostrar montos&apos; / &apos;Ocultar montos&apos;</td>
                  <td className="p-3">Texto visible y aria-label según el estado actual.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases utilitarias adicionales de Tailwind.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Tipos TypeScript Exportados */}
        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <p className="text-xs text-[#FFF6DF]/75">
            Si creás tus propios wrappers o tarjetas financieras tipadas, podés importar directamente todas las interfaces desde la raíz del paquete:
          </p>
          <CodeBlock code={codigoTipos} language="tsx" filename="TypesImport.ts" />
        </div>
      </section>
    </div>
  );
}
