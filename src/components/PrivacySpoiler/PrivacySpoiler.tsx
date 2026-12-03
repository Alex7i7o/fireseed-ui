/* Developed by FireSeed - Fueling Innovation */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';
import { useOptionalPrivacyContext } from './PrivacyContext';
import type { PrivacySpoilerProps } from './PrivacySpoiler.types';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  burstVx: number;
  burstVy: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  twinkleSpeed: number;
}

type CanvasPhase = 'hidden' | 'dispersing' | 'revealed' | 'condensing';

const MIN_PARTICLES = 16;
const MAX_PARTICLES = 260;
const DISPERSE_DURATION_MS = 300;
const CONDENSE_DURATION_MS = 220;

function createParticles(width: number, height: number, density: number, speed: number): Particle[] {
  const area = Math.max(1, width * height);
  const target = Math.round((area / 100) * density);
  const count = Math.max(MIN_PARTICLES, Math.min(MAX_PARTICLES, target));
  const particles: Particle[] = [];

  for (let i = 0; i < count; i++) {
    const isForeground = Math.random() > 0.42;
    const angle = Math.random() * Math.PI * 2;
    const velocity = (0.35 + Math.random() * 0.85) * speed;

    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity,
      burstVx: 0,
      burstVy: 0,
      radius: isForeground ? 1.05 + Math.random() * 0.6 : 0.75 + Math.random() * 0.45,
      baseAlpha: isForeground ? 0.5 + Math.random() * 0.28 : 0.25 + Math.random() * 0.2,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.0018 + Math.random() * 0.0024
    });
  }

  return particles;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Envoltorio de privacidad estilo Telegram Spoiler / Apple Invisible Ink.
 * Combina HTML5 Canvas 2D (nube orgánica + dispersión física radial desde el clic)
 * con Framer Motion springs (feedback táctil, reveal/hide elástico interrumpible).
 */
export function PrivacySpoiler({
  children,
  revealed,
  defaultRevealed = false,
  onRevealChange,
  revealOn = 'click',
  allowIndividualToggle = true,
  strictMask = true,
  maskedWidth,
  particleColor,
  density = 0.18,
  speed = 0.35,
  fps = 30,
  borderRadius = '0.5rem',
  className,
  ariaLabel
}: PrivacySpoilerProps) {
  const privacyCtx = useOptionalPrivacyContext();
  const isControlled = revealed !== undefined;
  const prefersReducedMotion = Boolean(useReducedMotion());

  // Estado local para uso standalone (sin PrivacyProvider)
  const [uncontrolledRevealed, setUncontrolledRevealed] = useState<boolean>(defaultRevealed);

  // Override individual cuando se usa dentro de PrivacyProvider (se resetea automáticamente al cambiar revision global)
  const [localOverride, setLocalOverride] = useState<{
    value: boolean;
    revision: number;
  } | null>(null);

  // Estado temporal para revealOn="hover"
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
  const sizeRef = useRef<{ width: number; height: number }>({ width: 0, height: 0 });
  const colorRef = useRef<string>('#FFF6DF');

  // Estado interno de física del canvas (dispersión/condensación sin re-renders)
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

  // Resolver color efectivo de las partículas (hereda currentColor o usa particleColor)
  const resolveColor = useCallback(() => {
    if (typeof window === 'undefined') return;
    const el = canvasRef.current ?? containerRef.current;
    if (!el) return;

    if (particleColor && !particleColor.trim().startsWith('var(')) {
      colorRef.current = particleColor;
      return;
    }

    const computed = window.getComputedStyle(el).color;
    if (computed) {
      colorRef.current = computed;
    }
  }, [particleColor]);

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

  // Sincronizar color cuando cambia el tema (claro/oscuro o data-theme)
  useEffect(() => {
    resolveColor();
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;

    const observer = new MutationObserver(() => resolveColor());
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'data-theme', 'style']
    });
    return () => observer.disconnect();
  }, [resolveColor]);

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
      // Impulso radial físico desde el punto del clic (o centro)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const dx = p.x - origin.x;
        const dy = p.y - origin.y;
        const dist = Math.hypot(dx, dy) || 1;
        const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.55;
        // Partículas más cercanas al toque reciben un poco más de empuje inicial
        const proximityBoost = Math.max(0.55, 1.5 - dist / Math.max(width, 60));
        const impulse = (1.6 + Math.random() * 2.4) * proximityBoost;
        p.burstVx = Math.cos(angle) * impulse;
        p.burstVy = Math.sin(angle) * impulse;
      }
      phaseRef.current = 'dispersing';
      transitionStartRef.current = typeof performance !== 'undefined' ? performance.now() : 0;
      setIsAnimatingBurst(true);
    } else {
      // Re-generar suavemente si venían dispersas y condensar hacia adentro
      if (width > 0 && height > 0) {
        particlesRef.current = createParticles(width, height, density, speed);
      }
      phaseRef.current = 'condensing';
      transitionStartRef.current = typeof performance !== 'undefined' ? performance.now() : 0;
      setIsAnimatingBurst(false);
    }

    burstOriginRef.current = null;
  }, [isRevealed, prefersReducedMotion, density, speed]);

  // Dibujar un frame en el canvas (soporta reposo, dispersión física y condensación)
  const drawFrame = useCallback((now: number, advance: boolean): boolean => {
    const canvas = canvasRef.current;
    if (!canvas) return false;
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;

    const { width, height } = sizeRef.current;
    if (width <= 0 || height <= 0) return false;

    const phase = phaseRef.current;
    ctx.clearRect(0, 0, width, height);

    if (phase === 'revealed') {
      return false;
    }

    ctx.fillStyle = colorRef.current;
    const particles = particlesRef.current;

    let globalFade = 1;
    let keepRunning = true;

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
          // Fricción orgánica (desaceleración tipo polvo en el aire)
          p.burstVx *= 0.91;
          p.burstVy *= 0.91;
        } else {
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -2) p.x = width + 2;
          else if (p.x > width + 2) p.x = -2;

          if (p.y < -2) p.y = height + 2;
          else if (p.y > height + 2) p.y = -2;
        }
      }

      const shimmer = advance
        ? 0.45 + 0.55 * Math.sin(now * p.twinkleSpeed + p.phase)
        : 0.72;
      const alpha = Math.max(0, Math.min(0.9, p.baseAlpha * shimmer * globalFade));
      if (alpha <= 0.01) continue;

      ctx.globalAlpha = alpha;
      const radius = phase === 'dispersing' ? p.radius * (0.75 + 0.25 * globalFade) : p.radius;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalAlpha = 1;
    return keepRunning;
  }, []);

  // Dimensionar canvas HiDPI/Retina y regenerar partículas ante cambios de tamaño
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || typeof window === 'undefined') return;

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      sizeRef.current = { width, height };
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      resolveColor();
      particlesRef.current = createParticles(width, height, density, speed);
      drawFrame(typeof performance !== 'undefined' ? performance.now() : 0, false);
    };

    syncSize();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => syncSize());
      ro.observe(container);
      return () => ro.disconnect();
    }
    return undefined;
  }, [density, speed, drawFrame, resolveColor]);

  // Loop de animación: 60fps durante la dispersión breve (300ms), throttle a `fps` en reposo, 0% CPU al revelar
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
      // Durante la dispersión/condensación (220-300ms) corre a tasa nativa 60fps para máxima fluidez táctil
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
        borderRadius,
        minWidth: !isRevealed && maskedWidth ? maskedWidth : undefined
      }}
      className={cn(
        'relative inline-flex items-center align-baseline tabular-nums overflow-hidden',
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

      {/* Fondo tintado sutil (se disuelve con spring al revelar) */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{
          opacity: isRevealed ? 0 : 1,
          scale: isRevealed && !prefersReducedMotion ? 1.04 : 1
        }}
        transition={backdropTransition}
        style={{
          borderRadius,
          backgroundColor: 'color-mix(in srgb, currentColor 8%, transparent)'
        }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Capa de nube de partículas (permanece activa 300ms durante la dispersión radial física) */}
      <span
        aria-hidden="true"
        style={{ borderRadius }}
        className={cn(
          'pointer-events-none absolute inset-0 overflow-hidden',
          isRevealed && !isAnimatingBurst && 'opacity-0'
        )}
      >
        <canvas
          ref={canvasRef}
          style={particleColor ? { color: particleColor } : undefined}
          className="block h-full w-full"
        />
      </span>
    </motion.span>
  );
}
