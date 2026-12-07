# FireSeed UI

[![npm version](https://img.shields.io/npm/v/fireseed-ui?color=FBBF24&labelColor=120524&style=flat-square)](https://www.npmjs.com/package/fireseed-ui)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?labelColor=120524&style=flat-square)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18%20%7C%2019-61DAFB?labelColor=120524&style=flat-square)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-38BDF8?labelColor=120524&style=flat-square)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?labelColor=120524&style=flat-square)](https://github.com/Alex7i7o/fireseed-ui)

> **43 componentes React atómicos ("Legos")**, **100% whitelabel** con tokens semánticos de Tailwind CSS v4, **accesibilidad WAI-ARIA completa** y un **motor físico centralizado en Framer Motion**.

- **[Documentación interactiva y playgrounds en vivo (fireseed.tech/ui)](https://fireseed.tech/ui)**
- **[Código fuente, guías e issues en GitHub](https://github.com/Alex7i7o/fireseed-ui)**
- **[Paquete oficial en npm](https://www.npmjs.com/package/fireseed-ui)**

---

## Por qué FireSeed UI

- **100% Whitelabel con tokens semánticos:** ningún componente hardcodea colores de marca ni paletas fijas. Cambiá el tema completo de tu aplicación (modo oscuro, modo claro o paleta corporativa propia) con `<FireSeedProvider />` o redefiniendo variables CSS — incluyendo `Modal`, `Drawer` y `ChatWidget` dentro de `createPortal`.
- **Motor físico de movimiento (`Framer Motion`):** 5 resortes físicos calibrados (`tactile`, `snappy`, `smooth`, `gentle`, `bouncy`) controlables globalmente desde `<FireSeedProvider motion="default" | "snappy" | "gentle" | "reduced" />` y vía `useFireSeedMotion()`. Respeta automáticamente `prefers-reduced-motion`.
- **Accesibilidad WAI-ARIA real:** roles semánticos, `useId()` SSR-safe, focus trap con `lockBodyScroll()` ref-counted, navegación por teclado (`Arrow*`, `Home`, `End`, `Escape`), anillos `focus-visible:ring-ring` y soporte nativo de formularios.
- **Arquitectura "Legos" & TypeScript estricto:** `React.forwardRef`, `cn()` (`clsx` + `tailwind-merge`), modo controlado + no controlado, `0` tipos `any`, ESM + CJS y 100% de cobertura de tests unitarios (**44 suites · 240 tests**).

---

## Instalación

```bash
npm install fireseed-ui framer-motion lucide-react
```

### Peer Dependencies

| Paquete | Versiones soportadas |
| :--- | :--- |
| `react` / `react-dom` | `^18.0.0 \|\| ^19.0.0` |
| `framer-motion` | `^11.0.0 \|\| ^12.0.0 \|\| ^13.0.0` |
| `lucide-react` | `^0.300.0 \|\| ^1.0.0` |

---

## Inicio Rápido (10 segundos)

Importá la hoja de estilos una sola vez en la entrada de tu app (`main.tsx` o `App.tsx`) y empezá a componer Legos:

```tsx
import 'fireseed-ui/style.css';
import { useState } from 'react';
import {
  FireSeedProvider,
  Button,
  Modal,
  FeedbackButton,
  PrivacySpoiler,
} from 'fireseed-ui';

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <FireSeedProvider theme="fireseed" motion="default">
      <div className="p-8 space-y-4">
        <p>
          Saldo disponible: <PrivacySpoiler>$ 1.840.000</PrivacySpoiler>
        </p>

        <Button variant="glow" onClick={() => setOpen(true)}>
          Abrir confirmación
        </Button>

        <Modal isOpen={open} onClose={() => setOpen(false)} title="Confirmar operación">
          <p className="text-muted-foreground mb-4">
            Todos los estilos y físicas se heredan incluso dentro del Portal.
          </p>
          <FeedbackButton
            initialText="Procesar ahora"
            successText="¡Listo!"
            onClick={async () => {
              await new Promise((r) => setTimeout(r, 900));
            }}
          />
        </Modal>
      </div>
    </FireSeedProvider>
  );
}
```

---

## Theming Whitelabel (`FireSeedProvider`)

Elegí uno de los presets agnósticos incluidos (`'fireseed' | 'dark' | 'light'`) o inyectá tu propia paleta de marca en runtime:

```tsx
import 'fireseed-ui/style.css';
import { FireSeedProvider, Button } from 'fireseed-ui';

// 1. Preset incluido ('fireseed' | 'dark' | 'light')
export function AppLight() {
  return (
    <FireSeedProvider theme="light" global>
      <Button variant="solid">Interfaz en modo claro</Button>
    </FireSeedProvider>
  );
}

// 2. Paleta corporativa personalizada (whitelabel)
export function AppCustomBrand() {
  return (
    <FireSeedProvider
      theme={{
        background: '#0F172A',
        card: '#1E293B',
        foreground: '#F8FAFC',
        accent: '#06B6D4',
        accentForeground: '#083344',
        border: 'rgba(148, 163, 184, 0.22)',
      }}
      global
    >
      <Button variant="glow">Tema de tu marca</Button>
    </FireSeedProvider>
  );
}
```

---

## Sistema de Animaciones y Físicas

Controlá la personalidad táctil de toda tu aplicación desde `FireSeedProvider` o reutilizá las mismas físicas en tus componentes propios con `useFireSeedMotion()`:

```tsx
import { motion } from 'framer-motion';
import { FireSeedProvider, useFireSeedMotion } from 'fireseed-ui';

function CustomCard() {
  const m = useFireSeedMotion(); // { tactile, snappy, smooth, gentle, bouncy, backdrop, collapse, reduced }

  return (
    <motion.div
      initial={m.reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={m.reduced ? undefined : { y: -3 }}
      transition={m.smooth}
      className="rounded-2xl border border-border bg-card p-6"
    >
      Misma física de resorte que toda la librería.
    </motion.div>
  );
}

export function App() {
  // Presets disponibles: 'default' | 'snappy' | 'gentle' | 'reduced'
  return (
    <FireSeedProvider motion="snappy">
      <CustomCard />
    </FireSeedProvider>
  );
}
```

También podés importar directamente las constantes físicas (`FS_SPRING_TACTILE`, `FS_SPRING_SNAPPY`, `FS_SPRING_SMOOTH`, `FS_SPRING_GENTLE`, `FS_SPRING_BOUNCY`, `FS_EASE_EXPO`, `FS_EASE_DRAWER`).

---

## Catálogo de los 43 Componentes

### Átomos (15)
| Componente | Descripción |
| :--- | :--- |
| `Avatar` & `AvatarGroup` | Avatares con iniciales automáticas, fallback, estados semánticos y propagación por contexto. |
| `Badge` | Insignias semánticas (`solid`, `secondary`, `outline`, `success`, `warning`, `error`, `glow`) con punto de pulso. |
| `Button` | Botón táctil con 7 variantes, loading accesible (`aria-busy`), íconos y háptica. |
| `Checkbox` | Casilla nativa accesible (`peer sr-only`) con estado `indeterminate` y check elástico. |
| `InlineCode` | Resaltado inline semántico para comandos, variables y rutas (`solid`, `terminal`, `accent`). |
| `InputField` | Campo de texto con `useId()`, `aria-describedby`, slots interactivos y errores animados. |
| `Radio` & `RadioGroup` | Grupo radial accesible con navegación nativa por flechas y roving `tabIndex`. |
| `SelectField` | Selector desplegable con combobox/listbox WAI-ARIA, teclado completo y popover spring. |
| `Separator` | Divisor horizontal/vertical con gradiente, etiqueta central y modo `decorative`. |
| `Skeleton` | Placeholder de carga con `@keyframes shimmer` GPU y soporte `motion-reduce`. |
| `Slider` | Control de rango nativo con foco WCAG 2.4.7, `formatValue` y thumb spring. |
| `StepBadge` | Insignia numérica modular para indicadores de pasos y listas secuenciales. |
| `Switch` | Interruptor controlado/no controlado con desplazamiento spring GPU y háptica. |
| `Textarea` | Área de texto con `autoResize`, contador controlado/no controlado y errores animados. |
| `Tooltip` | Globo direccional WCAG 1.4.13 hoverable con cierre por `Escape` y `origin` direccional. |

### Moléculas (17)
| Componente | Descripción |
| :--- | :--- |
| `Accordion` | Paneles colapsables WAI-ARIA (`allowMultiple`, controlado/no controlado) con curva Expo. |
| `Breadcrumb` | Navegación jerárquica semántica con `aria-current="page"` y soporte `Ctrl/Cmd+Click`. |
| `Calendar` | Grilla mensual `role="grid"` con modos `single`, `range` y `multiple`, eventos e i18n (`es`/`en`). |
| `ConfirmModal` | Diálogo `role="alertdialog"` componiendo `Modal`, `Button` y `FeedbackButton` con bloqueo en curso. |
| `DatePicker` | Selector de fecha componiendo `Calendar`, botón limpiar (`onChange(null)`) y teclado completo. |
| `DropdownMenu` | Menú contextual WAI-ARIA con flechas, `Escape`, `Separator`, atajos y acciones destructivas. |
| `EmptyState` | Estado vacío componible con entrada suave, slots `icon`, `action` y `children`. |
| `FeedbackButton` | Botón asíncrono (`idle → loading → success`) componiendo `Button` con bloqueo de ancho. |
| `Modal` | Diálogo responsivo (modal en desktop, *Bottom Sheet* en mobile), focus trap y Portal whitelabel. |
| `MultiSelect<T>` | Combobox genérico tipado con búsqueda, chips `Badge` animados y borrado con `Backspace`. |
| `Pagination` | Paginación con elipsis inteligente y pastilla activa deslizante `layoutId`. |
| `PasswordRequirements` | Checklist reactivo de seguridad de contraseña con reglas custom y confirmación. |
| `PrivacySpoiler` & `PrivacyToggle` | Enmascarador de datos sensibles con partículas Canvas 2D (`burst`, `ripple`, `sweep`) y `PrivacyProvider`. |
| `StarRating` | Calificador accesible (`radiogroup`/`radio` + modo `readOnly`) con rebote spring. |
| `StatCard` | Tarjeta KPI componiendo `Card`, `Badge` y `Skeleton`, con `value: ReactNode` (admite `PrivacySpoiler`). |
| `Stepper` | Guía secuencial horizontal/vertical componiendo `StepBadge` con barras conectoras spring. |
| `Tabs` | Pestañas con roving `tabIndex`, teclado `Arrow*` y pastilla `layoutId` con scope `useId()`. |

### Organismos & Utilidades (11 + Core)
| Componente | Descripción |
| :--- | :--- |
| `AnimateIn` | Wrapper de entrada GPU con variante `bare`, dirección, delay y `triggerKey`. |
| `Callout` | Avisos y notas semánticas (`role="note"` / `role="alert"`) con íconos `lucide-react` ocultables. |
| `Card` | Tarjeta compuesta (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`). |
| `Chat` (`ChatView`, `ChatWidget`, `ChatBubble`, `ChatInput`, `TypingIndicator`) | Ecosistema modular de chat whitelabel para asistentes IA y atención humana. |
| `CodeBlock` | Bloque de código con Prism, escape anti-XSS, números de línea, copia animada y descarga. |
| `Drawer` | Panel lateral deslizante con Portal whitelabel, `lockBodyScroll()` y focus trap. |
| `Sidebar` (`Sidebar`, `SidebarMenu`, `SidebarLink`) | Barra lateral agnóstica de router con buscador, acordeones y `layoutId`. |
| `Table` | Tabla modular de 8 subcomponentes (`TableHeader`, `TableBody`, `TableRow`, `TableHead`, etc.). |
| `FireSeedProvider` | Contexto global de tema (`useFireSeedTheme`) y físicas (`useFireSeedMotion`). |
| Utilidades | `cn`, `haptics`, `FS_SPRING_*`, `FS_EASE_*`, `fireseedMotionPresets`, `fireseedThemes`. |

---

## Novedades en v0.2.0

- **Nuevo componente estrella `PrivacySpoiler` + `PrivacyProvider` + `PrivacyToggle`** con motor Canvas 2D, 3 animaciones (`burst`, `ripple`, `sweep`), `animationDuration`, `0 layout shift` y soporte completo de `prefers-reduced-motion`.
- **Motor central de físicas Framer Motion (`motion.ts`)** integrado en `<FireSeedProvider motion="default" | "snappy" | "gentle" | "reduced" />` y en 36 componentes de la librería.
- **Migración completa a Whitelabel 100% semántico** en los 43 componentes (incluyendo re-inyección automática de tema dentro de Portals en `Modal`, `Drawer` y `ChatWidget`).
- **Accesibilidad WAI-ARIA + teclado completo**, `React.forwardRef` generalizado, `lockBodyScroll()` ref-counted, `0` tipos `any` y **100% de cobertura de tests (44 suites · 240 tests)**.

---

## Estándar de Desarrollo y Contribución

Revisá la guía técnica oficial de arquitectura de componentes en [COMPONENT_STANDARD.md](./COMPONENT_STANDARD.md).

```bash
npm run test        # Ejecuta las 44 suites de Vitest (240 tests)
npm run lint        # Verificación estricta con ESLint
npm run build:lib   # Compila dist/index.js, dist/index.cjs, dist/style.css y tipos .d.ts
npm run build:docs  # Compila la web de documentación con code-splitting
```

---

## Licencia

MIT © [FireSeed](https://github.com/Alex7i7o/fireseed-ui) — *Fueling Innovation*.
