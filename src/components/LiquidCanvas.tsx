import { useEffect, useRef } from 'react';

const BRUSH_RADIUS = 143;
const DECAY = 0.016;
const FADE_FRAMES = 120;

/**
 * Generates an offscreen architectural texture for the liquid cursor-reveal layer
 * so the interaction works smoothly at 60fps with zero external image dependencies.
 */
function paintRevealTexture(canvas: HTMLCanvasElement, width: number, height: number) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Deep warm charcoal-and-terracotta studio light field
  const bg = ctx.createLinearGradient(0, 0, width, height);
  bg.addColorStop(0, '#272320');
  bg.addColorStop(0.5, '#191614');
  bg.addColorStop(1, '#2d231d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Soft warm burnt-orange studio light bloom
  const bloom1 = ctx.createRadialGradient(
    width * 0.68,
    height * 0.32,
    0,
    width * 0.68,
    height * 0.32,
    Math.max(width, height) * 0.55
  );
  bloom1.addColorStop(0, 'rgba(207, 128, 71, 0.48)');
  bloom1.addColorStop(0.45, 'rgba(177, 95, 44, 0.22)');
  bloom1.addColorStop(1, 'rgba(10, 10, 10, 0)');
  ctx.fillStyle = bloom1;
  ctx.fillRect(0, 0, width, height);

  const bloom2 = ctx.createRadialGradient(
    width * 0.22,
    height * 0.72,
    0,
    width * 0.22,
    height * 0.72,
    Math.max(width, height) * 0.42
  );
  bloom2.addColorStop(0, 'rgba(241, 240, 238, 0.16)');
  bloom2.addColorStop(1, 'rgba(10, 10, 10, 0)');
  ctx.fillStyle = bloom2;
  ctx.fillRect(0, 0, width, height);

  // Fine architectural coordinate grid
  const step = Math.max(48, Math.round(Math.min(width, height) / 14));
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let x = step; x < width; x += step) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
  }
  for (let y = step; y < height; y += step) {
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
  }
  ctx.stroke();

  // Subtle concentric architectural arcs
  ctx.strokeStyle = 'rgba(207, 128, 71, 0.22)';
  ctx.lineWidth = 1.25;
  const cx = width * 0.65;
  const cy = height * 0.5;
  for (let r = step * 2; r < Math.max(width, height) * 0.7; r += step * 2.4) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
}

export function LiquidCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const container = containerRef.current;
    const mainCanvas = canvasRef.current;
    if (!container || !mainCanvas) return;

    const mainCtx = mainCanvas.getContext('2d');
    if (!mainCtx) return;

    const coverCanvas = document.createElement('canvas');
    const brushCanvas = document.createElement('canvas');
    const brushCtx = brushCanvas.getContext('2d');
    if (!brushCtx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let radius = BRUSH_RADIUS * dpr;
    let diameter = Math.ceil(radius * 2);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width * dpr));
      height = Math.max(1, Math.round(rect.height * dpr));
      radius = BRUSH_RADIUS * dpr;
      diameter = Math.ceil(radius * 2);

      mainCanvas.width = width;
      mainCanvas.height = height;
      coverCanvas.width = width;
      coverCanvas.height = height;
      brushCanvas.width = diameter;
      brushCanvas.height = diameter;

      paintRevealTexture(coverCanvas, width, height);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    const points: Array<{ x: number; y: number }> = [];
    let lastPoint: { x: number; y: number } | null = null;
    let idle = FADE_FRAMES + 1;
    let rafId = 0;

    const startLoop = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const rect = container.getBoundingClientRect();
      const x = (event.clientX - rect.left) * dpr;
      const y = (event.clientY - rect.top) * dpr;

      if (x < -radius || x > width + radius || y < -radius || y > height + radius) {
        lastPoint = null;
        return;
      }

      if (!lastPoint) {
        points.push({ x, y });
        lastPoint = { x, y };
        startLoop();
        return;
      }

      const dx = x - lastPoint.x;
      const dy = y - lastPoint.y;
      const dist = Math.hypot(dx, dy);
      const step = Math.max(radius * 0.3, 1);
      const count = Math.min(Math.ceil(dist / step), 60);

      for (let i = 1; i <= count; i++) {
        const t = i / count;
        points.push({
          x: lastPoint.x + dx * t,
          y: lastPoint.y + dy * t,
        });
      }
      lastPoint = { x, y };
      startLoop();
    };

    const stamp = (x: number, y: number) => {
      const c = diameter / 2;
      brushCtx.clearRect(0, 0, diameter, diameter);
      brushCtx.globalCompositeOperation = 'source-over';

      const grad = brushCtx.createRadialGradient(c, c, 0, c, c, radius);
      grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
      grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.82)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      brushCtx.fillStyle = grad;
      brushCtx.fillRect(0, 0, diameter, diameter);

      brushCtx.globalCompositeOperation = 'source-in';
      brushCtx.drawImage(
        coverCanvas,
        x - c,
        y - c,
        diameter,
        diameter,
        0,
        0,
        diameter,
        diameter
      );

      mainCtx.globalCompositeOperation = 'source-over';
      mainCtx.drawImage(brushCanvas, x - c, y - c);
    };

    const tick = () => {
      rafId = 0;
      const drawing = points.length > 0;
      if (drawing) {
        idle = 0;
      } else {
        idle += 1;
      }

      if (idle <= FADE_FRAMES) {
        const fade = drawing ? DECAY : Math.min(DECAY + idle * 0.004, 0.5);
        mainCtx.globalCompositeOperation = 'destination-out';
        mainCtx.fillStyle = `rgba(0, 0, 0, ${fade})`;
        mainCtx.fillRect(0, 0, width, height);

        if (drawing) {
          for (let i = 0; i < points.length; i++) {
            stamp(points[i].x, points[i].y);
          }
          points.length = 0;
        } else if (idle === FADE_FRAMES) {
          mainCtx.clearRect(0, 0, width, height);
        }

        if (idle < FADE_FRAMES) {
          rafId = requestAnimationFrame(tick);
        }
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={containerRef} className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Always-shown calm architectural stone base surface */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 75% 25%, rgba(255,255,255,0.85) 0%, rgba(236,235,233,0.7) 42%, rgba(201,201,201,0.95) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(17,17,17,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,17,0.06) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Interactive liquid trail canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-80"
      />

      {/* Subtle legibility vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 via-transparent to-white/40"
      />
    </div>
  );
}
