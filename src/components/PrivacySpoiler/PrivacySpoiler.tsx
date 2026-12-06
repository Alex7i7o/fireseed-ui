/* Developed by FireSeed - Fueling Innovation */
import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { haptics } from '../../utils/haptics';
import { FS_EASE_EXPO } from '../../utils/motion';
import { useFireSeedMotion } from '../Provider';
import { useOptionalPrivacyContext } from './usePrivacyMode';
import type {
  PrivacySpoilerAnimation,
  PrivacySpoilerParticleSize,
  PrivacySpoilerProps,
  PrivacySpoilerVariant
} from './PrivacySpoiler.types';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const CANVAS_FALLBACK_COLOR = 'rgb(255, 246, 223)';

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
  /** Estado frente a la onda circular expansiva */
  waveDist: number;
  waveTriggeredAt: number | null;
  radius: number;
  baseAlpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
}

type CanvasPhase = 'hidden' | 'dispersing' | 'revealed' | 'condensing';

const MIN_PARTICLES = 32;
const MAX_PARTICLES = 340;

const ANIMATION_TIMINGS: Record<
  PrivacySpoilerAnimation,
  { revealMs: number; condenseMs: number }
> = {
  burst: { revealMs: 460, condenseMs: 340 },
  ripple: { revealMs: 700, condenseMs: 520 },
  sweep: { revealMs: 650, condenseMs: 480 }
};

function resolveTimings(
  animation: PrivacySpoilerAnimation,
  customDuration?: number
): { revealMs: number; condenseMs: number; burstLifeMs: number } {
  const base = ANIMATION_TIMINGS[animation];
  const revealMs =
    typeof customDuration === 'number' && Number.isFinite(customDuration)
      ? Math.max(120, Math.min(3000, customDuration))
      : base.revealMs;
  const condenseMs =
    typeof customDuration === 'number' && Number.isFinite(customDuration)
      ? Math.max(100, Math.round(revealMs * 0.74))
      : base.condenseMs;
  const burstLifeMs = Math.max(180, Math.min(700, Math.round(revealMs * 0.48)));
  return { revealMs, condenseMs, burstLifeMs };
}

function resolveDefaultAnimation(variant: PrivacySpoilerVariant): PrivacySpoilerAnimation {
  switch (variant) {
    case 'solid':
      return 'ripple';
    case 'ghost':
      return 'sweep';
    case 'pill':
    default:
      return 'burst';
  }
}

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
        waveDist: 0,
        waveTriggeredAt: null,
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
        backgroundColor: customBackground ?? 'var(--color-card)'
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
  animation,
  revealAnimation,
  hideAnimation,
  animationDuration,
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
  ariaLabel,
  hideAriaLabel = 'Ocultar dato sensible',
  revealAriaLabel = 'Revelar dato sensible protegido'
}: PrivacySpoilerProps) {
  const privacyCtx = useOptionalPrivacyContext();
  const isControlled = revealed !== undefined;
  const m = useFireSeedMotion();
  const prefersReducedMotion = m.reduced;

  const fallbackAnimation: PrivacySpoilerAnimation =
    animation ?? resolveDefaultAnimation(variant);
  const effectiveRevealAnimation: PrivacySpoilerAnimation =
    revealAnimation ?? fallbackAnimation;
  const effectiveHideAnimation: PrivacySpoilerAnimation =
    hideAnimation ?? fallbackAnimation;

  const tintColor = particleColor ?? 'currentColor';
  const variantBackdropStyle = getVariantBackdropStyle(variant, tintColor, backgroundColor);
  const effectiveParticleColor =
    particleColor ??
    (variant === 'solid' && !backgroundColor ? 'var(--color-foreground)' : undefined);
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
  const contentRef = useRef<HTMLSpanElement | null>(null);
  const backdropRef = useRef<HTMLSpanElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const sizeRef = useRef<{ width: number; height: number; dpr: number; left: number | null }>({
    width: 0,
    height: 0,
    dpr: 1,
    left: null
  });
  const colorRef = useRef<string>(CANVAS_FALLBACK_COLOR);

  const phaseRef = useRef<CanvasPhase>(isRevealed ? 'revealed' : 'hidden');
  const transitionStartRef = useRef<number>(0);
  const burstOriginRef = useRef<{ x: number; y: number } | null>(null);
  const activeWaveRef = useRef<{
    animation: PrivacySpoilerAnimation;
    x: number;
    y: number;
    maxRadius: number;
    width: number;
  }>({
    animation: effectiveRevealAnimation,
    x: 0,
    y: 0,
    maxRadius: 120,
    width: 120
  });
  const revealAnimationRef = useRef<PrivacySpoilerAnimation>(effectiveRevealAnimation);
  const hideAnimationRef = useRef<PrivacySpoilerAnimation>(effectiveHideAnimation);
  const animationDurationRef = useRef<number | undefined>(animationDuration);
  const hoverLeaveTimerRef = useRef<number | null>(null);
  const strictMaskRef = useRef<boolean>(strictMask);
  const burstStrengthRef = useRef<number>(burstStrength);
  const prevRevealedRef = useRef<boolean>(isRevealed);
  const [isAnimatingBurst, setIsAnimatingBurst] = useState(false);

  useIsomorphicLayoutEffect(() => {
    revealAnimationRef.current = effectiveRevealAnimation;
    hideAnimationRef.current = effectiveHideAnimation;
    animationDurationRef.current = animationDuration;
    strictMaskRef.current = strictMask;
    burstStrengthRef.current = burstStrength;
  }, [
    effectiveRevealAnimation,
    effectiveHideAnimation,
    animationDuration,
    strictMask,
    burstStrength
  ]);

  // Limpiar timer de gracia del hover al desmontar
  useEffect(() => {
    return () => {
      if (hoverLeaveTimerRef.current !== null && typeof window !== 'undefined') {
        window.clearTimeout(hoverLeaveTimerRef.current);
      }
    };
  }, []);

  const [isInViewport, setIsInViewport] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );

  const canClickToggle =
    revealOn === 'click' && (!privacyCtx || allowIndividualToggle);
  const canHoverReveal =
    revealOn === 'hover' && !isControlled && allowIndividualToggle;

  const captureOriginFromPointer = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    burstOriginRef.current = {
      x: Math.max(0, Math.min(rect.width, clientX - rect.left)),
      y: Math.max(0, Math.min(rect.height, clientY - rect.top))
    };
  };

  const handleToggle = useCallback(
    (e?: React.MouseEvent<HTMLSpanElement>) => {
      if (!canClickToggle) return;
      if (e && e.detail !== 0) {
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

  // Resolver color efectivo de las partículas (particleColor > currentColor > CSS vars del tema)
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
      return;
    }

    const rootStyles = window.getComputedStyle(document.documentElement);
    const themeColor =
      rootStyles.getPropertyValue('--color-foreground').trim() ||
      rootStyles.getPropertyValue('--color-accent').trim();
    colorRef.current = themeColor || CANVAS_FALLBACK_COLOR;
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

  // Sincronizar máscaras visuales (texto + fondo) según el tipo de animación (burst / ripple / sweep)
  const applyVisualMasks = useCallback(
    (progress: number, phase: CanvasPhase) => {
      const content = contentRef.current;
      const backdrop = backdropRef.current;
      const { animation: anim, x: ox, y: oy, maxRadius, width } = activeWaveRef.current;

      if (phase === 'revealed') {
        if (content) content.style.clipPath = '';
        if (backdrop) {
          backdrop.style.opacity = '0';
          backdrop.style.maskImage = '';
          backdrop.style.removeProperty('-webkit-mask-image');
        }
        return;
      }

      if (phase === 'hidden') {
        if (content) content.style.clipPath = '';
        if (backdrop) {
          backdrop.style.opacity = '1';
          backdrop.style.maskImage = '';
          backdrop.style.removeProperty('-webkit-mask-image');
        }
        return;
      }

      // 1. BURST (clásica): sin recorte direccional, el fondo se desvanece suavemente
      if (anim === 'burst') {
        if (content) content.style.clipPath = '';
        if (backdrop) {
          backdrop.style.maskImage = '';
          backdrop.style.removeProperty('-webkit-mask-image');
          const bgAlpha = phase === 'dispersing' ? 1 - easeOutCubic(progress) : easeOutCubic(progress);
          backdrop.style.opacity = bgAlpha.toFixed(3);
        }
        return;
      }

      // Factor de apertura: 0 -> 1 al revelar, 1 -> 0 al volver a ocultar
      const openFactor = phase === 'dispersing' ? easeOutCubic(progress) : 1 - easeOutCubic(progress);

      // 2. RIPPLE (onda circular desde el punto exacto donde tocás)
      if (anim === 'ripple') {
        const waveR = openFactor * maxRadius;
        if (content) {
          if (strictMaskRef.current) {
            const cx = ox - content.offsetLeft;
            const cy = oy - content.offsetTop;
            content.style.clipPath = `circle(${Math.max(0, waveR).toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`;
          } else {
            content.style.clipPath = '';
          }
        }
        if (backdrop) {
          const inner = Math.max(0, waveR - 16);
          const outer = waveR + 3;
          const mask = `radial-gradient(circle at ${ox.toFixed(1)}px ${oy.toFixed(1)}px, transparent ${inner.toFixed(1)}px, black ${outer.toFixed(1)}px)`;
          backdrop.style.opacity = '1';
          backdrop.style.maskImage = mask;
          backdrop.style.setProperty('-webkit-mask-image', mask);
        }
        return;
      }

      // 3. SWEEP: al revelar barre izquierda -> derecha (0 -> width); al ocultar vuelve derecha -> izquierda (width -> 0)
      const totalSpan = Math.max(1, width) + 22;
      const openX = openFactor * totalSpan;

      if (content) {
        if (strictMaskRef.current) {
          const contentW = Math.max(1, content.offsetWidth || width);
          const localFront = openX - content.offsetLeft;
          const rightInset = Math.max(0, Math.min(contentW, contentW - localFront));
          content.style.clipPath = `inset(0px ${rightInset.toFixed(1)}px 0px 0px)`;
        } else {
          content.style.clipPath = '';
        }
      }

      if (backdrop) {
        backdrop.style.opacity = '1';
        const mask = `linear-gradient(to right, transparent ${Math.max(0, openX - 18).toFixed(1)}px, black ${(openX + 4).toFixed(1)}px)`;
        backdrop.style.maskImage = mask;
        backdrop.style.setProperty('-webkit-mask-image', mask);
      }
    },
    []
  );

  // Disparar transición (burst / ripple / sweep) sin flash de 1 frame
  useIsomorphicLayoutEffect(() => {
    if (prevRevealedRef.current === isRevealed) return;
    prevRevealedRef.current = isRevealed;

    if (prefersReducedMotion) {
      phaseRef.current = isRevealed ? 'revealed' : 'hidden';
      applyVisualMasks(1, phaseRef.current);
      setIsAnimatingBurst(false);
      burstOriginRef.current = null;
      return;
    }

    const container = containerRef.current;
    const width =
      sizeRef.current.width ||
      (container ? Math.max(1, Math.round(container.offsetWidth || container.getBoundingClientRect().width)) : 120);
    const height =
      sizeRef.current.height ||
      (container ? Math.max(1, Math.round(container.offsetHeight || container.getBoundingClientRect().height)) : 32);

    const origin = burstOriginRef.current ?? { x: width / 2, y: height / 2 };
    const maxRadius =
      Math.hypot(Math.max(origin.x, width - origin.x), Math.max(origin.y, height - origin.y)) + 18;
    const anim = isRevealed ? revealAnimationRef.current : hideAnimationRef.current;

    activeWaveRef.current = {
      animation: anim,
      x: origin.x,
      y: origin.y,
      maxRadius,
      width
    };
    const now = typeof performance !== 'undefined' ? performance.now() : 0;

    if (isRevealed) {
      const particles = particlesRef.current;
      const strength = Math.max(0, burstStrengthRef.current);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.waveTriggeredAt = null;

        if (anim === 'sweep') {
          p.waveDist = p.x;
          p.burstVx = (2.2 + Math.random() * 2.6) * strength;
          p.burstVy = (Math.random() - 0.5) * 1.6 * strength;
        } else {
          const dx = p.x - origin.x;
          const dy = p.y - origin.y;
          const dist = Math.hypot(dx, dy);
          const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.48;
          const proximityBoost =
            anim === 'burst' ? Math.max(0.6, 1.5 - dist / Math.max(width, 60)) : 1.1;
          const impulse = (1.85 + Math.random() * 2.45) * proximityBoost * strength;
          p.waveDist = dist;
          p.burstVx = Math.cos(angle) * impulse;
          p.burstVy = Math.sin(angle) * impulse;
        }
      }
      phaseRef.current = 'dispersing';
      transitionStartRef.current = now;
      applyVisualMasks(0, 'dispersing');
      setIsAnimatingBurst(true);
    } else {
      if (width > 0 && height > 0) {
        const nextParticles = createParticles(width, height, density, speed, sizeMultiplier);
        for (let i = 0; i < nextParticles.length; i++) {
          const p = nextParticles[i];
          p.waveDist =
            anim === 'sweep'
              ? p.homeX
              : Math.hypot(p.homeX - origin.x, p.homeY - origin.y);
          p.waveTriggeredAt = null;
        }
        particlesRef.current = nextParticles;
      }
      phaseRef.current = 'condensing';
      transitionStartRef.current = now;
      applyVisualMasks(0, 'condensing');
      setIsAnimatingBurst(false);
    }

    burstOriginRef.current = null;
  }, [isRevealed, prefersReducedMotion, density, speed, sizeMultiplier, applyVisualMasks]);

  // Dibujar un frame en el canvas (órbita anclada + burst / ripple / sweep sincronizado)
  const drawFrame = useCallback(
    (now: number, advance: boolean): boolean => {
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
        applyVisualMasks(1, 'revealed');
        return false;
      }

      ctx.fillStyle = colorRef.current;
      const particles = particlesRef.current;
      const { animation: anim, x: ox, y: oy, maxRadius } = activeWaveRef.current;
      const timings = resolveTimings(anim, animationDurationRef.current);

      let progress = 0;
      let frontDist: number | null = null;
      let burstGlobalFade = 1;

      if (phase === 'dispersing') {
        const elapsed = Math.max(0, now - transitionStartRef.current);
        progress = Math.min(1, elapsed / timings.revealMs);
        applyVisualMasks(progress, 'dispersing');

        if (anim === 'burst') {
          burstGlobalFade = 1 - easeOutCubic(progress);
          if (progress >= 1) {
            phaseRef.current = 'revealed';
            applyVisualMasks(1, 'revealed');
            ctx.clearRect(0, 0, width, height);
            return false;
          }
        } else {
          const span = anim === 'ripple' ? maxRadius : width + 22;
          frontDist = easeOutCubic(progress) * span;

          if (elapsed >= timings.revealMs + timings.burstLifeMs * 0.65) {
            phaseRef.current = 'revealed';
            applyVisualMasks(1, 'revealed');
            ctx.clearRect(0, 0, width, height);
            return false;
          }
        }
      } else if (phase === 'condensing') {
        const elapsed = Math.max(0, now - transitionStartRef.current);
        progress = Math.min(1, elapsed / timings.condenseMs);

        if (progress >= 1) {
          phaseRef.current = 'hidden';
          applyVisualMasks(1, 'hidden');
          frontDist = null;
          burstGlobalFade = 1;
        } else {
          applyVisualMasks(progress, 'condensing');
          if (anim === 'burst') {
            burstGlobalFade = easeOutCubic(progress);
          } else {
            // Ripple cierra hacia el origen y sweep barre de derecha -> izquierda (width -> 0)
            const span = anim === 'ripple' ? maxRadius : width + 22;
            frontDist = (1 - easeOutCubic(progress)) * span;
          }
        }
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let localFade = 1;
        let radiusScale = 1;

        if (phase === 'dispersing') {
          if (anim === 'burst') {
            if (advance) {
              p.x += p.burstVx;
              p.y += p.burstVy;
              p.burstVx *= 0.91;
              p.burstVy *= 0.91;
            }
            localFade = burstGlobalFade;
            radiusScale = 0.75 + 0.25 * burstGlobalFade;
          } else if (frontDist !== null) {
            if (p.waveTriggeredAt === null && p.waveDist <= frontDist) {
              p.waveTriggeredAt = now;
            }

            if (p.waveTriggeredAt !== null) {
              const life = Math.min(1, Math.max(0, (now - p.waveTriggeredAt) / timings.burstLifeMs));
              if (life >= 1) continue;
              if (advance) {
                p.x += p.burstVx;
                p.y += p.burstVy;
                p.burstVx *= 0.91;
                p.burstVy *= 0.91;
              }
              localFade = 1 - life * life;
              radiusScale = 1.15 - 0.45 * life;
            } else if (advance) {
              p.x = p.homeX + Math.sin(now * p.orbitFreqX + p.orbitPhaseX) * p.orbitAmpX;
              p.y = p.homeY + Math.cos(now * p.orbitFreqY + p.orbitPhaseY) * p.orbitAmpY;
            }
          }
        } else {
          if (advance) {
            p.x = p.homeX + Math.sin(now * p.orbitFreqX + p.orbitPhaseX) * p.orbitAmpX;
            p.y = p.homeY + Math.cos(now * p.orbitFreqY + p.orbitPhaseY) * p.orbitAmpY;
          }
          if (phase === 'condensing') {
            if (anim === 'burst') {
              localFade = burstGlobalFade;
            } else if (frontDist !== null) {
              // Tanto en ripple como en sweep (derecha -> izquierda), aparecen las partículas donde waveDist >= frontDist
              const edgeDist = p.waveDist - frontDist;
              if (edgeDist < -4) continue;
              localFade = Math.min(1, Math.max(0, (edgeDist + 4) / 20));
            }
          }
        }

        const shimmer = advance
          ? 0.45 + 0.55 * Math.sin(now * p.twinkleSpeed + p.twinklePhase)
          : 0.78;
        const alpha = Math.max(0, Math.min(0.95, p.baseAlpha * shimmer * localFade));
        if (alpha <= 0.015) continue;

        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * radiusScale, 0, Math.PI * 2);
        ctx.fill();
      }

      // Frente luminoso sutil para ripple (anillo circular) o sweep (haz vertical izquierda -> derecha)
      if (frontDist !== null && progress < 0.96 && (phase === 'dispersing' || (phase === 'condensing' && anim === 'sweep'))) {
        const lineAlpha = (1 - progress) * 0.28;
        if (lineAlpha > 0.01) {
          ctx.strokeStyle = colorRef.current;
          ctx.lineWidth = 1.5;
          ctx.globalAlpha = lineAlpha;
          ctx.beginPath();
          if (anim === 'ripple') {
            ctx.arc(ox, oy, frontDist, 0, Math.PI * 2);
          } else if (anim === 'sweep') {
            ctx.moveTo(frontDist, 0);
            ctx.lineTo(frontDist, height);
          }
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      return true;
    },
    [applyVisualMasks]
  );

  // Dimensionar canvas HiDPI/Retina preservando partículas vivas durante la dispersión
  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || typeof window === 'undefined') return;

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.round(container.offsetWidth || rect.width));
      const height = Math.max(1, Math.round(container.offsetHeight || rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const prevWidth = sizeRef.current.width;
      const prevHeight = sizeRef.current.height;
      const prevLeft = sizeRef.current.left;
      const sizeChanged =
        prevWidth !== width ||
        prevHeight !== height ||
        sizeRef.current.dpr !== dpr;

      sizeRef.current = { width, height, dpr, left: rect.left };

      if (sizeChanged || particlesRef.current.length === 0) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        resolveColor();

        const phase = phaseRef.current;
        if (phase === 'dispersing' && particlesRef.current.length > 0) {
          // ¡CRÍTICO! Nunca destruir las partículas explotando/barriendo cuando cambia maskedWidth
          const shiftX = prevLeft !== null ? prevLeft - rect.left : 0;
          if (shiftX !== 0) {
            const liveParticles = particlesRef.current;
            for (let i = 0; i < liveParticles.length; i++) {
              liveParticles[i].x += shiftX;
              liveParticles[i].homeX += shiftX;
            }
            activeWaveRef.current.x += shiftX;
          }
          activeWaveRef.current.width = width;
        } else {
          const nextParticles = createParticles(width, height, density, speed, sizeMultiplier);
          if (phase === 'condensing') {
            const { animation: anim, x: ox, y: oy } = activeWaveRef.current;
            activeWaveRef.current.width = width;
            activeWaveRef.current.maxRadius =
              Math.hypot(Math.max(ox, width - ox), Math.max(oy, height - oy)) + 18;
            for (let i = 0; i < nextParticles.length; i++) {
              const p = nextParticles[i];
              p.waveDist =
                anim === 'sweep'
                  ? p.homeX
                  : Math.hypot(p.homeX - ox, p.homeY - oy);
              p.waveTriggeredAt = null;
            }
          }
          particlesRef.current = nextParticles;
        }
      } else {
        resolveColor();
      }

      drawFrame(typeof performance !== 'undefined' ? performance.now() : 0, false);
    };

    if (phaseRef.current !== 'dispersing') {
      particlesRef.current = [];
    }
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
    ariaLabel ?? (isRevealed ? hideAriaLabel : revealAriaLabel);

  const activeTransitionAnim = isRevealed ? effectiveRevealAnimation : effectiveHideAnimation;
  const isMaskedWave = activeTransitionAnim === 'ripple' || activeTransitionAnim === 'sweep';
  const currentTimings = resolveTimings(activeTransitionAnim, animationDuration);
  const revealSec = currentTimings.revealMs / 1000;
  const condenseSec = currentTimings.condenseMs / 1000;

  const contentTransition = prefersReducedMotion
    ? m.backdrop
    : isRevealed
      ? isMaskedWave
        ? {
            opacity: { duration: 0.08, ease: FS_EASE_EXPO },
            filter: { duration: Math.min(0.45, revealSec * 0.45), ease: FS_EASE_EXPO },
            scale: { type: 'spring' as const, duration: Math.max(0.28, Math.min(0.65, revealSec * 0.65)), bounce: 0.12 }
          }
        : {
            opacity: { duration: Math.max(0.14, revealSec * 0.65), ease: FS_EASE_EXPO },
            filter: { duration: Math.max(0.16, revealSec * 0.7), ease: FS_EASE_EXPO },
            scale: { type: 'spring' as const, duration: Math.max(0.24, Math.min(0.7, revealSec * 0.9)), bounce: 0.16 }
          }
      : isMaskedWave
        ? {
            opacity: { delay: Math.max(0.08, condenseSec - 0.14), duration: 0.14, ease: FS_EASE_EXPO },
            filter: { duration: Math.min(0.35, condenseSec * 0.5), ease: FS_EASE_EXPO },
            scale: { type: 'spring' as const, duration: Math.max(0.22, Math.min(0.55, condenseSec * 0.65)), bounce: 0.05 }
          }
        : {
            opacity: { duration: Math.max(0.14, condenseSec * 0.65), ease: FS_EASE_EXPO },
            filter: { duration: Math.max(0.14, condenseSec * 0.65), ease: FS_EASE_EXPO },
            scale: { type: 'spring' as const, duration: Math.max(0.2, condenseSec * 0.75), bounce: 0.05 }
          };

  const resolvedBackdropStyle: React.CSSProperties | null = variantBackdropStyle
    ? {
        ...(borderRadius ? { borderRadius } : undefined),
        ...variantBackdropStyle
      }
    : null;

  const hasBackdrop = resolvedBackdropStyle !== null;

  // Asegurar visibilidad inicial del backdrop al montar o al cambiar de variante (ej. ghost -> solid)
  useIsomorphicLayoutEffect(() => {
    const backdrop = backdropRef.current;
    if (!backdrop) return;
    if (phaseRef.current === 'revealed') {
      backdrop.style.opacity = '0';
      backdrop.style.maskImage = '';
      backdrop.style.removeProperty('-webkit-mask-image');
    } else if (phaseRef.current === 'hidden') {
      backdrop.style.opacity = '1';
      backdrop.style.maskImage = '';
      backdrop.style.removeProperty('-webkit-mask-image');
    }
  }, [hasBackdrop]);

  return (
    <motion.span
      ref={containerRef}
      role={canClickToggle ? 'button' : undefined}
      tabIndex={canClickToggle || canHoverReveal ? 0 : undefined}
      aria-pressed={canClickToggle ? isRevealed : undefined}
      aria-label={canClickToggle || canHoverReveal ? effectiveAriaLabel : ariaLabel}
      onClick={canClickToggle ? handleToggle : undefined}
      onKeyDown={canClickToggle ? handleKeyDown : undefined}
      whileTap={canClickToggle && !prefersReducedMotion ? { scale: 0.96 } : undefined}
      transition={{ type: 'spring', duration: 0.22, bounce: 0.15 }}
      onMouseEnter={
        canHoverReveal
          ? (e) => {
              if (hoverLeaveTimerRef.current !== null && typeof window !== 'undefined') {
                window.clearTimeout(hoverLeaveTimerRef.current);
                hoverLeaveTimerRef.current = null;
              }
              if (!isHovered) {
                captureOriginFromPointer(e.clientX, e.clientY);
                setIsHovered(true);
                onRevealChange?.(true);
              }
            }
          : undefined
      }
      onMouseLeave={
        canHoverReveal
          ? (e) => {
              const leaveX = e.clientX;
              const leaveY = e.clientY;
              if (typeof window === 'undefined') {
                setIsHovered(false);
                onRevealChange?.(false);
                return;
              }
              if (hoverLeaveTimerRef.current !== null) {
                window.clearTimeout(hoverLeaveTimerRef.current);
              }
              hoverLeaveTimerRef.current = window.setTimeout(() => {
                hoverLeaveTimerRef.current = null;
                captureOriginFromPointer(leaveX, leaveY);
                setIsHovered(false);
                onRevealChange?.(false);
              }, 80);
            }
          : undefined
      }
      onFocus={
        canHoverReveal
          ? () => {
              if (hoverLeaveTimerRef.current !== null && typeof window !== 'undefined') {
                window.clearTimeout(hoverLeaveTimerRef.current);
                hoverLeaveTimerRef.current = null;
              }
              burstOriginRef.current = null;
              if (!isHovered) {
                setIsHovered(true);
                onRevealChange?.(true);
              }
            }
          : undefined
      }
      onBlur={
        canHoverReveal
          ? () => {
              burstOriginRef.current = null;
              if (isHovered) {
                setIsHovered(false);
                onRevealChange?.(false);
              }
            }
          : undefined
      }
      style={{
        ...(borderRadius ? { borderRadius } : undefined),
        // Mantenemos maskedWidth constante (oculto y revelado) para garantizar 0 layout shift en tarjetas y tablas
        minWidth: maskedWidth || undefined
      }}
      className={cn(
        'relative inline-flex items-center align-baseline tabular-nums rounded-lg overflow-hidden',
        canClickToggle || canHoverReveal
          ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/70 focus-visible:ring-offset-1 focus-visible:ring-offset-transparent'
          : 'cursor-default',
        className
      )}
    >
      {/* Contenido real con revelado circular desde el punto tocado + resorte sutil */}
      <motion.span
        ref={contentRef}
        aria-hidden={!isRevealed}
        inert={!isRevealed ? true : undefined}
        initial={false}
        animate={
          isRevealed
            ? { opacity: 1, scale: 1, filter: 'blur(0px)' }
            : strictMask
              ? {
                  opacity: 0,
                  scale: prefersReducedMotion ? 1 : 0.96,
                  filter: prefersReducedMotion ? 'blur(0px)' : 'blur(3px)'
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

      {/* Cápsula de fondo recortada dinámicamente por la onda circular desde el punto tocado */}
      {resolvedBackdropStyle && (
        <span
          ref={backdropRef}
          aria-hidden="true"
          style={resolvedBackdropStyle}
          className={cn(
            'pointer-events-none absolute inset-0 rounded-[inherit]',
            prefersReducedMotion && 'transition-opacity duration-200'
          )}
        />
      )}

      {/* Capa de nube de partículas con frente de onda circular sincronizado */}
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
