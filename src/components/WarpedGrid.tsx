import { useEffect, useRef } from 'react';
import { usePointerCapabilities } from '../hooks/usePointerCapabilities';

interface WarpedGridProps {
  className?: string;
}

/**
 * Interactive HTML5 Canvas wireframe grid behind the hero.
 * Smoothly warps vertices into a radial gravity well around the user's cursor.
 * Gracefully degrades to a static crisp grid on touch devices or reduced motion.
 */
export function WarpedGrid({ className = '' }: WarpedGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { enableHeavyCursorFx } = usePointerCapabilities();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const pointer = {
      targetX: -9999,
      targetY: -9999,
      x: -9999,
      y: -9999,
      active: false,
      strength: 0,
      targetStrength: 0,
    };

    const GRID_SIZE = 44;
    const WELL_RADIUS = 240;
    const WELL_PULL = 30;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const warpPoint = (gx: number, gy: number) => {
      if (!enableHeavyCursorFx || pointer.strength < 0.01) {
        return { x: gx, y: gy, intensity: 0 };
      }
      const dx = pointer.x - gx;
      const dy = pointer.y - gy;
      const dist = Math.hypot(dx, dy);

      if (dist >= WELL_RADIUS || dist < 0.001) {
        return { x: gx, y: gy, intensity: 0 };
      }

      const norm = 1 - dist / WELL_RADIUS;
      const falloff = norm * norm;
      const pull = falloff * WELL_PULL * pointer.strength;

      return {
        x: gx + (dx / dist) * pull,
        y: gy + (dy / dist) * pull,
        intensity: falloff * pointer.strength,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (enableHeavyCursorFx) {
        pointer.x += (pointer.targetX - pointer.x) * 0.14;
        pointer.y += (pointer.targetY - pointer.y) * 0.14;
        pointer.strength += (pointer.targetStrength - pointer.strength) * 0.12;
      }

      const cols = Math.ceil(width / GRID_SIZE) + 2;
      const rows = Math.ceil(height / GRID_SIZE) + 2;
      const offsetX = ((width % GRID_SIZE) / 2) - GRID_SIZE;
      const offsetY = ((height % GRID_SIZE) / 2) - GRID_SIZE;

      // Precompute warped lattice
      const points: { x: number; y: number; intensity: number }[][] = [];
      for (let r = 0; r < rows; r++) {
        const rowPts: { x: number; y: number; intensity: number }[] = [];
        const gy = offsetY + r * GRID_SIZE;
        for (let c = 0; c < cols; c++) {
          const gx = offsetX + c * GRID_SIZE;
          rowPts.push(warpPoint(gx, gy));
        }
        points.push(rowPts);
      }

      // Draw horizontal & vertical segments
      ctx.lineWidth = 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const p = points[r][c];

          if (c < cols - 1) {
            const right = points[r][c + 1];
            const glow = Math.max(p.intensity, right.intensity);
            ctx.strokeStyle =
              glow > 0.05
                ? `rgba(34, 211, 238, ${0.055 + glow * 0.24})`
                : 'rgba(244, 244, 246, 0.048)';
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(right.x, right.y);
            ctx.stroke();
          }

          if (r < rows - 1) {
            const down = points[r + 1][c];
            const glow = Math.max(p.intensity, down.intensity);
            ctx.strokeStyle =
              glow > 0.05
                ? `rgba(34, 211, 238, ${0.055 + glow * 0.24})`
                : 'rgba(244, 244, 246, 0.048)';
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(down.x, down.y);
            ctx.stroke();
          }

          // Subtle intersection nodes near gravity well
          if (p.intensity > 0.12) {
            ctx.fillStyle = `rgba(34, 211, 238, ${p.intensity * 0.55})`;
            ctx.fillRect(p.x - 1, p.y - 1, 2, 2);
          }
        }
      }

      // Radial vignette mask so grid fades organically at hero edges
      const gradient = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        Math.min(width, height) * 0.15,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.72
      );
      gradient.addColorStop(0, 'rgba(7, 8, 10, 0)');
      gradient.addColorStop(1, 'rgba(7, 8, 10, 0.92)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      if (enableHeavyCursorFx) {
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    const handlePointerMove = (e: MouseEvent) => {
      if (!enableHeavyCursorFx) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= -80 && x <= rect.width + 80 && y >= -80 && y <= rect.height + 80) {
        pointer.targetX = x;
        pointer.targetY = y;
        pointer.targetStrength = 1;
        if (!pointer.active) {
          pointer.x = x;
          pointer.y = y;
          pointer.active = true;
        }
      } else {
        pointer.targetStrength = 0;
      }
    };

    const handlePointerLeave = () => {
      pointer.targetStrength = 0;
    };

    resize();
    draw();

    window.addEventListener('resize', resize);
    if (enableHeavyCursorFx) {
      window.addEventListener('mousemove', handlePointerMove, { passive: true });
      document.addEventListener('mouseleave', handlePointerLeave);
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [enableHeavyCursorFx]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
