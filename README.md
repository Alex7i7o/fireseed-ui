# 🚀 Fireseed UI

Una librería de componentes interactivos, modulares y de alto rendimiento, diseñada bajo un enfoque estricto de componentes reutilizables tipo **"Lego"** y el estándar **Native-First** para aplicaciones móviles y de escritorio.

---

## 🛠️ Stack Tecnológico

- **Framework:** React 19 + TypeScript (Strict mode, sin `any`).
- **Estilos:** Tailwind CSS v4 (Design Tokens semánticos y CSS variables dinámicas).
- **Animaciones:** Framer Motion (Física de resortes elásticos con amortiguación natural de 200ms a 400ms).
- **Iconografía:** Lucide React.
- **Utilidades:** `clsx` + `tailwind-merge` (`cn`), `haptics` (vibración táctil segura para móviles).

---

## 🧱 Catálogo de Legos

### 🔹 Átomos
- **`Button`:** Botón interactivo con variantes (`solid`, `glow`, `inset`, `outline`, `ghost`, `destructive`, `link`), tamaños accesibles (`min-h-[44px]`), soporte háptico y estado `isLoading`.
- **`Badge`:** Etiquetas de estado (`solid`, `secondary`, `outline`, `success`, `warning`, `error`, `glow`) con indicador de pulso luminoso (`dot`).
- **`InputField`:** Campo de texto con etiquetas accesibles, iconos izquierdo/derecho y mensajes de error con `aria-invalid`.
- **`SelectField`:** Selector desplegable flotante estilizado con esquinas redondeadas y microanimación.
- **`Checkbox`:** Casilla de verificación con estado indeterminado y microanimación elástica.
- **`Radio` & `RadioGroup`:** Selector radial con indicador de selección animado por resorte.
- **`Avatar` & `AvatarGroup`:** Avatares con iniciales automáticas, fallback, propagación por contexto e indicadores de estado.
- **`Textarea`:** Área de texto con auto-resize, contador controlado/no controlado y soporte accesible de errores.
- **`Tooltip`:** Indicador flotante direccional WCAG 1.4.13 con retardo configurable y cierre con `Escape`.
- **`Slider`:** Control de rango con posicionamiento geométrico exacto 1:1 y sincronización en tiempo real.
- **`Separator`:** Divisores sutiles con soporte para gradientes técnicos y etiquetas intermedias.
- **`Skeleton`:** Efecto de carga shimmer para evitar saltos de pantalla (CLS).
- **`Switch`:** Interruptor ergonómico con transición física de resorte y feedback háptico.
- **`InlineCode` & `StepBadge`:** Decoradores de código y pasos numerados.

### 🔸 Moléculas
- **`FeedbackButton`:** Botón con máquina de estados asíncrona (`idle` → `loading` → `success` con ancho bloqueado y vibración).
- **`Modal`:** Diálogo híbrido inteligente: centrado en PC y **Bottom Sheet** deslizable con tirador táctil en celular (`< 640px`).
- **`ConfirmModal`:** Diálogo de confirmación rápida con advertencia háptica y acciones destructivas/positivas.
- **`Calendar`:** Cuadrícula mensual interactiva con modo individual, rango de fechas, indicadores de eventos y feedback háptico.
- **`DatePicker`:** Selector de fecha con popover flotante y navegación mensual elástica.
- **`DropdownMenu`:** Menú contextual flotante con soporte para atajos de teclado y acciones destructivas.
- **`MultiSelect<T>` (Combobox):** Selector múltiple genérico desacoplado con búsqueda en tiempo real, chips y click-outside.
- **`Tabs`:** Pestañas segmentadas con pastilla de fondo deslizante mediante `layoutId` de Framer Motion.
- **`Breadcrumb`:** Migas de pan navegables con separadores configurables.
- **`Pagination`:** Barra numérica con cálculo inteligente de elipsis y navegación ergonómica.
- **`Stepper & Timeline`:** Guía secuencial de pasos con indicadores de progreso dinámico.
- **`PasswordRequirements`:** Indicador dinámico en tiempo real de seguridad de contraseñas.
- **`StarRating`:** Calificador de estrellas interactivo y modo solo lectura.
- **`Accordion`:** Secciones desplegables animadas con cálculo elástico de altura.
- **`StatCard`:** Tarjeta de métricas ejecutivas componiendo `Card`, `Badge` y `Skeleton`, con soporte para `PrivacySpoiler` en `value`.
- **`EmptyState`:** Estado visual guiado para listas o grillas vacías.
- **`PrivacySpoiler` & `PrivacyToggle`:** Enmascarador interactivo de datos sensibles con motor Canvas 2D, 3 animaciones (`burst`, `ripple`, `sweep`) y estado global `PrivacyProvider`.

### 🔷 Organismos & Utilidades
- **`Table & DataTable`:** Tablas técnicas con 8 subcomponentes modulares y contenedor con scroll horizontal seguro.
- **`Drawer`:** Panel lateral deslizante con preservación de tema en portal, scroll-lock ref-counted y focus trap.
- **`Card Modular`:** Conjunto modular (`Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`).
- **`Callout`:** Alertas y notas destacadas accesibles (`role="note"` / `role="alert"`).
- **`Sidebar`:** Barra lateral desacoplada y agnóstica de router con buscador y acordeones colapsables.
- **`AnimateIn`:** Envoltorio de entrada acelerado por GPU con variante `bare` y física de desaceleración.
- **`CodeBlock`:** Bloque de código estilo IDE con syntax highlighting Prism, escape anti-XSS, números de línea y descarga.
- **`Chat` (`ChatView`, `ChatWidget`, `ChatBubble`, `ChatInput`, `TypingIndicator`):** Ecosistema modular de chat whitelabel para asistentes IA y atención humana.
- **`FireSeedProvider`:** Proveedor de temas multi-marca con presets agnósticos (`'fireseed' | 'dark' | 'light'`) e inyección dinámica de tokens semánticos.

---

## 📦 Instalación

```bash
npm install fireseed-ui framer-motion lucide-react
```

### 1. Importar los Estilos
En el punto de entrada de tu aplicación (`main.tsx` o `App.tsx`):

```tsx
import 'fireseed-ui/style.css';
```

### 2. Configuración de Temas (Multi-Empresa)
Envuelve tu aplicación en el `<FireSeedProvider>` para activar tokens dinámicos:

```tsx
import { FireSeedProvider, Button } from 'fireseed-ui';
import 'fireseed-ui/style.css';

export default function App() {
  return (
    // Presets agnósticos incluidos: 'fireseed' | 'dark' | 'light' o un objeto FireSeedThemeTokens propio
    <FireSeedProvider theme="fireseed">
      <Button variant="solid">Explorar Catálogo</Button>
    </FireSeedProvider>
  );
}
```

---

## 📐 Estándar de Desarrollo de Componentes

Todo componente nuevo o modificado debe cumplir el estándar oficial en [COMPONENT_STANDARD.md](./COMPONENT_STANDARD.md) (arquitectura Lego, 100% tokens semánticos whitelabel, WAI-ARIA, `prefers-reduced-motion` y tests en Vitest).

---

## 💻 Ejemplo de Uso

```tsx
import { useState } from 'react';
import { Button, Modal, FeedbackButton } from 'fireseed-ui';

export default function MiApp() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <Button variant="glow" onClick={() => setIsOpen(true)}>
        Abrir Ventana
      </Button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Mi Ventana">
        <p className="text-muted-foreground">Contenido totalmente modular.</p>
        <FeedbackButton
          initialText="Confirmar Acción"
          onClick={async () => {
            await new Promise((r) => setTimeout(r, 1000));
          }}
        />
      </Modal>
    </div>
  );
}
```

---

*Developed by FireSeed - Fueling Innovation*
