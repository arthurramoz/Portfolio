'use client';

import { useEffect, useRef, useState } from 'react';
import { useCursor } from '@/contexts/CursorContext';
import { useLiteMode } from '@/hooks/useLiteMode';
import { follow, usePointerLoop } from '@/hooks/usePointerLoop';
import { Dot, Ring } from './styles';

const DOT_EASE = 0.5;
const RING_EASE = 0.3;

const CustomCursor = () => {
  const { cursorMode } = useCursor();
  const enabled = !useLiteMode() && cursorMode === 'modern';
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dot = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  usePointerLoop(enabled, mouse => {
    dot.current = follow(dot.current, mouse, DOT_EASE);
    ring.current = follow(ring.current, mouse, RING_EASE);
    [
      { element: dotRef.current, position: dot.current },
      { element: ringRef.current, position: ring.current },
    ].forEach(({ element, position }) => {
      if (!element) return;
      element.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`;
    });
  });

  useEffect(() => {
    if (!enabled) return undefined;

    const show = () => setVisible(true);
    const hide = () => setVisible(false);
    document.addEventListener('mousemove', show, { once: true });
    document.addEventListener('mouseenter', show);
    document.addEventListener('mouseleave', hide);
    return () => {
      document.removeEventListener('mousemove', show);
      document.removeEventListener('mouseenter', show);
      document.removeEventListener('mouseleave', hide);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <Dot ref={dotRef} $visible={visible} />
      <Ring ref={ringRef} $visible={visible} />
    </>
  );
};

export default CustomCursor;
