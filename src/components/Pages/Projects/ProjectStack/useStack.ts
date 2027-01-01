'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { useFrame } from '@/hooks/useFrame';
import { clamp } from '@/libs/easing';

const SHRINK = 0.07;
const TILT = 2;

const getPanels = (stack: HTMLElement) =>
  Array.from(stack.children) as HTMLElement[];

const getFlowTop = (
  stack: HTMLElement,
  panels: HTMLElement[],
  index: number,
) => {
  const gap = parseFloat(getComputedStyle(stack).rowGap) || 0;
  return panels
    .slice(0, index)
    .reduce((total, panel) => total + panel.offsetHeight + gap, 0);
};

export const useStack = (
  stackRef: RefObject<HTMLDivElement>,
  enabled: boolean,
) => {
  const painted = useRef(false);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack || !enabled) return undefined;

    const revealFocused = (event: FocusEvent) => {
      const target = event.target as HTMLElement;
      if (!target.matches(':focus-visible')) return;
      const panels = getPanels(stack);
      const index = panels.findIndex(panel => panel.contains(target));
      const offset = parseFloat(getComputedStyle(panels[index]).top) || 0;
      window.scrollTo({
        top:
          stack.getBoundingClientRect().top +
          window.scrollY +
          getFlowTop(stack, panels, index) -
          offset,
      });
    };

    stack.addEventListener('focusin', revealFocused);
    return () => {
      stack.removeEventListener('focusin', revealFocused);
      getPanels(stack).forEach(panel =>
        panel.firstElementChild?.removeAttribute('style'),
      );
    };
  }, [enabled]);

  useFrame(enabled, () => {
    const stack = stackRef.current;
    if (!stack) return;

    const frame = stack.getBoundingClientRect();
    const visible = frame.top < window.innerHeight && frame.bottom > 0;
    if (!visible && painted.current) return;
    painted.current = true;

    const panels = getPanels(stack);
    const boxes = panels.map(panel => panel.getBoundingClientRect());
    panels.forEach((panel, index) => {
      const sheet = panel.firstElementChild as HTMLElement;
      const next = boxes[index + 1];
      const covered = next
        ? clamp(1 - (next.top - boxes[index].top) / boxes[index].height)
        : 0;
      sheet.style.transform =
        covered > 0
          ? `scale(${1 - covered * SHRINK}) rotate(${
              covered * TILT * (index % 2 ? 1 : -1)
            }deg)`
          : '';
    });
  });
};
