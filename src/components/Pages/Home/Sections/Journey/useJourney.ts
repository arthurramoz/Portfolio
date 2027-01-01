'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { useFrame } from '@/hooks/useFrame';
import { clamp, smoothTowards } from '@/libs/easing';
import {
  getActiveStep,
  getBall,
  getFloodRadius,
  getJourneyMoment,
  getWorldOffset,
  type JourneyStage,
} from '@/libs/journey/path';

interface JourneyRefs {
  track: RefObject<HTMLElement>;
  stage: RefObject<HTMLDivElement>;
  dot: RefObject<HTMLSpanElement>;
  steps: RefObject<HTMLOListElement>;
  ball: RefObject<HTMLDivElement>;
  flood: RefObject<HTMLDivElement>;
}

const measure = ({
  stage,
  dot,
  steps,
  ball,
}: JourneyRefs): JourneyStage | null => {
  const items = steps.current?.children as
    | HTMLCollectionOf<HTMLElement>
    | undefined;
  if (!stage.current || !dot.current || !items?.length) return null;

  const { clientWidth: width, clientHeight: height } = stage.current;
  const frame = stage.current.getBoundingClientRect();
  const mark = dot.current.getBoundingClientRect();
  const second = items[1] ?? items[0];
  ball.current?.style.setProperty(
    '--ball',
    `${Math.min(width, height) * 0.09}px`,
  );

  return {
    width,
    height,
    ground: items[0].offsetTop,
    rise: items[0].offsetTop - second.offsetTop,
    stepWidth: second.offsetLeft - items[0].offsetLeft,
    dot: {
      x: mark.left - frame.left + mark.width / 2,
      y: mark.top - frame.top + mark.height / 2,
      radius: mark.width / 2,
    },
  };
};

const paint = (refs: JourneyRefs, stage: JourneyStage, progress: number) => {
  const items = Array.from(refs.steps.current?.children ?? []);
  const moment = getJourneyMoment(progress, items.length);
  const ball = getBall(moment, items.length, stage);
  const world = getWorldOffset(moment, stage);
  const active = getActiveStep(moment);

  if (refs.steps.current) {
    refs.steps.current.style.transform = `translate3d(${world.x}px, ${world.y}px, 0)`;
  }
  items.forEach((item, index) => {
    const next = String(index === active);
    const step = item as HTMLElement;
    if (step.dataset.active !== next) step.dataset.active = next;
  });
  if (refs.ball.current) {
    refs.ball.current.style.visibility = 'visible';
    refs.ball.current.style.transform = `translate3d(${ball.x}px, ${
      ball.y
    }px, 0) scale(${ball.scale * (1 + ball.squash)}, ${
      ball.scale * (1 - ball.squash)
    })`;
  }
  if (refs.flood.current) {
    const radius = getFloodRadius(ball.x, ball.y, stage, moment.flood);
    refs.flood.current.style.visibility =
      moment.flood > 0 ? 'visible' : 'hidden';
    refs.flood.current.style.clipPath = `circle(${radius}px at ${ball.x}px ${ball.y}px)`;
  }
};

export const useJourney = (refs: JourneyRefs, enabled: boolean) => {
  const layout = useRef<JourneyStage | null>(null);
  const progress = useRef(0);

  useEffect(() => {
    const { stage, dot, steps } = refs;
    if (!enabled || !stage.current || !dot.current?.parentElement) {
      return undefined;
    }

    const update = () => {
      layout.current = measure(refs);
    };
    const observer = new ResizeObserver(update);
    observer.observe(stage.current);
    observer.observe(dot.current.parentElement);
    document.fonts?.ready.then(update);
    update();

    return () => {
      observer.disconnect();
      steps.current?.removeAttribute('style');
      Array.from(steps.current?.children ?? []).forEach(item =>
        item.removeAttribute('data-active'),
      );
    };
  }, [enabled]);

  useFrame(enabled, elapsed => {
    const track = refs.track.current;
    if (!track || !layout.current) return;

    const { top, bottom, height } = track.getBoundingClientRect();
    if (bottom < 0 || top > window.innerHeight) return;

    const target = clamp(-top / (height - layout.current.height));
    progress.current = smoothTowards(progress.current, target, elapsed, 0.11);
    paint(refs, layout.current, progress.current);
  });
};
