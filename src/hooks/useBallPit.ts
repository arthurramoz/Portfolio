'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { useFrame } from '@/hooks/useFrame';
import { createPit, getBallRadii, type Pit } from '@/libs/pit/pit';

export const PIT_BALL = '[data-pit-ball]';

const NAMED_RADIUS = 58;

export const useBallPit = (
  pitRef: RefObject<HTMLDivElement>,
  levels: number[],
  enabled: boolean,
) => {
  const pit = useRef<Pit | null>(null);
  const seen = useRef(false);
  const width = useRef(0);

  useEffect(() => {
    const element = pitRef.current;
    if (!element || !enabled) return undefined;

    const balls = Array.from(element.querySelectorAll<HTMLElement>(PIT_BALL));

    const build = () => {
      if (element.clientWidth === width.current) return;
      width.current = element.clientWidth;
      const radii = getBallRadii(
        levels,
        element.clientWidth,
        element.clientHeight,
      );
      element.dataset.named = String(Math.max(...radii) >= NAMED_RADIUS);
      balls.forEach((ball, index) => {
        ball.style.width = `${radii[index] * 2}px`;
        ball.style.height = `${radii[index] * 2}px`;
        ball.style.margin = `${-radii[index]}px`;
      });
      pit.current = createPit(radii, element.clientWidth, element.clientHeight);
    };

    const locate = (event: PointerEvent) => {
      const { left, top } = element.getBoundingClientRect();
      return [event.clientX - left, event.clientY - top] as const;
    };
    const grab = (event: PointerEvent) => {
      const target = (event.target as Element).closest<HTMLElement>(PIT_BALL);
      if (target) pit.current?.grab(balls.indexOf(target), ...locate(event));
    };
    const drag = (event: PointerEvent) => pit.current?.drag(...locate(event));
    const release = () => pit.current?.release();

    const sizes = new ResizeObserver(build);
    const entrance = new IntersectionObserver(
      ([entry]) => {
        seen.current = seen.current || entry.isIntersecting;
      },
      { threshold: 0.25 },
    );
    sizes.observe(element);
    entrance.observe(element);
    build();

    element.addEventListener('pointerdown', grab);
    window.addEventListener('pointermove', drag, { passive: true });
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);

    return () => {
      sizes.disconnect();
      entrance.disconnect();
      element.removeEventListener('pointerdown', grab);
      window.removeEventListener('pointermove', drag);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
      balls.forEach(ball => ball.removeAttribute('style'));
      width.current = 0;
    };
  }, [enabled]);

  useFrame(enabled, elapsed => {
    const element = pitRef.current;
    if (!element || !pit.current || !seen.current || pit.current.resting) {
      return;
    }

    pit.current.step(elapsed);
    const balls = element.querySelectorAll<HTMLElement>(PIT_BALL);
    pit.current.balls.forEach(({ x, y }, index) => {
      balls[index].style.visibility = 'visible';
      balls[index].style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  });
};
