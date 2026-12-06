# Estándar Oficial de Componentes UI — FireSeed ("Legos")

Un componente de `fireseed-ui` **NO es un bloque visual aislado para una sola app**. Es una **pieza de Lego industrial** pensada para encastrarse en múltiples marcas whitelabel (temas oscuros y claros), sobrevivir formularios reales, funcionar al 100% con teclado y lectores de pantalla, y mantenerse estable en producción.

> **Skill hermana:** Una vez implementado y testeado el componente bajo este estándar, documentalo siguiendo [`ui-component-docs`](\~/.gemini/config/skills/ui-component-docs/SKILL.md\).

---

## 1. Filosofía "Legos" & Arquitectura Atómica

### 1.1 Jerarquía Estricta de Capas
Todo componente pertenece a una sola capa y respeta su dirección de dependencias (nunca hacia arriba):

| Capa | Qué construye | Regla de dependencia | Ejemplos |
| :--- | :--- | :--- | :--- |
| **Átomo** | Primitiva indivisible de UI o control de formulario. | **Cero** imports de otros componentes (solo `utils/*` y `Provider`). | `Button`, `Badge`, `InputField`, `Textarea`, `SelectField`, `Checkbox`, `Radio`, `Switch`, `Slider`, `Avatar`, `Tooltip`, `Skeleton`, `Separator`, `InlineCode`, `StepBadge` |
| **Molécula** | Combinación funcional de 2+ piezas o interacción acotada. | **DEBE componer Átomos propios** antes de duplicar HTML/CSS crudo. | `FeedbackButton` (`Button`), `ConfirmModal` (`Modal`+`Button`+`FeedbackButton`), `StatCard` (`Card`+`Badge`+`Skeleton`), `DatePicker` (`Calendar`), `DropdownMenu` (`Separator`), `Stepper` (`StepBadge`), `MultiSelect`/`Tabs` (`Badge`) |
| **Organismo** | Sección compleja, layout o ecosistema compuesto. | Compone Átomos y Moléculas con responsabilidades separadas. | `Table`, `Card`, `Drawer`, `Sidebar`, `CodeBlock`, `Chat` (`ChatView`+`ChatWidget`+`ChatBubble`+`ChatInput`+`TypingIndicator`+`EmptyState`) |

### 1.2 Reglas de Oro de Desacoplamiento (SOLID)
1. **Componer antes que duplicar:** Si una molécula necesita un botón de cierre, un chip, un divisor o un indicador numérico, **importá y componé** `<Button>`, `<Badge>`, `<Separator>`, `<StepBadge>` o `<Skeleton>` en lugar de copiar clases de `<button>`/`<span>`.
2. **Prohibido acoplar a clientes, negocio o routers:**
   * **CERO** nombres de clientes hardcodeados (`violettPilates`, `estetica`, etc.) dentro de `src/components/` o `FireSeedProvider`. Las marcas se inyectan vía `FireSeedThemeTokens` desde `client-config.json`.
   * **CERO** imports de `react-router-dom`, `next/link` o carpetas del sitio de documentación (`../../doc-router/docsMenu`). Si un componente necesita links o tipos de menú (`Sidebar`), el componente define y exporta sus propias interfaces (`SidebarSection`, `SidebarItem`) y la app consumidora los importa desde la librería (**Inversión de Dependencias**).
   * **CERO** archivos de documentación/shell (`CommandMenu` acoplado al docs router) ni borradores (`Plantilla`) dentro de `src/components/`.
3. **SRP estricto:** Un archivo de componente nunca re-exporta otro componente distinto (ej. `InputField` jamás re-exporta `Textarea`). Si un componente supera ~300 líneas de lógica pura (motor Canvas, parsers, reglas), extraé la lógica pura a un módulo o hook vecino (`*.utils.ts`, `use*.ts`).

### 1.3 Anatomía Estándar de Carpeta
```text
src/components/<ComponentName>/
├── <ComponentName>.tsx          # Implementación principal (firma FireSeed obligatoria)
├── <ComponentName>.types.ts     # (Opcional) Si tiene tipos complejos/extensos + JSDoc
├── <ComponentName>Context.tsx   # (Opcional) Context separado para preservar Fast Refresh
├── <ComponentName>.test.tsx     # OBLIGATORIO — Suite Vitest + Testing Library
└── index.ts                     # Barrel limpio: exporta componente + Props + tipos públicos
```
* **Firma obligatoria en línea 1** de todos los `.ts`/`.tsx`:
  `/* Developed by FireSeed - Fueling Innovation */`

---

## 2. Whitelabel 100% Semántico (Tailwind CSS v4 + `FireSeedProvider`)

Todo componente debe funcionar sin romperse ni perder contraste tanto en **`theme="fireseed"`** (oscuro), **`theme="dark"`** como en **`theme="light"`** (claro), y con cualquier paleta inyectada por un cliente.

### 2.1 Tokens Oficiales Permitidos (`src/theme.css`)

| Rol Semántico | Clases Tailwind / CSS Var | Uso correcto |
| :--- | :--- | :--- |
| **Fondo & Texto base** | `bg-background`, `text-foreground` | Canvas principal y texto de alto contraste. |
| **Superficies** | `bg-card`, `text-card-foreground`, `bg-surface-sunken`, `bg-surface-elevated` | Tarjetas (`card`), inputs/código (`surface-sunken`), popovers/menús (`surface-elevated`). |
| **Marca & Secundario** | `bg-primary`, `text-primary-foreground`, `hover:bg-primary-hover`, `bg-secondary`, `text-secondary-foreground` | Contenedores de marca y botones secundarios. |
| **Acento de alto impacto** | `bg-accent`, `text-accent-foreground`, `hover:bg-accent-hover`, `shadow-glow` | CTAs, estados seleccionados, indicadores activos. **Siempre usar `text-accent-foreground` sobre `bg-accent`** (nunca `text-primary` ni `text-black`). |
| **Neutros, Bordes y Foco** | `text-muted`, `text-muted-foreground`, `border-border`, `hover:border-border-hover`, `ring-ring` | Placeholders, subtítulos, líneas divisorias y anillos `focus-visible`. |
| **Feedback del sistema** | `bg-success` / `text-success`, `bg-warning` / `text-warning`, `bg-destructive` / `text-destructive` | Estados de éxito, advertencia, error y acciones destructivas. |

### 2.2 Lista Negra (PROHIBIDO en `src/components/`)
* **PROHIBIDO** colores hex literales (`#241142`, `#120524`, `#FBBF24`, `#FFF6DF`, `#9EA2E2`, `#180a2b`, etc.) — única excepción: definición de paletas dentro de `FireSeedProvider.tsx` y fallbacks `var(--color-*, #...)` en `theme.css` o lectura `getComputedStyle` en Canvas 2D.
* **PROHIBIDO** clases Tailwind de paleta fija: `zinc-*`, `slate-*`, `gray-*`, `neutral-*`, `violet-*`, `purple-*`, `amber-*`, `emerald-*`, `rose-*`, `red-*`, `blue-*`.
* **PROHIBIDO** clases dark-only: `border-white/*`, `bg-white/*`, `text-white`, `bg-black/*` (en modo claro desaparecen o destruyen contraste). Usá `border-border`, `bg-card`, `bg-surface-sunken`, `text-foreground`, `text-muted-foreground` o `bg-foreground/10`.
* **PROHIBIDO** fuentes literales como `font-['PosteramaCustom',sans-serif]`: usá siempre los tokens `font-display`, `font-sans`, `font-mono`.
* **PROHIBIDO** `opacity` en utilidades de vidrio (`glass-panel`/`glass-card`) porque atenúa texto y botones hijos: usá `color-mix(in srgb, var(--color-card) 85%, transparent)`.

### 2.3 Regla Obligatoria para Portals + `FireSeedProvider`
Cuando un componente usa `createPortal(..., document.body)` (`Modal`, `Drawer`, `ChatWidget`, `Popover`), **sale del árbol DOM del `<div data-fireseed-theme>`** de `FireSeedProvider` cuando `global={false}` (su valor por defecto).
* **Solución obligatoria:** leer `const { cssVariables } = useFireSeedTheme();` y aplicarlo en el wrapper del portal:
  ```tsx
  const { cssVariables } = useFireSeedTheme();
  return createPortal(
    <div style={cssVariables as React.CSSProperties}>{content}</div>,
    document.body
  );
  ```

---

## 3. Diseño de API, Encastre y TypeScript Estricto

Siguiendo los estándares de **Radix UI**, **Base UI**, **React Aria** y **shadcn/ui**:

1. **Encastre universal (`forwardRef` + `...props` + `cn`):**
   * Todos los Átomos, controles de formulario y contenedores deben usar `React.forwardRef` + `displayName`, extender los atributos HTML nativos correspondientes (`Omit<React.HTMLAttributes<...>, ...>`), propagar `...props` y fusionar clases con `cn(..., className)` dejando `className` **siempre al final**.
   * Si el componente necesita un `ref` interno además del `ref` externo, combinalos con un callback ref merger seguro.
   * **Orden en `cn()`:** cuidá que clases de tamaño (`sizes[size]`) nunca pisen overrides estructurales de variantes especiales (ej. `variant="link"` con `p-0 h-auto`).
2. **Estado Dual (Controlled + Uncontrolled):**
   * Todo componente con estado interactivo (`Switch`, `Checkbox`, `RadioGroup`, `SelectField`, `Slider`, `Accordion`, `DropdownMenu`, `DatePicker`, `ChatWidget`) debe soportar ambos modos:
     * Controlado: `value` / `checked` / `open` + `onChange` / `onOpenChange`.
     * No controlado: `defaultValue` / `defaultChecked` / `defaultOpen`.
   * Cuando un input controlado tiene botón de limpiar (`DatePicker`), la firma debe aceptar `null` (`onChange?: (date: Date | null) => void`) y disparar `onChange?.(null)`.
3. **Composición de Sub-componentes (Compound Components):**
   * Para piezas multi-parte (`Card`, `Table`, `RadioGroup`+`Radio`, `AvatarGroup`+`Avatar`), usar React Context en un archivo `*Context.tsx` separado (con `useMemo` en el value).
   * **PROHIBIDO** `React.cloneElement(child as React.ReactElement<any>, ...)`: rompe con wrappers intermedios (como `<Tooltip><Avatar /></Tooltip>`) e introduce `any`.
4. **Slots abiertos (`React.ReactNode`) e íconos ocultables:**
   * Aceptá `React.ReactNode` (no solo `string | number`) en `label`, `title`, `description`, `message`, `value` (`StatCard`) y `emptyState` (`ChatView`) para que cualquier Lego encastre dentro de otro (ej. `<PrivacySpoiler>` adentro de `<StatCard>`).
   * Para íconos por defecto que el usuario puede querer ocultar, evaluá `icon !== undefined ? icon : defaultIcon` (nunca `icon || defaultIcon`, que ignora `icon={null}`).
5. **Internacionalización (i18n) sin texto atrapado:**
   * Ningún texto visible ni `aria-label` puede quedar hardcodeado sin forma de sobrescribirlo (`loadingText`, `closeLabel`, `emptyText`, `labels`, `locale`).
   * Respetá singular y plural (`1 estrella` vs `3 estrellas`).
6. **TypeScript Estricto & Exports Limpios:**
   * **CERO `any`** (ni explícito, ni `as any`, ni `<any>`). Para componentes genéricos como `MultiSelect<T>`, usá type guards sobre `unknown`/`Record<string, unknown>`.
   * Declarar mapas de variantes/tamaños **fuera del componente** tipados estrictamente (`Record<ButtonVariant, string>`, jamás `Record<string, string>`).
   * Exportar en `index.ts` el componente, su `*Props` y todas las uniones públicas (`*Variant`, `*Size`, `*Option`, `*Item`), y re-exportarlo en `src/components/index.ts`.
   * No usar `data-state` o variantes con nombres de color literal en APIs nuevas (`'accent'`/`'muted'`/`'success'` en vez de `'gold'`/`'periwinkle'`/`'emerald'`).

---

## 4. Accesibilidad (WAI-ARIA), Teclado y Seguridad

### 4.1 Reglas Transversales Obligatorias
* **`useId()` siempre incondicional:**
  ```tsx
  // ✅ Correcto
  const generatedId = useId();
  const inputId = id ?? generatedId;

  // ❌ PROHIBIDO — viola Rules of Hooks si `id` cambia entre renders
  const inputId = id || useId();
  ```
* **HTML nativo primero:**
  * Todo botón no-submit **DEBE** declarar `type="button"` (evita submits accidentales dentro de `<form>`).
  * `Checkbox`, `Radio` y `Slider` deben renderizar un `<input className="peer sr-only" />` real para soporte nativo de `FormData`, navegación por teclado y links clicables dentro de `<label>` (**jamás** usar `e.preventDefault()` en `<label>`).
  * En links que combinan `href` y `onClick` (`Breadcrumb`), respetá modificadores del navegador (`if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) e.preventDefault()`).
* **Foco visible (WCAG 2.4.7):**
  * **PROHIBIDO** `outline-none` o `focus:outline-none` sin reemplazo visible: usar siempre `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring` (o `peer-focus-visible:ring-2 peer-focus-visible:ring-ring` en inputs nativos ocultos).
* **Íconos decorativos y estados ocultos:**
  * Todo ícono decorativo (`lucide-react`, spinners, dots, separadores visuales) lleva `aria-hidden="true"`.
  * Todo contenido oculto visualmente que pueda contener elementos enfocables lleva `aria-hidden="true"` **y** `inert` para impedir foco fantasma.
* **Overlays (`Modal`, `Drawer`, `Dialog`, `ChatWidget`):**
  * Bloqueo de scroll siempre con **`lockBodyScroll()`** (`src/utils/scrollLock.ts`, ref-counted: nunca pisa `body.style.overflow` al montar cerrado ni rompe modales anidados).
  * Focus trap filtrando `:not([disabled])`, cerrando con `Escape` y devolviendo el foco al elemento previo al cerrar o desmontar.

### 4.2 Matriz WAI-ARIA por Patrón

| Patrón | Roles & Atributos obligatorios | Teclado obligatorio |
| :--- | :--- | :--- |
| **Input / Textarea** | `<label htmlFor>`, `aria-invalid`, `aria-describedby` (error + helper), error con `role="alert"` | Nativo; `rightIcon` sin `pointer-events-none` para slots interactivos |
| **Select / MultiSelect** | `<button role="combobox">`, `aria-expanded`, `aria-controls`, `aria-activedescendant`, `role="listbox"`, `role="option"`, `aria-selected`, `aria-disabled` | `ArrowDown`, `ArrowUp`, `Home`, `End`, `Enter`, `Space`, `Escape` (+ `Backspace` en `MultiSelect`) |
| **Checkbox / Switch** | `Checkbox`: `<input type="checkbox">` + `aria-checked="mixed"` en `indeterminate`. `Switch`: `role="switch"`, `aria-checked`, `aria-labelledby`, `aria-describedby` | `Space` (`Switch` también `Enter`) |
| **RadioGroup** | `role="radiogroup"`, `aria-labelledby`, `<input type="radio" name={...}>` | Flechas (`Arrow*`) + roving `tabIndex` |
| **Tabs** | `role="tablist"`, `role="tab"`, `aria-selected`, `aria-controls`, roving `tabIndex` | `ArrowLeft`, `ArrowRight`, `Home`, `End` |
| **Accordion** | Trigger `<button aria-expanded aria-controls>`, panel `role="region" aria-labelledby` | `ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`/`Space` |
| **DropdownMenu** | Trigger `aria-haspopup="menu" aria-expanded aria-controls`, menú `role="menu"`, ítems `role="menuitem"`, divisores `<Separator />` | `ArrowDown`, `ArrowUp`, `Home`, `End`, `Enter`, `Space`, `Escape` + retorno de foco |
| **Tooltip (WCAG 1.4.13)** | `role="tooltip" id={useId()}`, trigger `aria-describedby` | Abre en hover/focus, hoverable sin desaparecer, cierra con `Escape` y `disabled` |
| **Calendar / DatePicker** | `role="grid"`, `role="row"`, `role="gridcell"`, `aria-selected`, `aria-current="date"`, `aria-live="polite"` en mes | `Arrow*`, `Home`, `End`, `PageUp`, `PageDown`, `Escape` en popover |
| **Modal / Drawer / Confirm** | `role="dialog"` (`alertdialog` en `ConfirmModal`), `aria-modal="true"`, `aria-labelledby`, `aria-describedby` | `Tab`/`Shift+Tab` (focus trap), `Escape` + retorno de foco |
| **StarRating** | Interactivo: `role="radiogroup"` + `role="radio"` + `aria-checked`. `readOnly`: `role="img"` + `aria-label` | `ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` |
| **Breadcrumb / Pagination / Stepper** | `<nav aria-label>`, `<ol>`/`<li>`, `aria-current="page"` / `aria-current="step"` | Links/botones nativos con `focus-visible:ring-ring` |
| **Chat / Live Feedback** | Historial `role="log" aria-live="polite"`, `TypingIndicator` `role="status" aria-live="polite"`, `Button`/`FeedbackButton` `aria-busy` | `Enter` chequeando `!e.nativeEvent.isComposing`, `Shift+Enter` nueva línea |

### 4.3 Higiene de Seguridad y Edge Cases
* **Anti-XSS:** si usás `dangerouslySetInnerHTML` (ej. `CodeBlock`), escapá `&`, `<`, `>`, `"`, `'` en todo fallback sin resaltado.
* **IME-safe:** en shortcuts de teclado con `Enter` (como `ChatInput`), validá `!e.nativeEvent.isComposing`.
* **Matemática y límites:** protegé divisiones por cero (`Slider` cuando `max <= min`), clamp de rangos (`Pagination` con `2 * siblingCount + 5`), normalización de fechas ISO con hora (`Calendar`), y reseteo de estado derivado al cambiar props (`Avatar` reseteando `hasError` al cambiar `src`).
* **Cero fugas de memoria:** todo `setTimeout`, `requestAnimationFrame`, `ResizeObserver`, `IntersectionObserver` o listener en `window`/`document` debe limpiarse en el `return` de `useEffect`, y los listeners globales de overlays deben suscribirse **solo cuando `isOpen === true`**.

---

## 5. Motor Oficial de Físicas Framer Motion, Rendimiento, Háptica y SSR

Siguiendo la filosofía de **Apple HIG**, **Linear** y **Emil Kowalski**, todo componente interactivo o con transición de estado en `fireseed-ui` **DEBE sentirse físico, fluido y de lujo** mediante **Framer Motion** conectado al motor central `src/utils/motion.ts` + `useFireSeedMotion()`.

### 5.1 Presets Oficiales de Físicas (`src/utils/motion.ts` & `useFireSeedMotion()`)
**PROHIBIDO** inventar curvas sueltas (`ease: 'easeOut'`, `ease: 'easeInOut'` o `{ duration: 0.2 }` sin curva). Consumí siempre `const m = useFireSeedMotion();` desde `../Provider`, que resuelve automáticamente tanto `<FireSeedProvider motion="default" | "snappy" | "gentle" | "reduced" />` como `prefers-reduced-motion` del SO:

| Token (`useFireSeedMotion()`) | Constante base (`utils/motion.ts`) | Cuándo usarlo obligatoriamente |
| :--- | :--- | :--- |
| `m.tactile` | `FS_SPRING_TACTILE` (`stiffness: 480, damping: 28, mass: 0.8`) | Botones (`whileHover`/`whileTap`), switches, sliders, checkboxes, radios, chips, links interactivos. |
| `m.snappy` | `FS_SPRING_SNAPPY` (`stiffness: 500, damping: 34, mass: 0.9`) | Popovers (`SelectField`, `DropdownMenu`, `DatePicker`, `MultiSelect`, `Tooltip`), indicadores deslizantes `layoutId` (`Tabs`, `Pagination`, `SidebarLink`) y cambios de mes (`Calendar`). |
| `m.smooth` | `FS_SPRING_SMOOTH` (`stiffness: 340, damping: 30, mass: 1`) | Overlays y superficies grandes (`Modal`, `Drawer`, `ChatWidget`, `Card` hover, `AnimateIn`, `Stepper` barra de progreso). |
| `m.gentle` | `FS_SPRING_GENTLE` (`stiffness: 260, damping: 28, mass: 1`) | Entradas editoriales suaves (`EmptyState`, `Callout`, `ChatBubble`). |
| `m.bouncy` | `FS_SPRING_BOUNCY` (`stiffness: 460, damping: 20, mass: 0.85`) | Micro-rebotes elásticos controlados en confirmaciones (`Checkbox`/`Radio`/`PasswordRequirements`/`Stepper`/`CodeBlock` checkmarks, `StarRating`). |
| `m.backdrop` / `m.collapse` | `FS_EASE_EXPO` (`[0.23, 1, 0.32, 1]`) | Opacidad de backdrops y colapso suave de altura (`Accordion`, `SidebarMenu`, errores en `InputField`/`Textarea`). |

### 5.2 Reglas de Física Real (Obligatorias)
1. **Propiedades GPU únicamente:** animá `transform` y `opacity`. **Nunca pongas `transition-all` de CSS sobre un `<motion.*>`** (pelea con el resorte de Framer Motion).
2. **Prohibido `scale: 0` en entradas/salidas:** en el mundo físico nada aparece desde cero. Usá `scale: 0.55–0.85` en micro-íconos/checks y `scale: 0.95–0.98` en popovers/modales/chips junto con `opacity: 0 → 1`.
3. **`transform-origin` direccional obligatorio en popovers:** `SelectField`, `DropdownMenu`, `DatePicker`, `MultiSelect` y `Tooltip` deben escalar desde su punto de anclaje (`origin-top`, `origin-bottom`, `origin-left`, `origin-right`), nunca desde el centro flotando en el vacío.
4. **Cobertura por categoría (Física vs Contención):**
   * **SIEMPRE con Framer Motion + `useFireSeedMotion()`:** controles interactivos, toggles, popovers/dropdowns, overlays, indicadores activos (`layoutId`), listas/chips dinámicos (`AnimatePresence mode="popLayout"`), feedback de estado (`FeedbackButton`, `CodeBlock` copiar, errores en `InputField`/`Textarea`, `PasswordRequirements`, `Stepper`).
   * **Contención elegante (sin `whileHover`/`whileTap` falsos):** primitivas puramente estáticas/tipográficas (`Badge`, `InlineCode`, `StepBadge`, `Separator`, `Skeleton`, celdas de `Table`) donde simular un botón engaña al usuario o degrada performance.
5. **`layoutId` siempre con scope único:** usar `layoutId={`mi-pill-${useId()}`}` (`Tabs`, `Pagination`, `SidebarLink`) para que dos instancias simultáneas en pantalla jamás se roben la animación.
6. **`<AnimatePresence>` bien armado:** la condición de visibilidad (`{isOpen && <motion.div />}`) siempre va **adentro** de `<AnimatePresence>`, nunca afuera.
7. **`prefers-reduced-motion` al 100%:** cuando `m.reduced === true`, desactivar escalas, desplazamientos y loops infinitos (`repeat: Infinity`) dejando solo fades limpios o cambios instantáneos; y en CSS usar `motion-reduce:animate-none` / `motion-reduce:transition-none`.
8. **SSR-safe & Háptica:**
   * Proteger `window`, `document` y `localStorage` (`typeof window !== 'undefined'`, `useIsomorphicLayoutEffect`, `useSyncExternalStore`).
   * Usar `haptics` (`src/utils/haptics.ts`) siempre con prop `enableHaptics = true` para permitir opt-out.

---

## 6. Estándar de Testing (`Vitest` + `@testing-library/react`)

**Ningún componente está terminado sin su `<ComponentName>.test.tsx`.** Cada suite debe cubrir:
1. **Render y API pública:** variantes, tamaños, `className` custom, `forwardRef` apuntando al nodo DOM real y propagación de `...props`.
2. **Interacción y estados:** modo controlado + no controlado, `disabled`, `isLoading`, callbacks (`onChange`, `onClick`, `onClose`, `onError`).
3. **Accesibilidad y teclado:** roles ARIA (`dialog`, `combobox`, `listbox`, `menu`, `switch`, `tablist`, `grid`, `alert`), `aria-invalid`/`aria-describedby`/`aria-expanded`, cierre con `Escape` y navegación con flechas.
4. **Regresiones y edge cases críticos:** divisiones límite, `max === min`, `items=[]`, `icon={null}`, `handleClear` enviando `null`, preservación de `FireSeedProvider` (`global={false}`) dentro de Portals, y protección anti-XSS si aplica.
5. **Sincronización con consumidores sin Vitest:** al copiar código hacia `FS web/ui-docs`, excluir siempre `*.test.ts*`.

---

## 7. Plantilla Oficial de Referencia (Átomo 10/10)

```tsx
/* Developed by FireSeed - Fueling Innovation */
import React, { useId } from 'react';
import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';

export type LegoItemVariant = 'solid' | 'secondary' | 'outline' | 'destructive';
export type LegoItemSize = 'sm' | 'md' | 'lg';

export interface LegoItemProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children?: React.ReactNode;
  variant?: LegoItemVariant;
  size?: LegoItemSize;
  enableHaptics?: boolean;
}

const LEGO_VARIANTS: Record<LegoItemVariant, string> = {
  solid: 'bg-accent text-accent-foreground hover:bg-accent-hover shadow-sm',
  secondary: 'bg-secondary text-secondary-foreground border border-border hover:bg-secondary-hover',
  outline: 'bg-transparent text-foreground border border-border hover:bg-card/60',
  destructive: 'bg-destructive text-primary-foreground hover:bg-destructive/90',
};

const LEGO_SIZES: Record<LegoItemSize, string> = {
  sm: 'min-h-[36px] px-3 py-1.5 text-xs rounded-lg',
  md: 'min-h-[44px] px-4 py-2 text-sm rounded-xl',
  lg: 'min-h-[48px] px-6 py-3 text-base rounded-2xl',
};

export const LegoItem = React.forwardRef<HTMLButtonElement, LegoItemProps>(
  (
    {
      children,
      className,
      variant = 'solid',
      size = 'md',
      type = 'button',
      enableHaptics = true,
      disabled,
      id,
      onClick,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const resolvedId = id ?? generatedId;
    const prefersReducedMotion = useReducedMotion();

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled) return;
      if (enableHaptics) haptics.light();
      onClick?.(e);
    };

    return (
      <motion.button
        ref={ref}
        id={resolvedId}
        type={type}
        disabled={disabled}
        onClick={handleClick}
        whileHover={disabled || prefersReducedMotion ? undefined : { scale: 1.02 }}
        whileTap={disabled || prefersReducedMotion ? undefined : { scale: 0.98 }}
        transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 25 }}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-semibold cursor-pointer transition-colors motion-reduce:transition-none',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          LEGO_VARIANTS[variant],
          LEGO_SIZES[size],
          className
        )}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);

LegoItem.displayName = 'LegoItem';
```

---

## 8. Checklist "Definition of Done" Antes de Cerrar un Componente

- [ ] **Firma & Barrel:** ¿Todos los archivos llevan `/* Developed by FireSeed - Fueling Innovation */` y `index.ts` + `src/components/index.ts` exportan el componente y sus tipos?
- [ ] **Arquitectura Lego:** ¿Compone átomos existentes cuando aplica, evita `any` y tiene 0 acoplamiento a clientes, routers o `docsMenu`?
- [ ] **100% Whitelabel:** ¿0 hexes literales, 0 `zinc`/`slate`/`rose`/`emerald`/`amber`, 0 `white/*`/`black/*` y contraste verificado en `theme="fireseed"` y `theme="light"`?
- [ ] **Portals con Tema:** Si usa `createPortal`, ¿inyecta `cssVariables` de `useFireSeedTheme()` y bloquea scroll con `lockBodyScroll()`?
- [ ] **Encastre:** ¿Usa `forwardRef` + `displayName`, `cn(..., className)`, `...props` y soporta controlled + uncontrolled donde aplica?
- [ ] **A11y & Teclado:** ¿`useId()` incondicional, `type="button"`, `focus-visible:ring-ring`, roles WAI-ARIA, teclado completo y `aria-hidden` en decorativos?
- [ ] **Motion & SSR:** ¿Respeta `useReducedMotion()` / `motion-reduce:*`, usa `layoutId` con `useId()`, no tiene `transition-all` en `<motion.*>` y limpia todos sus timers/listeners?
- [ ] **i18n & Edge cases:** ¿Textos/labels configurables y bordes cubiertos (lista vacía, `icon={null}`, `disabled`, `isComposing`)?
- [ ] **Tests & Build en verde:** ¿`<ComponentName>.test.tsx` pasa en `npx vitest run`, y `npx eslint`, `npx tsc -b`, `npm run build:lib` y `npm run build:docs` salen con **0 errores**?
- [ ] **Documentación alineada:** ¿Página de docs creada/actualizada siguiendo `ui-component-docs` (sin badge de versión por componente)?
