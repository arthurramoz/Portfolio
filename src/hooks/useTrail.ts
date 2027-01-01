'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { useFrame } from '@/hooks/useFrame';
import { smoothTowards } from '@/libs/easing';
import { getTrailBall } from '@/libs/journey/trail';

export const TRAIL_STOP = '[data-trail-stop]';

const READING_LINE = 0.55;
const SMOOTHING = 0.09;
const TEXT_GAP = 8;

interface TrailLayout {
  items: HTMLElement[];
  stops: number[];
  left: number;
  sway: number;
}

const measure = (list: HTMLElement, ball: HTMLElement): TrailLayout => {
  const frame = list.getBoundingClientRect();
  const marks = Array.from(list.querySelectorAll<HTMLElement>(TRAIL_STOP));
  const size = ball.offsetWidth;
  const mark = marks[0]?.getBoundingClientRect() ?? frame;
  const center = mark.left + mark.width / 2;
  const railEnd =
    marks[0]?.parentElement?.getBoundingClientRect().right ?? center;

  return {
    items: Array.from(list.children) as HTMLElement[],
    stops: marks.map(
      stop => stop.getBoundingClientRect().top - frame.top - size / 2,
    ),
    left: center - frame.left,
    sway: Math.max(0, railEnd - center - size / 2 - TEXT_GAP),
  };
};

export const useTrail = (
  listRef: RefObject<HTMLOListElement>,
  ballRef: RefObject<HTMLDivElement>,
  enabled: boolean,
) => {
  const layout = useRef<TrailLayout | null>(null);
  const line = useRef<number | null>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!enabled || !list) return undefined;

    const update = () => {
      if (ballRef.current) layout.current = measure(list, ballRef.current);
    };
    const observer = new ResizeObserver(update);
    observer.observe(list);
    update();

    return () => {
      observer.disconnect();
      layout.current?.items.forEach(item =>
        item.removeAttribute('data-active'),
      );
    };
  }, [enabled]);

  useFrame(enabled, elapsed => {
    const list = listRef.current;
    const ball = ballRef.current;
    if (!list || !ball || !layout.current?.stops.length) return;

    const { top, bottom } = list.getBoundingClientRect();
    if (bottom < 0 || top > window.innerHeight) return;

    const { items, stops, left, sway } = layout.current;
    const target = window.innerHeight * READING_LINE - top;
    line.current = smoothTowards(
      line.current ?? target,
      target,
      elapsed,
      SMOOTHING,
    );

    const { x, y, squash, active } = getTrailBall(line.current, stops, sway);
    ball.style.visibility = 'visible';
    ball.style.transform = `translate3d(${left + x}px, ${y}px, 0) scale(${
      1 + squash
    }, ${1 - squash})`;
    items.forEach((item, index) => {
      const next = String(index === active);
      if (item.dataset.active !== next) item.dataset.active = next;
    });
  });
};
