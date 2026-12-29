import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { XRAY_TELEMETRY } from '../data/portfolio';
import { usePointerCapabilities } from '../hooks/usePointerCapabilities';
import { MOTION_EASE_EXPO } from '../motion/tokens';

interface XRayOverlayProps {
  enabled: boolean;
}

/**
 * Flashlight / X-Ray Mode Overlay.
 * Dims the viewport into a pitch-black canvas illuminated by a smooth radial spotlight
 * tracking the cursor at 60fps, revealing hidden system telemetry and stack specs.
 */
export function XRayOverlay({ enabled }: XRayOverlayProps) {
  const veilRef = useRef<HTMLDivElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const coordsRef = useRef<HTMLSpanElement | null>(null);
  const { isTouchDevice, prefersReducedMotion } = usePointerCapabilities();

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;
    const initX = typeof window !== 'undefined' ? window.innerWidth * 0.5 : 500;
    const initY = typeof window !== 'undefined' ? window.innerHeight * 0.4 : 360;

    let targetX = initX;
    let targetY = initY;
    let currentX = initX;
    let currentY = initY;

    const applyCoords = (x: number, y: number) => {
      if (veilRef.current) {
        veilRef.current.style.setProperty('--xray-x', `${x.toFixed(1)}px`);
        veilRef.current.style.setProperty('--xray-y', `${y.toFixed(1)}px`);
      }
      if (reticleRef.current) {
        reticleRef.current.style.transform = `translate3d(${(x - 220).toFixed(1)}px, ${(y - 220).toFixed(1)}px, 0)`;
      }
      if (coordsRef.current) {
        coordsRef.current.textContent = `X:${Math.round(x).toString().padStart(4, '0')} Y:${Math.round(y).toString().padStart(4, '0')}`;
      }
    };

    applyCoords(currentX, currentY);

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      applyCoords(currentX, currentY);
      rafId = window.requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        targetX = e.touches[0].clientX;
        targetY = e.touches[0].clientY;
      }
    };

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(tick);
    }

    if (!isTouchDevice) {
      window.addEventListener('mousemove', onMove, { passive: true });
    } else {
      window.addEventListener('touchmove', onTouchMove, { passive: true });
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onTouchMove);
    };
  }, [enabled, isTouchDevice, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {enabled && (
        <motion.div
          key="xray-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: MOTION_EASE_EXPO }}
          className="pointer-events-none fixed inset-0 z-40"
          aria-hidden="true"
        >
          {/* Pitch-black dimming veil with radial spotlight cutout */}
          <div
            ref={veilRef}
            className="absolute inset-0 bg-[#030406]/92"
            style={{
              WebkitMaskImage:
                'radial-gradient(circle 220px at var(--xray-x, 50%) var(--xray-y, 40%), transparent 0%, rgba(0,0,0,0.42) 56%, black 100%)',
              maskImage:
                'radial-gradient(circle 220px at var(--xray-x, 50%) var(--xray-y, 40%), transparent 0%, rgba(0,0,0,0.42) 56%, black 100%)',
            }}
          />

          {/* Subtle cyan optical reticle ring */}
          {!isTouchDevice && (
            <div
              ref={reticleRef}
              className="absolute left-0 top-0 h-[440px] w-[440px] rounded-full border border-cyan-400/20 shadow-[inset_0_0_48px_rgba(34,211,238,0.06)]"
            >
              <span className="absolute left-1/2 top-2 -translate-x-1/2 font-mono text-[9px] tracking-widest text-cyan-400/70">
                X-RAY // OPTIC
              </span>
            </div>
          )}

          {/* Fixed Bottom-Left Hidden System Telemetry HUD */}
          <div className="absolute bottom-5 left-5 max-w-sm rounded-xl border border-cyan-400/25 bg-[#07090D]/90 p-3.5 backdrop-blur-md sm:bottom-7 sm:left-8">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-2 font-mono text-[10px] tracking-wider text-cyan-300">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400" />
                SYSTEM TELEMETRY // X-RAY ACTIVE
              </span>
              <span ref={coordsRef} className="text-zinc-400">
                X:0000 Y:0000
              </span>
            </div>
            <dl className="mt-2.5 space-y-1.5 font-mono text-[10px]">
              {XRAY_TELEMETRY.map((row) => (
                <div key={row.label} className="flex items-baseline justify-between gap-3">
                  <dt className="text-zinc-500">{row.label}</dt>
                  <dd className="text-right text-zinc-200">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
