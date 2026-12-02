/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import {
  PrivacyProvider,
  PrivacySpoiler,
  PrivacyToggle,
  usePrivacyMode
} from '../components/PrivacySpoiler';
import { Callout } from '../components/Callout';
import { Badge } from '../components/Badge';
import { ComponentPlayground } from './ComponentPlayground';
import {
  Eye,
  Lock,
  ShieldCheck,
  Sparkles,
  Sun,
  Moon,
  SlidersHorizontal
} from 'lucide-react';

const codigoDashboard = `import {
  PrivacyProvider,
  PrivacyToggle,
  PrivacySpoiler
} from 'fireseed-ui';

export function EstadisticasDashboard() {
  return (
    <PrivacyProvider storageKey="fireseed:stats-privacy" defaultRevealed={false}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold">Estadísticas del Mes</h2>
        <PrivacyToggle
          variant="pill"
          labelHidden="Mostrar montos"
          labelVisible="Ocultar montos"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20">
          <span className="text-xs text-[#9EA2E2]">Facturación del Mes</span>
          <div className="text-2xl font-extrabold text-[#FBBF24] mt-1">
            <PrivacySpoiler maskedWidth="10ch">$ 1.840.000</PrivacySpoiler>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20">
          <span className="text-xs text-[#9EA2E2]">Ticket Promedio</span>
          <div className="text-2xl font-extrabold text-[#FFF6DF] mt-1">
            <PrivacySpoiler maskedWidth="8ch">$ 55.000</PrivacySpoiler>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20">
          <span className="text-xs text-[#9EA2E2]">Margen Neto</span>
          <div className="text-2xl font-extrabold text-emerald-400 mt-1">
            <PrivacySpoiler maskedWidth="8ch">68,4 %</PrivacySpoiler>
          </div>
        </div>
      </div>
    </PrivacyProvider>
  );
}`;

const codigoTemas = `import { PrivacySpoiler } from 'fireseed-ui';

// Se adapta automáticamente a modo claro, modo oscuro o colores personalizados
<div className="bg-white text-slate-900 p-4 rounded-xl">
  <PrivacySpoiler maskedWidth="10ch">$ 14.850.000</PrivacySpoiler>
</div>

<div className="bg-[#120524] text-[#FBBF24] p-4 rounded-xl">
  <PrivacySpoiler maskedWidth="10ch" particleColor="#FBBF24">
    $ 85.000
  </PrivacySpoiler>
</div>`;

const codigoInteracciones = `import { PrivacySpoiler } from 'fireseed-ui';

{/* Clic individual (default) */}
<PrivacySpoiler revealOn="click">$ 420.000</PrivacySpoiler>

{/* Revelar al pasar el mouse o enfocar */}
<PrivacySpoiler revealOn="hover">CBU 000000310004829104</PrivacySpoiler>

{/* Solo lectura/control externo (sin clic individual) */}
<PrivacySpoiler revealOn="none" revealed={false}>
  Secreto corporativo
</PrivacySpoiler>`;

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
        {/* Header del Dashboard con las 3 variantes de PrivacyToggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#9EA2E2]/15">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="text-base sm:text-lg font-bold text-[#FFF6DF]">
                Panel Financiero — Violett Pilates
              </h3>
              <DashboardStatusPill />
            </div>
            <p className="text-xs text-[#9EA2E2]/80">
              Tocá el botón global para sincronizar todo o hacé clic sobre cualquier monto individual para espiar solo ese dato.
            </p>
          </div>

          <div className="flex items-center gap-2">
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

        {/* 4 KPI Cards (4 spoilers) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#FBBF24]/25 space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#9EA2E2]/75">
              Facturación Mes
            </span>
            <div className="text-xl font-extrabold text-[#FBBF24]">
              <PrivacySpoiler maskedWidth="10ch" className="px-1.5 py-0.5">
                $ 1.840.000
              </PrivacySpoiler>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#9EA2E2]/75">
              Ticket Promedio
            </span>
            <div className="text-xl font-extrabold text-[#FFF6DF]">
              <PrivacySpoiler maskedWidth="8ch" className="px-1.5 py-0.5">
                $ 55.000
              </PrivacySpoiler>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20 space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#9EA2E2]/75">
              Señas Mercado Pago
            </span>
            <div className="text-xl font-extrabold text-sky-300">
              <PrivacySpoiler maskedWidth="9ch" className="px-1.5 py-0.5">
                $ 492.000
              </PrivacySpoiler>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#1A0B2E] border border-emerald-500/25 space-y-1">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#9EA2E2]/75">
              Margen Neto
            </span>
            <div className="text-xl font-extrabold text-emerald-400">
              <PrivacySpoiler maskedWidth="7ch" className="px-1.5 py-0.5">
                68,4 %
              </PrivacySpoiler>
            </div>
          </div>
        </div>

        {/* Tabla con 12 spoilers adicionales (16 en pantalla simultáneos para validar FPS) */}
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
                    <PrivacySpoiler maskedWidth="15ch" className="px-1.5 py-0.5">
                      {tx.phone}
                    </PrivacySpoiler>
                  </td>
                  <td className="px-3.5 py-2.5 text-right font-mono font-bold text-[#FBBF24]">
                    <PrivacySpoiler maskedWidth="9ch" className="px-1.5 py-0.5 justify-end">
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

export function PrivacySpoilerDocs() {
  const [density, setDensity] = useState(0.18);
  const [speed, setSpeed] = useState(0.35);
  const [fps, setFps] = useState(30);
  const [strictMask, setStrictMask] = useState(true);

  return (
    <div className="max-w-4xl space-y-12 pb-20 text-[#FFF6DF]">
      {/* Encabezado */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
          <Lock className="w-3.5 h-3.5" />
          MOLÉCULA • PRIVACIDAD ANTI-CAPTURA (CANVAS 2D)
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          PrivacySpoiler
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Sistema completo de ocultamiento de datos sensibles (facturación, ingresos, KPIs, teléfonos) inspirado en el efecto <em>Spoiler</em> de Telegram e <em>Invisible Ink</em> de Apple. Construido con <strong>HTML5 Canvas 2D</strong> y cero dependencias externas: nítido en Retina/HiDPI, 100% compatible con Safari/Firefox/Chrome y con <strong>0% de consumo de CPU ocioso</strong>.
        </p>
      </div>

      <hr className="border-[#9EA2E2]/15" />

      <Callout variant="glow">
        <div className="space-y-2 text-xs leading-relaxed text-[#FFF6DF]/85">
          <p className="font-semibold text-sm text-[#FBBF24] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Pensado para Demos, Capturas y Multi-Tenant
          </p>
          <p>
            Incluye <strong>3 piezas complementarias</strong>: <code className="text-[#FBBF24]">PrivacySpoiler</code> (nube de partículas), <code className="text-[#FBBF24]">PrivacyProvider</code> + <code className="text-[#FBBF24]">usePrivacyMode</code> (control global con persistencia opcional en <code className="text-[#9EA2E2]">localStorage</code> y reseteo de overrides) y <code className="text-[#FBBF24]">PrivacyToggle</code> (botón ojito listo para cabeceras). Respeta <code className="text-[#9EA2E2]">prefers-reduced-motion</code> y pausa el canvas fuera del viewport o en pestañas inactivas.
          </p>
        </div>
      </Callout>

      {/* Demo 1: Dashboard Real */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          1. Modo Privacidad Global + Override Individual
        </h2>
        <ComponentPlayground
          title="Dashboard con 16 Spoilers Simultáneos"
          description="Probá el botón global (pill, icon o ghost) o hacé clic en un KPI individual para destaparlo sin exponer el resto. Al tocar el botón global, todos vuelven a sincronizarse."
          code={codigoDashboard}
          filename="EstadisticasDashboard.tsx"
          previewClassName="p-4 sm:p-6 bg-[#0B0217]"
        >
          <DashboardLiveDemo />
        </ComponentPlayground>
      </div>

      {/* Demo 2: Modo Claro, Modo Oscuro & maskedWidth */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          2. Adaptación Automática de Tema &amp; <code className="text-[#FBBF24] text-xl">maskedWidth</code>
        </h2>
        <ComponentPlayground
          title="Modo Claro, Modo Oscuro y Ancho Uniforme Anti-Filtración"
          description="Sin pasar particleColor, las partículas heredan automáticamente currentColor. Con maskedWidth='11ch', una cifra chica ($ 85.000) y una grande ($ 14.850.000) ocupan el mismo bloque al estar ocultas."
          code={codigoTemas}
          filename="PrivacyThemesDemo.tsx"
          previewClassName="p-5 sm:p-8 bg-[#0B0217]"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            {/* Superficie Modo Claro */}
            <div className="rounded-2xl bg-[#FAF8F5] text-[#1E1033] p-5 border border-black/10 space-y-4 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#5B21B6]">
                  <Sun className="w-3.5 h-3.5" /> Modo Claro
                </span>
                <span className="text-[10px] font-mono text-slate-500">hereda currentColor</span>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Ingreso mensual:</span>
                  <strong className="text-lg font-extrabold text-[#1E1033]">
                    <PrivacySpoiler maskedWidth="11ch" className="px-2 py-0.5 justify-end">
                      $ 14.850.000
                    </PrivacySpoiler>
                  </strong>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Caja chica:</span>
                  <strong className="text-lg font-extrabold text-[#5B21B6]">
                    <PrivacySpoiler maskedWidth="11ch" className="px-2 py-0.5 justify-end">
                      $ 85.000
                    </PrivacySpoiler>
                  </strong>
                </div>
              </div>
            </div>

            {/* Superficie Modo Oscuro */}
            <div className="rounded-2xl bg-[#120524] text-[#FFF6DF] p-5 border border-[#FBBF24]/25 space-y-4 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#FBBF24]">
                  <Moon className="w-3.5 h-3.5" /> Modo Oscuro &amp; Tokens
                </span>
                <span className="text-[10px] font-mono text-[#9EA2E2]/70">particleColor custom</span>
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#9EA2E2]">Oro Solar:</span>
                  <strong className="text-lg font-extrabold text-[#FBBF24]">
                    <PrivacySpoiler
                      maskedWidth="11ch"
                      particleColor="#FBBF24"
                      className="px-2 py-0.5 justify-end"
                    >
                      $ 14.850.000
                    </PrivacySpoiler>
                  </strong>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#9EA2E2]">Esmeralda:</span>
                  <strong className="text-lg font-extrabold text-emerald-400">
                    <PrivacySpoiler
                      maskedWidth="11ch"
                      particleColor="#34D399"
                      className="px-2 py-0.5 justify-end"
                    >
                      $ 85.000
                    </PrivacySpoiler>
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </ComponentPlayground>
      </div>

      {/* Demo 3: Modos de Interacción y Laboratorio */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          3. Modos de Interacción &amp; Laboratorio de Física
        </h2>
        <ComponentPlayground
          title="Click, Hover, Bloqueado y Calibración de Partículas"
          description="Ajustá densidad, velocidad orgánica y FPS en vivo para adaptar la textura visual a tu marca."
          code={codigoInteracciones}
          filename="PrivacyInteractionsDemo.tsx"
          previewClassName="p-5 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/20 space-y-2">
                <span className="text-[11px] font-mono text-[#FBBF24] flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" /> revealOn="click"
                </span>
                <div className="text-lg font-bold text-[#FFF6DF]">
                  <PrivacySpoiler
                    revealOn="click"
                    density={density}
                    speed={speed}
                    fps={fps}
                    strictMask={strictMask}
                    className="px-2 py-0.5"
                  >
                    $ 420.000
                  </PrivacySpoiler>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/20 space-y-2">
                <span className="text-[11px] font-mono text-sky-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> revealOn="hover"
                </span>
                <div className="text-sm font-mono font-bold text-[#FFF6DF]">
                  <PrivacySpoiler
                    revealOn="hover"
                    density={density}
                    speed={speed}
                    fps={fps}
                    strictMask={strictMask}
                    className="px-2 py-1"
                  >
                    VIOLETT.PILATES.MP
                  </PrivacySpoiler>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#1A0B2E] border border-[#9EA2E2]/20 space-y-2">
                <span className="text-[11px] font-mono text-rose-300 flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" /> revealOn="none"
                </span>
                <div className="text-sm font-mono font-bold text-[#FFF6DF]">
                  <PrivacySpoiler
                    revealOn="none"
                    revealed={false}
                    density={density}
                    speed={speed}
                    fps={fps}
                    strictMask={strictMask}
                    className="px-2 py-1"
                  >
                    Solo control externo
                  </PrivacySpoiler>
                </div>
              </div>
            </div>

            {/* Controles en vivo */}
            <div className="p-4 rounded-xl bg-[#120524] border border-[#9EA2E2]/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <label className="space-y-1.5 block">
                <span className="flex items-center justify-between font-mono text-[11px] text-[#9EA2E2]">
                  <span className="inline-flex items-center gap-1">
                    <SlidersHorizontal className="w-3 h-3 text-[#FBBF24]" /> density
                  </span>
                  <strong className="text-[#FBBF24]">{density.toFixed(2)}</strong>
                </span>
                <input
                  type="range"
                  min={0.08}
                  max={0.4}
                  step={0.02}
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
                  max={1.0}
                  step={0.05}
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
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

              <label className="flex items-center gap-2.5 cursor-pointer select-none pt-1">
                <input
                  type="checkbox"
                  checked={strictMask}
                  onChange={(e) => setStrictMask(e.target.checked)}
                  className="h-4 w-4 accent-[#FBBF24] rounded"
                />
                <span className="font-mono text-[11px] text-[#FFF6DF]">
                  strictMask ({strictMask ? 'opacity 0' : 'blur suave'})
                </span>
              </label>
            </div>
          </div>
        </ComponentPlayground>
      </div>

      {/* Referencia de API: PrivacySpoiler */}
      <div className="space-y-4 pt-4">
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
                <td className="p-3">Contenido sensible a proteger (ej. montos, KPIs, teléfonos).</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">revealed</td>
                <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                <td className="p-3 font-mono">undefined</td>
                <td className="p-3">Modo controlado. Si se omite, lee PrivacyProvider o estado interno.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">defaultRevealed</td>
                <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                <td className="p-3 font-mono">false</td>
                <td className="p-3">Estado inicial en modo no controlado (oculto por seguridad).</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">revealOn</td>
                <td className="p-3 font-mono text-[#9EA2E2]">'click' | 'hover' | 'none'</td>
                <td className="p-3 font-mono">'click'</td>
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
                <td className="p-3">Oculta el texto real con opacity: 0 y user-select: none (anti-captura).</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">maskedWidth</td>
                <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                <td className="p-3 font-mono">undefined</td>
                <td className="p-3">Ancho mínimo al estar oculto (ej. "9ch" o "110px") para no delatar magnitud.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">particleColor</td>
                <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                <td className="p-3 font-mono">currentColor</td>
                <td className="p-3">Color CSS de las partículas. Si se omite, se adapta al tema activo.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">density / speed / fps</td>
                <td className="p-3 font-mono text-[#9EA2E2]">number</td>
                <td className="p-3 font-mono">0.18 / 0.35 / 30</td>
                <td className="p-3">Densidad por 100px², velocidad de deriva y tasa de cuadros objetivo.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">borderRadius</td>
                <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                <td className="p-3 font-mono">'0.5rem'</td>
                <td className="p-3">Radio de borde del contenedor de partículas.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">onRevealChange</td>
                <td className="p-3 font-mono text-[#9EA2E2]">(revealed: boolean) =&gt; void</td>
                <td className="p-3 font-mono">undefined</td>
                <td className="p-3">Callback disparado al cambiar visibilidad individual.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Referencia de API: PrivacyProvider y PrivacyToggle */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          PrivacyProvider, usePrivacyMode &amp; PrivacyToggle
        </h2>
        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Componente / Prop</th>
                <th className="p-3">Tipo</th>
                <th className="p-3">Por Defecto</th>
                <th className="p-3">Descripción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">PrivacyProvider.storageKey</td>
                <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                <td className="p-3 font-mono">undefined</td>
                <td className="p-3">Clave opcional de localStorage para persistir la preferencia del usuario.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">PrivacyProvider.defaultRevealed</td>
                <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                <td className="p-3 font-mono">false</td>
                <td className="p-3">Estado inicial cuando no existe valor previo en localStorage.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">usePrivacyMode()</td>
                <td className="p-3 font-mono text-[#9EA2E2]">{'{ isRevealed, setRevealed, toggle }'}</td>
                <td className="p-3 font-mono">—</td>
                <td className="p-3">Hook para leer o disparar el modo privacidad global (resetea overrides individuales).</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">PrivacyToggle.variant</td>
                <td className="p-3 font-mono text-[#9EA2E2]">'icon' | 'pill' | 'ghost'</td>
                <td className="p-3 font-mono">'pill'</td>
                <td className="p-3">Estilo del botón ojito para barras de herramientas o cabeceras.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">PrivacyToggle.size</td>
                <td className="p-3 font-mono text-[#9EA2E2]">'sm' | 'md'</td>
                <td className="p-3 font-mono">'md'</td>
                <td className="p-3">Tamaño del botón ojito.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">PrivacyToggle.labelHidden / labelVisible</td>
                <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                <td className="p-3 font-mono">'Mostrar montos' / 'Ocultar montos'</td>
                <td className="p-3">Etiquetas accesibles y visibles según el estado actual.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
