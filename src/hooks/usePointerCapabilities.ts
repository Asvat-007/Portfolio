import { useEffect, useState } from 'react';

export interface PointerCapabilities {
  isTouchDevice: boolean;
  prefersReducedMotion: boolean;
  enableHeavyCursorFx: boolean;
}

export function usePointerCapabilities(): PointerCapabilities {
  const [state, setState] = useState<PointerCapabilities>(() => {
    if (typeof window === 'undefined') {
      return {
        isTouchDevice: false,
        prefersReducedMotion: false,
        enableHeavyCursorFx: true,
      };
    }

    const isTouch =
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(hover: none)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    return {
      isTouchDevice: isTouch,
      prefersReducedMotion: reduced,
      enableHeavyCursorFx: !isTouch && !reduced,
    };
  });

  useEffect(() => {
    const coarseMq = window.matchMedia('(pointer: coarse)');
    const hoverNoneMq = window.matchMedia('(hover: none)');
    const motionMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      const isTouch = coarseMq.matches || hoverNoneMq.matches;
      const reduced = motionMq.matches;
      setState({
        isTouchDevice: isTouch,
        prefersReducedMotion: reduced,
        enableHeavyCursorFx: !isTouch && !reduced,
      });
    };

    update();
    coarseMq.addEventListener('change', update);
    hoverNoneMq.addEventListener('change', update);
    motionMq.addEventListener('change', update);

    return () => {
      coarseMq.removeEventListener('change', update);
      hoverNoneMq.removeEventListener('change', update);
      motionMq.removeEventListener('change', update);
    };
  }, []);

  return state;
}
