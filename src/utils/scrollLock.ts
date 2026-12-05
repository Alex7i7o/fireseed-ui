/* Developed by FireSeed - Fueling Innovation */

let lockCount = 0;
let originalOverflow = '';
let originalPaddingRight = '';

/**
 * Bloquea el scroll del body usando conteo de referencias (ref-counted).
 * Soporta múltiples Modals/Drawers anidados sin pisar el estado original
 * del documento ni desbloquear antes de tiempo.
 */
export function lockBodyScroll(): () => void {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return () => {};
  }

  let released = false;

  if (lockCount === 0) {
    originalOverflow = document.body.style.overflow;
    originalPaddingRight = document.body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
  }

  lockCount += 1;

  return () => {
    if (released) return;
    released = true;
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    }
  };
}
