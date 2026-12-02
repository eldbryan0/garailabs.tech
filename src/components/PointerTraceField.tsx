import { useEffect, useRef } from 'react';

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

interface PointerTraceFieldProps {
  tone?: 'light' | 'dark';
  className?: string;
}

const GRID_STEP = 28;
const TRACE_RADIUS = 156;
const MAX_TRAIL = 18;

export function PointerTraceField({
  tone = 'light',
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

    const rgb = tone === 'dark' ? '255, 255, 255' : '15, 15, 14';
    const dotPeakAlpha = tone === 'dark' ? 0.25 : 0.24;
    const linePeakAlpha = tone === 'dark' ? 0.14 : 0.13;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    const trail: TrailPoint[] = [];

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    const draw = () => {
      rafId = 0;
      ctx.clearRect(0, 0, width, height);

      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.028;
        if (trail[i].life <= 0) {
          trail.splice(i, 1);
        }
      }

      if (trail.length === 0) return;

      let minX = width;
      let maxX = 0;
      let minY = height;
      let maxY = 0;
      for (const pt of trail) {
        if (pt.x - TRACE_RADIUS < minX) minX = pt.x - TRACE_RADIUS;
        if (pt.x + TRACE_RADIUS > maxX) maxX = pt.x + TRACE_RADIUS;
        if (pt.y - TRACE_RADIUS < minY) minY = pt.y - TRACE_RADIUS;
        if (pt.y + TRACE_RADIUS > maxY) maxY = pt.y + TRACE_RADIUS;
      }

      const startCol = Math.max(0, Math.floor(minX / GRID_STEP));
      const endCol = Math.min(Math.ceil(width / GRID_STEP), Math.ceil(maxX / GRID_STEP));
      const startRow = Math.max(0, Math.floor(minY / GRID_STEP));
      const endRow = Math.min(Math.ceil(height / GRID_STEP), Math.ceil(maxY / GRID_STEP));

      for (let row = startRow; row <= endRow; row++) {
        const gy = row * GRID_STEP;
        for (let col = startCol; col <= endCol; col++) {
          const gx = col * GRID_STEP;
          let peak = 0;

          for (let i = 0; i < trail.length; i++) {
            const pt = trail[i];
            const dx = gx - pt.x;
            const dy = gy - pt.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < TRACE_RADIUS * TRACE_RADIUS) {
              const falloff = 1 - Math.sqrt(distSq) / TRACE_RADIUS;
              const strength = falloff * falloff * pt.life;
              if (strength > peak) peak = strength;
            }
          }

          if (peak > 0.018) {
            const radius = 1.15 + peak * 1.65;
            ctx.fillStyle = `rgba(${rgb}, ${(peak * dotPeakAlpha).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(gx, gy, radius, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      if (trail.length > 1) {
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1];
          const curr = trail[i];
          const alpha = Math.min(prev.life, curr.life) * linePeakAlpha;
          if (alpha > 0.008) {
            ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(curr.x, curr.y);
            ctx.stroke();
          }
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    // Listen on window passively so pointer traces seamlessly even across non-interactive layers,
    // while immediately short-circuiting at 0% CPU for every section outside the cursor rect.
    const onPointerMove = (event: PointerEvent) => {
      const rect = parent.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        return;
      }

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const last = trail[trail.length - 1];
      if (last) {
        const dist = Math.hypot(x - last.x, y - last.y);
        if (dist < 5) return;
      }

      trail.push({ x, y, life: 1 });
      if (trail.length > MAX_TRAIL) {
        trail.shift();
      }

      if (!rafId) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [tone]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-[1] h-full w-full ${className}`}
    />
  );
}
