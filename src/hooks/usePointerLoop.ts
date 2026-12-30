'use client';

import { useEffect, useRef } from 'react';

export interface PointerPosition {
  x: number;
  y: number;
}

/** Passo de aproximação: 0 fica parado, 1 vai direto ao alvo. */
export const follow = (
  current: PointerPosition,
  target: PointerPosition,
  ease: number,
): PointerPosition => ({
  x: current.x + (target.x - current.x) * ease,
  y: current.y + (target.y - current.y) * ease,
});

/** Chama `onFrame` a cada quadro com a posição do mouse, só enquanto ativo. */
export const usePointerLoop = (
  enabled: boolean,
  onFrame: (mouse: PointerPosition) => void,
) => {
  const onFrameRef = useRef(onFrame);
  onFrameRef.current = onFrame;

  useEffect(() => {
    if (!enabled) return undefined;

    let mouse: PointerPosition = { x: 0, y: 0 };
    let frame = 0;

    const handleMove = (event: MouseEvent) => {
      mouse = { x: event.clientX, y: event.clientY };
    };
    const loop = () => {
      onFrameRef.current(mouse);
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    frame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);
};
