/* Developed by FireSeed - Fueling Innovation */
import { useState } from 'react';
import { PasswordRequirements, type PasswordRule } from '../components/PasswordRequirements';
import { InputField } from '../components/InputField';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { CodeBlock } from '../components/CodeBlock/CodeBlock';
import { ComponentPlayground } from './ComponentPlayground';
import {
  CheckCircle2,
  KeyRound,
  Keyboard,
  Layers,
  Lock,
  Moon,
  Rocket,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sun,
  Wind,
  XCircle
} from 'lucide-react';

// ==============================================================================
// SNIPPETS COPIABLES DE INTEGRACIÓN (100% COMPATIBLES CON fireseed-ui)
// ==============================================================================

const codigoInstalacion = `# Incluye peerDependencies requeridas por la expansión animada (Framer Motion) e íconos:
npm install fireseed-ui framer-motion lucide-react

# Si tu proyecto ya tiene framer-motion y lucide-react instalados:
npm install fireseed-ui`;

const codigoQuickStart = `// 1. En el punto de entrada de tu app (main.tsx / App.tsx), importá los estilos una sola vez:
import 'fireseed-ui/style.css';

// 2. Conectá PasswordRequirements al input de contraseña:
import { useState } from 'react';
import { InputField, PasswordRequirements } from 'fireseed-ui';

export function NuevaContrasena() {
  const [password, setPassword] = useState('FireSeed');
  const [focused, setFocused] = useState(false);

  return (
    <div className="max-w-sm space-y-2">
      <InputField
        label="Nueva contraseña"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Ej. FireSeed2026!"
      />

      {/* Se muestra al enfocar (isFocused) o cuando password tiene caracteres */}
      <PasswordRequirements password={password} isFocused={focused} />
    </div>
  );
}`;

const codigoVariantes = `import { useState } from 'react';
import { PasswordRequirements, type PasswordRule } from 'fireseed-ui';

const reglasCorporativas: PasswordRule[] = [
  { id: 'len', label: 'Mínimo 12 caracteres', test: (p) => p.length >= 12 },
  { id: 'upper', label: 'Al menos una mayúscula', test: (p) => /[A-Z]/.test(p) },
  { id: 'no-space', label: 'Sin espacios en blanco', test: (p) => p.length > 0 && !/\\s/.test(p) }
];

export function ReglasPersonalizadas() {
  const [pwd] = useState('FireSeed2026!');
  const [confirm] = useState('FireSeed2026');

  return (
    <div className="space-y-4">
      {/* Reglas por defecto + indicador de coincidencia */}
      <PasswordRequirements
        password={pwd}
        passwordConfirm={confirm}
        showConfirm
        isFocused
      />

      {/* Reglas de dominio personalizadas vía prop rules */}
      <PasswordRequirements
        password={pwd}
        rules={reglasCorporativas}
        isFocused
      />
    </div>
  );
}`;

const codigoTailwind = `import { PasswordRequirements } from 'fireseed-ui';

export function PasswordRequirementsTailwind() {
  return (
    <PasswordRequirements
      password="FireSeed2026!"
      passwordConfirm="FireSeed2026!"
      showConfirm
      isFocused
      className="bg-[#1A0B2E] border-[#FBBF24]/30 rounded-2xl p-4 shadow-xl"
    />
  );
}`;

const codigoIntegracion = `import { useState } from 'react';
import { InputField, PasswordRequirements, Button, type PasswordRule } from 'fireseed-ui';
import { Lock, ShieldCheck } from 'lucide-react';

const REGLAS: PasswordRule[] = [
  { id: 'length', label: 'Mínimo 8 caracteres', test: (p) => p.length >= 8 },
  { id: 'uppercase', label: 'Al menos una mayúscula', test: (p) => /[A-Z]/.test(p) },
  { id: 'number', label: 'Al menos un número', test: (p) => /[0-9]/.test(p) },
  { id: 'special', label: 'Carácter especial (!@#$...)', test: (p) => /[^A-Za-z0-9]/.test(p) }
];

export function RegistroSeguro() {
  const [pwd, setPwd] = useState('');
  const [confirm, setConfirm] = useState('');
  const [focused, setFocused] = useState(false);
  const [saved, setSaved] = useState(false);

  const allValid =
    REGLAS.every((rule) => rule.test(pwd)) && pwd.length > 0 && pwd === confirm;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (allValid) setSaved(true);
      }}
      className="space-y-3 max-w-sm"
    >
      <InputField
        label="Contraseña"
        type="password"
        value={pwd}
        onChange={(e) => {
          setPwd(e.target.value);
          setSaved(false);
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        leftIcon={<Lock className="w-4 h-4" />}
        placeholder="Probá: FireSeed2026!"
      />

      <InputField
        label="Confirmar contraseña"
        type="password"
        value={confirm}
        onChange={(e) => {
          setConfirm(e.target.value);
          setSaved(false);
        }}
        leftIcon={<ShieldCheck className="w-4 h-4" />}
        placeholder="Repetí tu contraseña"
      />

      <PasswordRequirements
        password={pwd}
        passwordConfirm={confirm}
        isFocused={focused}
        showConfirm
        rules={REGLAS}
      />

      <Button type="submit" variant="solid" size="sm" disabled={!allValid} className="w-full">
        Crear cuenta segura
      </Button>

      {saved && (
        <p className="text-xs text-emerald-400">Contraseña válida lista para enviar al backend.</p>
      )}
    </form>
  );
}`;

const codigoTipos = `import type {
  PasswordRequirementsProps,
  PasswordRule  // { id: string; label: string; test: (password: string) => boolean }
} from 'fireseed-ui';`;

const QUICK_NAV_ITEMS = [
  { id: 'pr-quickstart', label: 'Quick Start' },
  { id: 'pr-variantes', label: 'Reglas y Temas' },
  { id: 'pr-tailwind', label: 'Tailwind CSS' },
  { id: 'pr-integracion', label: 'Registro Completo' },
  { id: 'pr-uso', label: 'Cuándo Usar' },
  { id: 'pr-a11y', label: 'Accesibilidad' },
  { id: 'pr-api', label: 'API y Tipos' }
] as const;

const REGLAS_CORPORATIVAS: PasswordRule[] = [
  { id: 'len', label: 'Mínimo 12 caracteres', test: (p) => p.length >= 12 },
  { id: 'upper', label: 'Al menos una mayúscula', test: (p) => /[A-Z]/.test(p) },
  { id: 'no-space', label: 'Sin espacios en blanco', test: (p) => p.length > 0 && !/\s/.test(p) }
];

const REGLAS_REGISTRO: PasswordRule[] = [
  { id: 'length', label: 'Mínimo 8 caracteres', test: (p) => p.length >= 8 },
  { id: 'uppercase', label: 'Al menos una mayúscula', test: (p) => /[A-Z]/.test(p) },
  { id: 'number', label: 'Al menos un número', test: (p) => /[0-9]/.test(p) },
  { id: 'special', label: 'Carácter especial (!@#$...)', test: (p) => /[^A-Za-z0-9]/.test(p) }
];

export function PasswordRequirementsDocs() {
  const [heroPwd, setHeroPwd] = useState('FireSeed');
  const [heroFocused, setHeroFocused] = useState(false);

  const [formPwd, setFormPwd] = useState('');
  const [formConfirm, setFormConfirm] = useState('');
  const [formFocused, setFormFocused] = useState(false);
  const [formSaved, setFormSaved] = useState(false);

  const allValid =
    REGLAS_REGISTRO.every((rule) => rule.test(formPwd)) &&
    formPwd.length > 0 &&
    formPwd === formConfirm;

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="max-w-4xl space-y-14 pb-20 text-[#FFF6DF]">
      {/* 1. ENCABEZADO + BARRA EN ESTA PÁGINA */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FBBF24]/10 border border-[#FBBF24]/30 text-xs font-mono font-medium text-[#FBBF24]">
            <KeyRound className="w-3.5 h-3.5" />
            MOLÉCULA • VALIDACIÓN DE SEGURIDAD
          </div>
          <Badge variant="success" size="sm" className="font-mono text-[10px]">
            ESTABLE
          </Badge>
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
          PasswordRequirements
        </h1>
        <p className="text-lg text-[#FFF6DF]/75 leading-relaxed font-sans">
          Checklist interactivo en tiempo real que evalúa reglas de fortaleza de contraseña y confirmación (<code className="text-[#FBBF24]">showConfirm</code>), con aparición animada vía Framer Motion cuando el campo recibe foco o texto.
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
        description="Agregá un número y un símbolo (ej. FireSeed2026!) para ver cómo se completan las 4 reglas en tiempo real."
        code={codigoQuickStart}
        filename="NuevaContrasena.tsx"
        previewClassName="p-8 sm:p-10 bg-[#0B0217]"
      >
        <div className="w-full max-w-sm space-y-2">
          <InputField
            label="Nueva contraseña"
            type="password"
            value={heroPwd}
            onChange={(e) => setHeroPwd(e.target.value)}
            onFocus={() => setHeroFocused(true)}
            onBlur={() => setHeroFocused(false)}
            placeholder="Ej. FireSeed2026!"
          />
          <PasswordRequirements password={heroPwd} isFocused={heroFocused} />
        </div>
      </ComponentPlayground>

      {/* 3. INSTALACIÓN & QUICK START */}
      <section id="pr-quickstart" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Rocket className="w-5 h-5 text-[#FBBF24]" />
            Instalación y Quick Start
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            El panel se oculta automáticamente (<code className="text-[#9EA2E2]">return null</code>) cuando <code className="text-[#FBBF24]">password</code> está vacío y <code className="text-[#FBBF24]">isFocused</code> es <code className="text-[#9EA2E2]">false</code>; conectalo a <code className="text-[#9EA2E2]">onFocus</code> / <code className="text-[#9EA2E2]">onBlur</code> para mostrarlo al entrar al input.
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
            Paso 2 — Importá los estilos y conectá tu input
          </p>
          <CodeBlock code={codigoQuickStart} language="tsx" filename="NuevaContrasena.tsx" />
        </div>
      </section>

      {/* 4. VARIANTES, REGLAS CUSTOM Y SUPERFICIES */}
      <section id="pr-variantes" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Layers className="w-5 h-5 text-[#FBBF24]" />
            Reglas Personalizadas, Confirmación y Superficies
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Activá <code className="text-[#FBBF24]">showConfirm</code> para validar coincidencia con un segundo campo, o sobreescribí las 4 reglas por defecto pasando tu propio arreglo <code className="text-[#9EA2E2]">rules</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Confirmación + Reglas Custom + Contraste Claro"
          description="Comparativa entre reglas por defecto con confirmación fallida, reglas corporativas y tarjeta contrastada sobre fondo claro."
          code={codigoVariantes}
          filename="ReglasPersonalizadas.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#120524] p-5 border border-[#FBBF24]/25 space-y-2">
                <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#FBBF24]">
                    <Moon className="w-3.5 h-3.5" /> Con Confirmación
                  </span>
                  <span className="text-[10px] font-mono text-[#9EA2E2]/70">showConfirm=true</span>
                </div>
                <PasswordRequirements
                  password="FireSeed2026!"
                  passwordConfirm="FireSeed2026"
                  showConfirm
                  isFocused
                />
              </div>

              <div className="rounded-2xl bg-[#120524] p-5 border border-[#9EA2E2]/25 space-y-2">
                <div className="flex items-center justify-between border-b border-[#9EA2E2]/15 pb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#9EA2E2]">
                    <ShieldCheck className="w-3.5 h-3.5" /> Reglas Custom
                  </span>
                  <span className="text-[10px] font-mono text-[#9EA2E2]/70">rules=&#123;[...]&#125;</span>
                </div>
                <PasswordRequirements
                  password="FireSeed2026!"
                  rules={REGLAS_CORPORATIVAS}
                  isFocused
                />
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFF6DF] p-5 border border-[#120524]/15 space-y-2">
              <div className="flex items-center justify-between border-b border-[#120524]/10 pb-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#120524]">
                  <Sun className="w-3.5 h-3.5" /> Sobre Superficie Clara (Panel Oscuro)
                </span>
                <span className="text-[10px] font-mono text-[#120524]/60">bg-[#120524] shadow-lg</span>
              </div>
              <PasswordRequirements
                password="FireSeed2026!"
                passwordConfirm="FireSeed2026!"
                showConfirm
                isFocused
                className="bg-[#120524] border-[#241142] shadow-lg"
              />
            </div>
          </div>
        </ComponentPlayground>
      </section>

      {/* 5. ESTILIZADO CON TAILWIND CSS */}
      <section id="pr-tailwind" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <Wind className="w-5 h-5 text-[#FBBF24]" />
            Estilizado con Tailwind CSS
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Sobreescribí fondo, radio de borde, padding o sombras del contenedor animado usando <code className="text-[#9EA2E2]">className</code> con <code className="text-[#9EA2E2]">tailwind-merge</code>.
          </p>
        </div>

        <ComponentPlayground
          title="Panel Editorial con Borde Dorado"
          description="Personalización directa del contenedor manteniendo las transiciones de altura intactas."
          code={codigoTailwind}
          filename="PasswordRequirementsTailwind.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <div className="w-full max-w-md">
            <PasswordRequirements
              password="FireSeed2026!"
              passwordConfirm="FireSeed2026!"
              showConfirm
              isFocused
              className="bg-[#1A0B2E] border-[#FBBF24]/30 rounded-2xl p-4 shadow-xl"
            />
          </div>
        </ComponentPlayground>
      </section>

      {/* 6. INTEGRACIÓN REAL */}
      <section id="pr-integracion" className="space-y-5 scroll-mt-24">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-[#FBBF24]" />
            Integración Real: Formulario de Registro Seguro
          </h2>
          <p className="text-sm text-[#FFF6DF]/75">
            Compartí el mismo arreglo <code className="text-[#FBBF24]">REGLAS</code> entre <code className="text-[#9EA2E2]">PasswordRequirements</code> y la lógica de habilitación del botón <strong>Crear cuenta segura</strong> para tener una única fuente de verdad.
          </p>
        </div>

        <ComponentPlayground
          title="Registro con Foco, Confirmación y Submit Bloqueado"
          description="Hacé foco en el campo de contraseña y probá escribir FireSeed2026! en ambos inputs."
          code={codigoIntegracion}
          filename="RegistroSeguro.tsx"
          previewClassName="p-6 sm:p-8 bg-[#0B0217]"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (allValid) setFormSaved(true);
            }}
            className="w-full max-w-sm space-y-3 p-5 rounded-2xl bg-[#1A0B2E] border border-[#9EA2E2]/20"
          >
            <InputField
              label="Contraseña"
              type="password"
              value={formPwd}
              onChange={(e) => {
                setFormPwd(e.target.value);
                setFormSaved(false);
              }}
              onFocus={() => setFormFocused(true)}
              onBlur={() => setFormFocused(false)}
              leftIcon={<Lock className="w-4 h-4" />}
              placeholder="Probá: FireSeed2026!"
            />

            <InputField
              label="Confirmar contraseña"
              type="password"
              value={formConfirm}
              onChange={(e) => {
                setFormConfirm(e.target.value);
                setFormSaved(false);
              }}
              leftIcon={<ShieldCheck className="w-4 h-4" />}
              placeholder="Repetí tu contraseña"
            />

            <PasswordRequirements
              password={formPwd}
              passwordConfirm={formConfirm}
              isFocused={formFocused}
              showConfirm
              rules={REGLAS_REGISTRO}
            />

            <Button type="submit" variant="solid" size="sm" disabled={!allValid} className="w-full">
              Crear cuenta segura
            </Button>

            {formSaved && (
              <p className="text-xs text-emerald-400 font-medium">
                Contraseña válida lista para enviar al backend.
              </p>
            )}
          </form>
        </ComponentPlayground>
      </section>

      {/* 7. DO'S & DON'TS + ACCESIBILIDAD */}
      <section id="pr-uso" className="space-y-4 scroll-mt-24">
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
              <li>Pantallas de registro, activación de cuenta y restablecimiento de contraseña.</li>
              <li>Comunicar reglas de complejidad antes de que el usuario presione Enviar.</li>
              <li>Validar coincidencia en tiempo real junto a un segundo input con <code className="text-emerald-300">showConfirm</code>.</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-rose-500/[0.06] border border-rose-500/30 space-y-3">
            <h3 className="font-mono font-bold text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> No usar para
            </h3>
            <ul className="space-y-2 text-[#FFF6DF]/85 list-disc pl-4">
              <li>
                <strong>Seguridad exclusiva en frontend:</strong> Esta validación mejora la UX pero <strong>nunca reemplaza</strong> la política de contraseñas y hashing seguro en tu backend.
              </li>
              <li>Formularios de inicio de sesión (login), donde revelar reglas de complejidad ayuda a atacantes a enumerar formatos.</li>
              <li>Validación de emails, teléfonos o DNI (usá el prop <code className="text-rose-300">error</code> de <code className="text-rose-300">InputField</code>).</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="pr-a11y" className="space-y-4 scroll-mt-24">
        <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif] flex items-center gap-2">
          <Keyboard className="w-5 h-5 text-[#FBBF24]" />
          Accesibilidad, Teclado y Movimiento Reducido
        </h2>

        <div className="overflow-x-auto rounded-xl border border-[#9EA2E2]/20 bg-[#120524]/60">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#241142] text-[#FBBF24] uppercase tracking-wider font-mono text-[10px]">
              <tr>
                <th className="p-3">Aspecto / Comportamiento</th>
                <th className="p-3">Detalle de Implementación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#9EA2E2]/15 text-[#FFF6DF]/85">
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Doble Señal Visual</td>
                <td className="p-3">Cada requisito combina cambio de color (gris → esmeralda) con cambio de ícono (<code className="text-[#9EA2E2]">•</code> → <code className="text-[#9EA2E2]">Check</code>; <code className="text-[#9EA2E2]">X</code> → <code className="text-[#9EA2E2]">Check</code> en confirmación).</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">Asociación con el Input</td>
                <td className="p-3">Recomendamos envolver el panel con un <code className="text-[#9EA2E2]">id</code> + <code className="text-[#9EA2E2]">aria-live=&quot;polite&quot;</code> y referenciarlo desde el input mediante <code className="text-[#9EA2E2]">aria-describedby</code>.</td>
              </tr>
              <tr>
                <td className="p-3 font-mono text-[#FBBF24]">prefers-reduced-motion</td>
                <td className="p-3">La expansión vertical (<code className="text-[#9EA2E2]">0.2s</code>) corre con Framer Motion; usá <code className="text-[#9EA2E2]">&lt;MotionConfig reducedMotion=&quot;user&quot;&gt;</code> en la raíz de tu app para desactivar la animación de altura.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 8. REFERENCIA COMPLETA DE API + TIPOS EXPORTADOS */}
      <section id="pr-api" className="space-y-8 scroll-mt-24">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Referencia de API — PasswordRequirements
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
                  <td className="p-3 font-mono text-[#FBBF24]">password</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Valor actual de la contraseña evaluado en vivo contra cada regla.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">passwordConfirm</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Texto del campo de confirmación; la fila inferior aparece cuando <code className="text-[#9EA2E2]">showConfirm</code> es <code className="text-[#9EA2E2]">true</code> y tiene al menos 1 carácter.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">isFocused</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Muestra el panel incluso cuando <code className="text-[#9EA2E2]">password</code> está vacío (si ambos son falsos, el componente retorna <code className="text-[#9EA2E2]">null</code>).</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">showConfirm</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">boolean</td>
                  <td className="p-3 font-mono">false</td>
                  <td className="p-3">Habilita el bloque de verificación de igualdad entre <code className="text-[#9EA2E2]">password</code> y <code className="text-[#9EA2E2]">passwordConfirm</code>.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">rules</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">PasswordRule[]</td>
                  <td className="p-3 font-mono">4 reglas base</td>
                  <td className="p-3">Por defecto valida: mínimo 8 caracteres, mayúscula, número y carácter especial.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">className</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">undefined</td>
                  <td className="p-3">Clases Tailwind adicionales fusionadas con <code className="text-[#9EA2E2]">tailwind-merge</code> en el panel animado.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Interfaz — PasswordRule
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
                  <td className="p-3">Clave única de la regla para renderizado en lista.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">label</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">string</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Descripción legible del requisito mostrado al usuario.</td>
                </tr>
                <tr>
                  <td className="p-3 font-mono text-[#FBBF24]">test</td>
                  <td className="p-3 font-mono text-[#9EA2E2]">(password: string) =&gt; boolean</td>
                  <td className="p-3 font-mono">—</td>
                  <td className="p-3">Función pura que retorna <code className="text-[#9EA2E2]">true</code> cuando la contraseña cumple la regla.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-bold text-[#FFF6DF] font-['PosteramaCustom',sans-serif]">
            Tipos TypeScript Exportados
          </h3>
          <CodeBlock code={codigoTipos} language="tsx" filename="PasswordRequirementsTypes.ts" />
        </div>
      </section>
    </div>
  );
}
