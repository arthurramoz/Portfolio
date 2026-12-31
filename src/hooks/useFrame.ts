'use client';

import { useEffect, useRef } from 'react';

export const useFrame = (
  enabled: boolean,
  onFrame: (elapsed: number) => void,
) => {
  const callback = useRef(onFrame);
  callback.current = onFrame;

  useEffect(() => {
    if (!enabled) return undefined;

    let previous = performance.now();
    let frame = 0;
    const loop = (now: number) => {
      const elapsed = Math.max(0, now - previous);
      previous = now;
      callback.current(elapsed);
      frame = requestAnimationFrame(loop);
    };

    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, [enabled]);
};
