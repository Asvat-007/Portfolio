import { useEffect, useRef } from 'react';
import { usePointerCapabilities } from '../hooks/usePointerCapabilities';

interface FollowTextProps {
  text: string;
  className?: string;
}

/**
 * Individual-character 3D perspective tracking headline.
 * Updates DOM transforms directly in a single rAF loop for locked 60fps.
 */
export function FollowText({ text, className = '' }: FollowTextProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const { enableHeavyCursorFx } = usePointerCapabilities();

  useEffect(() => {
    if (!enableHeavyCursorFx) {
      charRefs.current.forEach((el) => {
        if (el) {
          el.style.transform = '';
          el.style.textShadow = '';
        }
      });
      return;
    }

    let rafId = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let isTracking = false;

    const currentRot = charRefs.current.map(() => ({ rx: 0, ry: 0, tz: 0 }));

    const tick = () => {
      const MAX_DEG = 16;
      const RADIUS = 320;

      charRefs.current.forEach((el, idx) => {
        if (!el) return;
        let targetRx = 0;
        let targetRy = 0;
        let targetTz = 0;

        if (isTracking) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = pointerX - cx;
          const dy = pointerY - cy;
          const dist = Math.hypot(dx, dy);

          if (dist < RADIUS) {
            const influence = 1 - dist / RADIUS;
            targetRy = Math.max(-MAX_DEG, Math.min(MAX_DEG, (dx / RADIUS) * 26 * influence));
            targetRx = Math.max(-MAX_DEG, Math.min(MAX_DEG, -(dy / RADIUS) * 26 * influence));
            targetTz = influence * 14;
          }
        }

        const state = currentRot[idx] ?? { rx: 0, ry: 0, tz: 0 };
        state.rx += (targetRx - state.rx) * 0.16;
        state.ry += (targetRy - state.ry) * 0.16;
        state.tz += (targetTz - state.tz) * 0.16;
        currentRot[idx] = state;

        el.style.transform = `perspective(900px) rotateX(${state.rx.toFixed(2)}deg) rotateY(${state.ry.toFixed(2)}deg) translateZ(${state.tz.toFixed(2)}px)`;
        el.style.textShadow =
          state.tz > 2
            ? `0 0 ${Math.round(state.tz * 1.4)}px rgba(34, 211, 238, ${(state.tz / 14) * 0.25})`
            : 'none';
      });

      rafId = window.requestAnimationFrame(tick);
    };

    const handleMove = (e: MouseEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      isTracking = true;
    };

    const handleLeave = () => {
      isTracking = false;
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enableHeavyCursorFx, text]);

  const chars = Array.from(text);

  return (
    <h1
      ref={containerRef}
      aria-label={text}
      className={`font-display select-none tracking-[-0.045em] text-[#F4F4F6] ${className}`}
    >
      {chars.map((char, index) => {
        if (char === ' ') {
          return (
            <span key={`space-${index}`} className="inline-block w-[0.26em]">
              &nbsp;
            </span>
          );
        }
        return (
          <span
            key={`${char}-${index}`}
            ref={(el) => {
              charRefs.current[index] = el;
            }}
            className="inline-block will-change-transform transition-colors duration-200 hover:text-cyan-200"
          >
            {char}
          </span>
        );
      })}
    </h1>
  );
}
