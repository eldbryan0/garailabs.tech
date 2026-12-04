import { useEffect, useRef } from 'react';
import {
  getSharedFluidEngine,
  type FluidPalette,
  type FluidTone,
} from '../lib/fluidEngine';

interface PointerTraceFieldProps {
  tone?: FluidTone;
  palette?: FluidPalette;
  className?: string;
}

interface FallbackPuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  color: string;
}

const FALLBACK_COLORS: Record<FluidTone, Record<FluidPalette, string[]>> = {
  light: {
    studio: ['15,15,20', '20,71,199', '173,18,46', '209,115,10'],
    crimson: ['173,18,46', '15,15,20', '217,36,61'],
    cobalt: ['15,66,204', '15,15,20', '36,107,235'],
    amber: ['217,128,8', '15,15,20', '235,87,20'],
  },
  dark: {
    studio: ['64,140,255', '245,61,97', '255,184,46', '184,199,235'],
    crimson: ['245,61,97', '210,210,224'],
    cobalt: ['64,140,255', '194,219,255'],
    amber: ['255,184,46', '242,107,41'],
  },
};

export function PointerTraceField({
  tone = 'light',
  palette = 'studio',
  className = '',
}: PointerTraceFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const engine = getSharedFluidEngine();

    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      // Keep target canvas crisp while lightweight (capped at 960px wide for ultra-fast GPU blit)
      const scale = Math.min(1, 960 / Math.max(1, rect.width));
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * scale));
      canvas.height = Math.max(1, Math.floor(height * scale));
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    // Fallback curl-smoke puff state (only used if WebGL float FBOs are unsupported)
    const puffs: FallbackPuff[] = [];
    let fallbackRaf = 0;
    let fallbackColorIdx = 0;

    const drawFallback = () => {
      fallbackRaf = 0;
      const cw = canvas.width;
      const ch = canvas.height;
      ctx.clearRect(0, 0, cw, ch);

      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        // Subtle organic curl drift
        const swirl = Math.sin(p.life * 7 + i) * 0.45;
        p.x += p.vx + swirl;
        p.y += p.vy - Math.cos(p.life * 6 + i) * 0.35;
        p.vx *= 0.94;
        p.vy *= 0.94;
        p.radius += 1.4;
        p.life -= 0.022;
        if (p.life <= 0) {
          puffs.splice(i, 1);
          continue;
        }
        const alpha = p.life * p.life * (tone === 'dark' ? 0.34 : 0.24);
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        grad.addColorStop(0, `rgba(${p.color}, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(${p.color}, ${(alpha * 0.42).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${p.color}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (puffs.length > 0) {
        fallbackRaf = window.requestAnimationFrame(drawFallback);
      }
    };

    let prevNormX: number | null = null;
    let prevNormY: number | null = null;

    const onPointerMove = (event: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;

      if (!inside) {
        prevNormX = null;
        prevNormY = null;
        return;
      }

      // Guard against overlapping stacked sections (e.g. Hero curtain over sticky About):
      // only the topmost visible section under the cursor owns the shared fluid engine.
      const hitEl = document.elementFromPoint(event.clientX, event.clientY);
      if (hitEl && !parent.contains(hitEl)) {
        prevNormX = null;
        prevNormY = null;
        return;
      }

      const normX = (event.clientX - rect.left) / rect.width;
      const normY = (event.clientY - rect.top) / rect.height;

      const dx = prevNormX === null ? 0.002 : normX - prevNormX;
      const dy = prevNormY === null ? 0.002 : normY - prevNormY;
      prevNormX = normX;
      prevNormY = normY;

      // Ignore micro-jitter < 0.0015
      if (Math.hypot(dx, dy) < 0.0015) return;

      if (engine) {
        const aspect = rect.width / Math.max(1, rect.height);
        engine.splat({ canvas, ctx, tone, palette }, normX, normY, dx, dy, aspect);
      } else {
        const colors = FALLBACK_COLORS[tone][palette];
        const color = colors[Math.floor((fallbackColorIdx++ * 0.14) % colors.length)];
        puffs.push({
          x: normX * canvas.width,
          y: normY * canvas.height,
          vx: dx * canvas.width * 0.28,
          vy: dy * canvas.height * 0.28,
          radius: Math.max(24, canvas.width * 0.028),
          life: 1,
          color,
        });
        if (puffs.length > 36) puffs.shift();
        if (!fallbackRaf) {
          fallbackRaf = window.requestAnimationFrame(drawFallback);
        }
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      ro.disconnect();
      if (fallbackRaf) window.cancelAnimationFrame(fallbackRaf);
      if (engine) engine.detachTarget(canvas);
    };
  }, [tone, palette]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[1] h-full w-full ${className}`}
    />
  );
}
