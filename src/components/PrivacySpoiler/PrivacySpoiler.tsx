/* Developed by FireSeed - Fueling Innovation */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';
import { useOptionalPrivacyContext } from './PrivacyContext';
import type {
  PrivacySpoilerParticleSize,
  PrivacySpoilerProps,
  PrivacySpoilerVariant
} from './PrivacySpoiler.types';

interface Particle {
  /** Posición base anclada en la grilla estratificada (evita apilamientos para siempre) */
  homeX: number;
  homeY: number;
  /** Posición actual renderizada */
  x: number;
  y: number;
  /** Parámetros de órbita orgánica suave alrededor de su ancla */
  orbitAmpX: number;
  orbitAmpY: number;
  orbitFreqX: number;
  orbitFreqY: number;
  orbitPhaseX: number;
  orbitPhaseY: number;
  /** Velocidad temporal durante la dispersión radial al clic */
  burstVx: number;
  burstVy: number;
  radius: number;
  baseAlpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
}

type CanvasPhase = 'hidden' | 'dispersing' | 'revealed' | 'condensing';

const MIN_PARTICLES = 32;
const MAX_PARTICLES = 340;
const DISPERSE_DURATION_MS = 300;
const CONDENSE_DURATION_MS = 220;

function resolveSizeMultiplier(size: PrivacySpoilerParticleSize): number {
  if (typeof size === 'number' && Number.isFinite(size)) {
    return Math.max(0.4, Math.min(3, size));
  }
  switch (size) {
    case 'sm':
      return 0.78;
    case 'lg':
      return 1.32;
    case 'md':
    default:
      return 1;
  }
}

/**
 * Distribución estratificada con anclas locales (Jittered Grid + Órbita Lissajous).
 * Cada partícula oscila suavemente alrededor de su celda asignada, garantizando
 * cobertura 100% uniforme en toda la cápsula sin apilamientos en bordes nunca.
 */
function createParticles(
  width: number,
  height: number,
  density: number,
  speed: number,
  sizeMultiplier: number
): Particle[] {
  const area = Math.max(1, width * height);
  const target = Math.round((area / 100) * density);
  const count = Math.max(MIN_PARTICLES, Math.min(MAX_PARTICLES, target));

  const aspect = Math.max(0.25, width / Math.max(1, height));
  const cols = Math.max(5, Math.round(Math.sqrt(count * aspect)));
  const rows = Math.max(2, Math.round(count / cols));

  // Margen interno proporcional para que ninguna partícula se pegue a los bordes
  const padX = Math.min(5, width * 0.08);
  const padY = Math.min(4, height * 0.14);
  const innerW = Math.max(1, width - padX * 2);
  const innerH = Math.max(1, height - padY * 2);
  const cellW = innerW / cols;
  const cellH = innerH / rows;

  const particles: Particle[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const isForeground = Math.random() > 0.36;

      // Posición ancla centrada con jitter suave dentro de cada celda
      const homeX = padX + (c + 0.2 + Math.random() * 0.6) * cellW;
      const homeY = padY + (r + 0.2 + Math.random() * 0.6) * cellH;

      // Amplitud de órbita acotada para que floten orgánicamente sin salir de su vecindario
      const maxAmpX = Math.min(4.5, cellW * 0.42);
      const maxAmpY = Math.min(3.5, cellH * 0.42);
      const freqBase = Math.max(0.0004, speed * 0.0022);

      const baseRadius = isForeground
        ? 0.95 + Math.random() * 0.55
        : 0.65 + Math.random() * 0.38;

      particles.push({
        homeX,
        homeY,
        x: homeX,
        y: homeY,
        orbitAmpX: maxAmpX * (0.45 + Math.random() * 0.55),
        orbitAmpY: maxAmpY * (0.45 + Math.random() * 0.55),
        orbitFreqX: freqBase * (0.7 + Math.random() * 0.7),
        orbitFreqY: freqBase * (0.7 + Math.random() * 0.7),
        orbitPhaseX: Math.random() * Math.PI * 2,
        orbitPhaseY: Math.random() * Math.PI * 2,
        burstVx: 0,
        burstVy: 0,
        radius: baseRadius * sizeMultiplier,
        baseAlpha: isForeground ? 0.65 + Math.random() * 0.3 : 0.35 + Math.random() * 0.24,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleSpeed: 0.002 + Math.random() * 0.0026
      });
    }
  }

  return particles;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function getVariantBackdropStyle(
  variant: PrivacySpoilerVariant,
  tintColor: string,
  customBackground?: string
): React.CSSProperties | null {
  switch (variant) {
    case 'ghost':
      return customBackground ? { backgroundColor: customBackground } : null;
    case 'solid':
      return {
        backgroundColor: customBackground ?? '#241142'
      };
    case 'pill':
    default:
      return {
        backgroundColor: customBackground ?? `color-mix(in srgb, ${tintColor} 18%, transparent)`,
        boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${tintColor} 30%, transparent)`
      };
  }
}

/**
 * Envoltorio de privacidad estilo Telegram Spoiler / Apple Invisible Ink.
 * Combina HTML5 Canvas 2D (órbita anclada uniforme sin apilamientos + dispersión radial física)
 * con Framer Motion springs (feedback táctil, reveal/hide elástico interrumpible).
 */
export function PrivacySpoiler({
  children,
  variant = 'pill',
  revealed,
  defaultRevealed = false,
  onRevealChange,
  revealOn = 'click',
  allowIndividualToggle = true,
  strictMask = true,
  maskedWidth,
  particleColor,
  backgroundColor,
  particleSize = 'md',
  density = 1.0,
  speed = 0.35,
  burstStrength = 1,
  fps = 30,
  borderRadius,
  className,
  ariaLabel
}: PrivacySpoilerProps) {
  const privacyCtx = useOptionalPrivacyContext();
  const isControlled = revealed !== undefined;
  const prefersReducedMotion = Boolean(useReducedMotion());

  const tintColor = particleColor ?? 'currentColor';
  const variantBackdropStyle = getVariantBackdropStyle(variant, tintColor, backgroundColor);
  const effectiveParticleColor =
    particleColor ?? (variant === 'solid' && !backgroundColor ? '#FFF6DF' : undefined);
  const sizeMultiplier = resolveSizeMultiplier(particleSize);

  const [uncontrolledRevealed, setUncontrolledRevealed] = useState<boolean>(defaultRevealed);
  const [localOverride, setLocalOverride] = useState<{
    value: boolean;
    revision: number;
  } | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const hasValidOverride =
    privacyCtx !== null &&
    localOverride !== null &&
    localOverride.revision === privacyCtx.revision;

  const baseRevealed = isControlled
    ? revealed
    : privacyCtx !== null
      ? hasValidOverride
        ? localOverride.value
        : privacyCtx.isRevealed
      : uncontrolledRevealed;

  const isRevealed =
    revealOn === 'hover' && !isControlled && allowIndividualToggle
      ? baseRevealed || isHovered
      : baseRevealed;

  const containerRef = useRef<HTMLSpanElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const sizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 0,
    height: 0,
    dpr: 1
  });
  const colorRef = useRef<string>('#FFF6DF');

  const phaseRef = useRef<CanvasPhase>(isRevealed ? 'revealed' : 'hidden');
  const transitionStartRef = useRef<number>(0);
  const burstOriginRef = useRef<{ x: number; y: number } | null>(null);
  const prevRevealedRef = useRef<boolean>(isRevealed);
  const [isAnimatingBurst, setIsAnimatingBurst] = useState(false);

  const [isInViewport, setIsInViewport] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );

  const canClickToggle =
    revealOn === 'click' && (!privacyCtx || allowIndividualToggle);

  const captureOriginFromPointer = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    burstOriginRef.current = {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const handleToggle = useCallback(
    (e?: React.MouseEvent<HTMLSpanElement>) => {
      if (!canClickToggle) return;
      if (e && e.clientX !== 0 && e.clientY !== 0) {
        captureOriginFromPointer(e.clientX, e.clientY);
      } else {
        burstOriginRef.current = null;
      }

      const next = !baseRevealed;
      haptics.light();

      if (!isControlled) {
        if (privacyCtx !== null) {
          setLocalOverride({ value: next, revision: privacyCtx.revision });
        } else {
          setUncontrolledRevealed(next);
        }
      }
      onRevealChange?.(next);
    },
    [baseRevealed, canClickToggle, isControlled, onRevealChange, privacyCtx]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLSpanElement>) => {
    if (!canClickToggle) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      burstOriginRef.current = null;
      handleToggle();
    }
  };

  // Resolver color efectivo de las partículas (particleColor > currentColor del contenedor)
  const resolveColor = useCallback(() => {
    if (typeof window === 'undefined') return;
    const el = canvasRef.current ?? containerRef.current;
    if (!el) return;

    if (effectiveParticleColor && !effectiveParticleColor.trim().startsWith('var(')) {
      colorRef.current = effectiveParticleColor;
      return;
    }

    const computed = window.getComputedStyle(el).color;
    if (computed) {
      colorRef.current = computed;
    }
  }, [effectiveParticleColor]);

  // Pausar animación en pestañas en segundo plano
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const handleVisibility = () => setIsTabVisible(!document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Pausar animación cuando el elemento sale del viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setIsInViewport(entry.isIntersecting);
      },
      { rootMargin: '60px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Sincronizar color cuando cambia el tema, className o particleColor
  useEffect(() => {
    resolveColor();
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;

    const observer = new MutationObserver(() => resolveColor());
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme', 'style']
    });
    return () => observer.disconnect();
  }, [resolveColor, className]);

  // Disparar física de dispersión o condensación al cambiar isRevealed
  useEffect(() => {
    if (prevRevealedRef.current === isRevealed) return;
    prevRevealedRef.current = isRevealed;

    if (prefersReducedMotion) {
      phaseRef.current = isRevealed ? 'revealed' : 'hidden';
      setIsAnimatingBurst(false);
      return;
    }

    const { width, height } = sizeRef.current;
    const origin = burstOriginRef.current ?? { x: width / 2, y: height / 2 };
    const particles = particlesRef.current;

    if (isRevealed) {
      const strength = Math.max(0, burstStrength);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - origin.x;
        const dy = p.y - origin.y;
        const dist = Math.hypot(dx, dy) || 1;
        const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.55;
        const proximityBoost = Math.max(0.55, 1.45 - dist / Math.max(width, 60));
        const impulse = (1.5 + Math.random() * 2.2) * proximityBoost * strength;
        p.burstVx = Math.cos(angle) * impulse;
        p.burstVy = Math.sin(angle) * impulse;
      }
      phaseRef.current = 'dispersing';
      transitionStartRef.current = typeof performance !== 'undefined' ? performance.now() : 0;
      setIsAnimatingBurst(true);
    } else {
      if (width > 0 && height > 0) {
        particlesRef.current = createParticles(width, height, density, speed, sizeMultiplier);
      }
      phaseRef.current = 'condensing';
      transitionStartRef.current = typeof performance !== 'undefined' ? performance.now() : 0;
      setIsAnimatingBurst(false);
    }

    burstOriginRef.current = null;
  }, [isRevealed, prefersReducedMotion, density, speed, sizeMultiplier, burstStrength]);

  // Dibujar un frame en el canvas (órbita anclada uniforme — 0 apilamiento en bordes)
  const drawFrame = useCallback((now: number, advance: boolean): boolean => {
    const canvas = canvasRef.current;
    if (!canvas) return false;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    const { width, height, dpr } = sizeRef.current;
    if (width <= 0 || height <= 0) return false;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const phase = phaseRef.current;
    ctx.clearRect(0, 0, width, height);

    if (phase === 'revealed') {
      return false;
    }

    ctx.fillStyle = colorRef.current;
    const particles = particlesRef.current;

    let globalFade = 1;

    if (phase === 'dispersing') {
      const elapsed = Math.max(0, now - transitionStartRef.current);
      const t = Math.min(1, elapsed / DISPERSE_DURATION_MS);
      globalFade = 1 - easeOutCubic(t);

      if (t >= 1) {
        phaseRef.current = 'revealed';
        ctx.clearRect(0, 0, width, height);
        return false;
      }
    } else if (phase === 'condensing') {
      const elapsed = Math.max(0, now - transitionStartRef.current);
      const t = Math.min(1, elapsed / CONDENSE_DURATION_MS);
      globalFade = easeOutCubic(t);
      if (t >= 1) {
        phaseRef.current = 'hidden';
      }
    }

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (advance) {
        if (phase === 'dispersing') {
          p.x += p.burstVx;
          p.y += p.burstVy;
          p.burstVx *= 0.91;
          p.burstVy *= 0.91;
        } else {
          // Órbita Lissajous orgánica anclada a su celda: nunca deriva hacia un costado
          p.x = p.homeX + Math.sin(now * p.orbitFreqX + p.orbitPhaseX) * p.orbitAmpX;
          p.y = p.homeY + Math.cos(now * p.orbitFreqY + p.orbitPhaseY) * p.orbitAmpY;
        }
      }

      const shimmer = advance
        ? 0.45 + 0.55 * Math.sin(now * p.twinkleSpeed + p.twinklePhase)
        : 0.78;
      const alpha = Math.max(0, Math.min(0.95, p.baseAlpha * shimmer * globalFade));
      if (alpha <= 0.015) continue;

      ctx.globalAlpha = alpha;
      const radius = phase === 'dispersing' ? p.radius * (0.75 + 0.25 * globalFade) : p.radius;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    return true;
  }, []);

  // Dimensionar canvas HiDPI/Retina usando tamaño sin escala transform (offsetWidth/offsetHeight)
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || typeof window === 'undefined') return;

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.round(container.offsetWidth || rect.width));
      const height = Math.max(1, Math.round(container.offsetHeight || rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const sizeChanged =
        sizeRef.current.width !== width ||
        sizeRef.current.height !== height ||
        sizeRef.current.dpr !== dpr;

      sizeRef.current = { width, height, dpr };

      if (sizeChanged || particlesRef.current.length === 0) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        resolveColor();
        particlesRef.current = createParticles(width, height, density, speed, sizeMultiplier);
      } else {
        resolveColor();
      }

      drawFrame(typeof performance !== 'undefined' ? performance.now() : 0, false);
    };

    particlesRef.current = [];
    syncSize();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => syncSize());
      ro.observe(container);
      return () => ro.disconnect();
    }
    return undefined;
  }, [density, speed, sizeMultiplier, drawFrame, resolveColor]);

  // Loop de animación: 60fps en dispersión (300ms), throttle `fps` en reposo, 0% CPU al revelar
  useEffect(() => {
    if (isRevealed && !isAnimatingBurst) return;

    if (prefersReducedMotion) {
      drawFrame(0, false);
      return;
    }

    if (!isInViewport || !isTabVisible) return;
    if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
      return;
    }

    const safeFps = Math.max(1, Math.min(60, fps));
    const idleInterval = 1000 / safeFps;
    let rafId = 0;
    let lastFrameTime = 0;

    const tick = (now: number) => {
      const isTransitioning =
        phaseRef.current === 'dispersing' || phaseRef.current === 'condensing';
      const interval = isTransitioning ? 14 : idleInterval;

      if (now - lastFrameTime >= interval) {
        lastFrameTime = now;
        const shouldContinue = drawFrame(now, true);
        if (!shouldContinue) {
          setIsAnimatingBurst(false);
          return;
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isRevealed, isAnimatingBurst, prefersReducedMotion, isInViewport, isTabVisible, fps, drawFrame]);

  const effectiveAriaLabel =
    ariaLabel ??
    (isRevealed ? 'Ocultar dato sensible' : 'Revelar dato sensible protegido');

  const contentTransition = prefersReducedMotion
    ? { duration: 0.18, ease: 'easeOut' as const }
    : isRevealed
      ? { type: 'spring' as const, duration: 0.36, bounce: 0.16 }
      : { type: 'spring' as const, duration: 0.24, bounce: 0.05 };

  const backdropTransition = prefersReducedMotion
    ? { duration: 0.18, ease: 'easeOut' as const }
    : { type: 'spring' as const, duration: 0.3, bounce: 0.1 };

  const resolvedBackdropStyle: React.CSSProperties | null = variantBackdropStyle
    ? {
        ...(borderRadius ? { borderRadius } : undefined),
        ...variantBackdropStyle
      }
    : null;

  return (
    <motion.span
      ref={containerRef}
      role={canClickToggle ? 'button' : undefined}
      tabIndex={canClickToggle ? 0 : undefined}
      aria-pressed={canClickToggle ? isRevealed : undefined}
      aria-label={canClickToggle ? effectiveAriaLabel : ariaLabel}
      onClick={canClickToggle ? handleToggle : undefined}
      onKeyDown={canClickToggle ? handleKeyDown : undefined}
      whileTap={canClickToggle && !prefersReducedMotion ? { scale: 0.96 } : undefined}
      transition={{ type: 'spring', duration: 0.22, bounce: 0.15 }}
      onMouseEnter={
        revealOn === 'hover' && !isControlled && allowIndividualToggle
          ? (e) => {
              captureOriginFromPointer(e.clientX, e.clientY);
              setIsHovered(true);
              onRevealChange?.(true);
            }
          : undefined
      }
      onMouseLeave={
        revealOn === 'hover' && !isControlled && allowIndividualToggle
          ? () => {
              setIsHovered(false);
              onRevealChange?.(false);
            }
          : undefined
      }
      onFocus={
        revealOn === 'hover' && !isControlled && allowIndividualToggle
          ? () => setIsHovered(true)
          : undefined
      }
      onBlur={
        revealOn === 'hover' && !isControlled && allowIndividualToggle
          ? () => setIsHovered(false)
          : undefined
      }
      style={{
        ...(borderRadius ? { borderRadius } : undefined),
        minWidth: !isRevealed && maskedWidth ? maskedWidth : undefined
      }}
      className={cn(
        'relative inline-flex items-center align-baseline tabular-nums rounded-lg overflow-hidden',
        canClickToggle
          ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FBBF24]/70 focus-visible:ring-offset-1 focus-visible:ring-offset-transparent'
          : revealOn === 'hover' && allowIndividualToggle
            ? 'cursor-pointer'
            : 'cursor-default',
        className
      )}
    >
      {/* Contenido real con resorte elástico interrumpible (protegido contra capturas al ocultarse) */}
      <motion.span
        aria-hidden={!isRevealed}
        initial={false}
        animate={
          isRevealed
            ? { opacity: 1, scale: 1, filter: 'blur(0px)' }
            : strictMask
              ? {
                  opacity: 0,
                  scale: prefersReducedMotion ? 1 : 0.94,
                  filter: prefersReducedMotion ? 'blur(0px)' : 'blur(6px)'
                }
              : {
                  opacity: 0.2,
                  scale: prefersReducedMotion ? 1 : 0.97,
                  filter: prefersReducedMotion ? 'blur(0px)' : 'blur(5px)'
                }
        }
        transition={contentTransition}
        className={cn(
          'inline-flex items-center',
          !isRevealed && 'select-none pointer-events-none',
          !isRevealed && strictMask && 'opacity-0'
        )}
      >
        {children}
      </motion.span>

      {/* Cápsula de fondo (hereda border-radius de Tailwind con rounded-[inherit]) */}
      {resolvedBackdropStyle && (
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{
            opacity: isRevealed ? 0 : 1,
            scale: isRevealed && !prefersReducedMotion ? 1.04 : 1
          }}
          transition={backdropTransition}
          style={resolvedBackdropStyle}
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
        />
      )}

      {/* Capa de nube de partículas (permanece activa 300ms durante la dispersión radial física) */}
      <span
        aria-hidden="true"
        style={borderRadius ? { borderRadius } : undefined}
        className={cn(
          'pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]',
          isRevealed && !isAnimatingBurst && 'opacity-0'
        )}
      >
        <canvas
          ref={canvasRef}
          style={effectiveParticleColor ? { color: effectiveParticleColor } : undefined}
          className="block h-full w-full"
        />
      </span>
    </motion.span>
  );
}
