'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { createSpin, type Spin } from '@/libs/orbit/spin';

interface SpinOptions {
  enabled: boolean;
  getRadius: () => number;
}

export const useSpin = (
  stageRef: RefObject<HTMLElement>,
  { enabled, getRadius }: SpinOptions,
): Spin => {
  const spinRef = useRef<Spin>();
  spinRef.current ??= createSpin();
  const spin = spinRef.current;
  const radiusRef = useRef(getRadius);
  radiusRef.current = getRadius;

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !enabled) return undefined;

    const grab = (event: PointerEvent) => spin.grab(event.clientX);
    const drag = (event: PointerEvent) =>
      spin.drag(event.clientX, radiusRef.current());
    const keepDragFromClicking = (event: MouseEvent) => {
      if (!spin.wasDragged || event.detail === 0) return;
      event.preventDefault();
      event.stopPropagation();
    };

    stage.addEventListener('pointerdown', grab);
    stage.addEventListener('click', keepDragFromClicking, true);
    window.addEventListener('pointermove', drag, { passive: true });
    window.addEventListener('pointerup', spin.release);
    window.addEventListener('pointercancel', spin.release);

    return () => {
      stage.removeEventListener('pointerdown', grab);
      stage.removeEventListener('click', keepDragFromClicking, true);
      window.removeEventListener('pointermove', drag);
      window.removeEventListener('pointerup', spin.release);
      window.removeEventListener('pointercancel', spin.release);
    };
  }, [enabled, spin, stageRef]);

  return spin;
};
