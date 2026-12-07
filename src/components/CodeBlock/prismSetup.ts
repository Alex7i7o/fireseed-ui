/* Developed by FireSeed - Fueling Innovation */
import Prism from 'prismjs';

// Fuerza la evaluación inmediata del módulo CJS de Prism y lo registra en globalThis
// ANTES de evaluar cualquier gramática side-effect (`prism-javascript`, `prism-tsx`, etc.).
// En bundlers ESM/Rolldown, importar `prismjs` en el mismo archivo que las gramáticas
// deja a `require_prism()` lazy y provoca `ReferenceError: Prism is not defined` en runtime.
const g = globalThis as typeof globalThis & { Prism?: typeof Prism };
if (typeof g !== 'undefined') {
  g.Prism = Prism;
}

export { Prism };
