'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { animate, stagger } from 'motion';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { EASE_OUT } from '@/styles/motion';

interface FlightRefs {
  backdrop: RefObject<HTMLDivElement>;
  media: RefObject<HTMLDivElement>;
  text: RefObject<HTMLDivElement>;
}

const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

const getCenter = (origin?: HTMLElement) => {
  if (!origin) {
    return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  }
  const { left, top, width, height } = origin.getBoundingClientRect();
  return { x: left + width / 2, y: top + height / 2 };
};

const circle = (radius: number, { x, y }: { x: number; y: number }) =>
  `circle(${radius}px at ${x}px ${y}px)`;

const getOffset = (origin: HTMLElement, media: HTMLElement) => {
  const from = origin.getBoundingClientRect();
  const to = media.getBoundingClientRect();
  return {
    x: from.left - to.left,
    y: from.top - to.top,
    scaleX: from.width / to.width,
    scaleY: from.height / to.height,
  };
};

export const useModalFlight = (
  { backdrop, media, text }: FlightRefs,
  origin: HTMLElement | undefined,
  onClose: () => void,
) => {
  const { motionReduced } = useAccessibility();
  const closing = useRef(false);

  useEffect(() => {
    if (motionReduced || !backdrop.current || !text.current) return undefined;

    const center = getCenter(origin);
    const reach = Math.hypot(window.innerWidth, window.innerHeight);
    const running = [
      animate(
        backdrop.current,
        { clipPath: [circle(0, center), circle(reach, center)] },
        { duration: 0.7, ease: EASE_IN_OUT },
      ),
      animate(
        Array.from(text.current.children),
        { opacity: [0, 1], y: [50, 0] },
        {
          type: 'spring',
          bounce: 0.35,
          duration: 0.6,
          delay: stagger(0.05, { startDelay: 0.2 }),
        },
      ),
    ];

    if (origin && media.current) {
      const { x, y, scaleX, scaleY } = getOffset(origin, media.current);
      origin.style.visibility = 'hidden';
      running.push(
        animate(
          media.current,
          { x: [x, 0], y: [y, 0], scaleX: [scaleX, 1], scaleY: [scaleY, 1] },
          { type: 'spring', bounce: 0.22, duration: 0.8 },
        ),
      );
    }

    return () => {
      running.forEach(animation => animation.stop());
      if (origin) origin.style.visibility = '';
    };
  }, []);

  return () => {
    if (closing.current) return;
    if (motionReduced || !backdrop.current || !text.current) {
      onClose();
      return;
    }

    closing.current = true;
    const options = { duration: 0.42, ease: EASE_IN_OUT };
    animate(text.current, { opacity: 0 }, { duration: 0.15, ease: EASE_OUT });
    if (media.current) {
      animate(
        media.current,
        origin ? getOffset(origin, media.current) : { opacity: 0 },
        options,
      );
    }
    animate(
      backdrop.current,
      { clipPath: circle(0, getCenter(origin)) },
      options,
    ).then(onClose);
  };
};
