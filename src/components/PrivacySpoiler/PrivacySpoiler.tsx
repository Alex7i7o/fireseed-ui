/* Developed by FireSeed - Fueling Innovation */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';
import { useOptionalPrivacyContext } from './PrivacyContext';
import type { PrivacySpoilerProps } from './PrivacySpoiler.types';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  twinkleSpeed: number;
}

const MIN_PARTICLES = 14;
const MAX_PARTICLES = 260;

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
      radius: isForeground ? 1.05 + Math.random() * 0.6 : 0.75 + Math.random() * 0.45,
      baseAlpha: isForeground ? 0.5 + Math.random() * 0.28 : 0.25 + Math.random() * 0.2,
      phase: Math.random() * Math.PI * 2,
      twinkleSpeed: 0.0018 + Math.random() * 0.0024
    });
  }

  return particles;
}

function getPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Envoltorio de privacidad estilo Telegram Spoiler / Apple Invisible Ink.
 * Renderiza una nube orgánica de partículas sobre HTML5 Canvas 2D (zero-dependencies,
 * multi-navegador, HiDPI/Retina, 0% CPU ocioso) para proteger montos y datos sensibles.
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

  const [isInViewport, setIsInViewport] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(getPrefersReducedMotion);

  const canClickToggle =
    revealOn === 'click' && (!privacyCtx || allowIndividualToggle);

  const handleToggle = useCallback(() => {
    if (!canClickToggle) return;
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
  }, [baseRevealed, canClickToggle, isControlled, onRevealChange, privacyCtx]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLSpanElement>) => {
    if (!canClickToggle) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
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

  // Escuchar cambios de prefers-reduced-motion
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);

    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    return undefined;
  }, []);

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

  // Dibujar un frame en el canvas (reutilizable para animación y frame estático reduced-motion)
  const drawFrame = useCallback(
    (time: number, advance: boolean) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const { width, height } = sizeRef.current;
      if (width <= 0 || height <= 0) return;

      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = colorRef.current;

      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (advance) {
          p.x += p.vx;
          p.y += p.vy;

          // Wrap-around orgánico en bordes
          if (p.x < -2) p.x = width + 2;
          else if (p.x > width + 2) p.x = -2;

          if (p.y < -2) p.y = height + 2;
          else if (p.y > height + 2) p.y = -2;
        }

        const shimmer = advance
          ? 0.45 + 0.55 * Math.sin(time * p.twinkleSpeed + p.phase)
          : 0.72;
        ctx.globalAlpha = Math.max(0.08, Math.min(0.88, p.baseAlpha * shimmer));

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    },
    []
  );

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
      drawFrame(performance.now(), false);
    };

    syncSize();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => syncSize());
      ro.observe(container);
      return () => ro.disconnect();
    }
    return undefined;
  }, [density, speed, drawFrame, resolveColor]);

  // Loop de animación con throttle de FPS y pausa automática (0% CPU ocioso)
  useEffect(() => {
    if (isRevealed) return;

    // En reduced-motion solo dibujamos un frame estático elegante sin bucle
    if (reducedMotion) {
      drawFrame(0, false);
      return;
    }

    if (!isInViewport || !isTabVisible) return;
    if (typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') {
      return;
    }

    const safeFps = Math.max(1, Math.min(60, fps));
    const frameInterval = 1000 / safeFps;
    let rafId = 0;
    let lastFrameTime = 0;

    const tick = (now: number) => {
      if (now - lastFrameTime >= frameInterval) {
        lastFrameTime = now;
        drawFrame(now, true);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isRevealed, reducedMotion, isInViewport, isTabVisible, fps, drawFrame]);

  const effectiveAriaLabel =
    ariaLabel ??
    (isRevealed ? 'Ocultar dato sensible' : 'Revelar dato sensible protegido');

  const transitionTiming = reducedMotion
    ? 'transition-opacity duration-200 ease-out'
    : isRevealed
      ? 'transition-[opacity,transform,filter] duration-[260ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
      : 'transition-[opacity,transform,filter] duration-200 ease-out';

  return (
    <span
      ref={containerRef}
      role={canClickToggle ? 'button' : undefined}
      tabIndex={canClickToggle ? 0 : undefined}
      aria-pressed={canClickToggle ? isRevealed : undefined}
      aria-label={canClickToggle ? effectiveAriaLabel : ariaLabel}
      onClick={canClickToggle ? handleToggle : undefined}
      onKeyDown={canClickToggle ? handleKeyDown : undefined}
      onMouseEnter={
        revealOn === 'hover' && !isControlled && allowIndividualToggle
          ? () => {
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
      {/* Contenido real (protegido contra capturas y selección cuando está oculto) */}
      <span
        aria-hidden={!isRevealed}
        className={cn(
          'inline-flex items-center',
          transitionTiming,
          isRevealed
            ? 'opacity-100 blur-0'
            : strictMask
              ? 'opacity-0 blur-[6px] select-none pointer-events-none'
              : 'opacity-20 blur-[5px] select-none pointer-events-none'
        )}
      >
        {children}
      </span>

      {/* Capa de nube de partículas (HTML5 Canvas 2D + fondo sutil translúcido) */}
      <span
        aria-hidden="true"
        style={{
          borderRadius,
          backgroundColor: 'color-mix(in srgb, currentColor 8%, transparent)'
        }}
        className={cn(
          'pointer-events-none absolute inset-0 overflow-hidden',
          transitionTiming,
          isRevealed
            ? reducedMotion
              ? 'opacity-0'
              : 'opacity-0 scale-[1.04]'
            : 'opacity-100 scale-100'
        )}
      >
        <canvas
          ref={canvasRef}
          style={particleColor ? { color: particleColor } : undefined}
          className="block h-full w-full"
        />
      </span>
    </span>
  );
}
