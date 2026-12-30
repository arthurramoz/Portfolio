'use client';

import { useRef } from 'react';
import styled, { useTheme } from 'styled-components';
import { useLiteMode } from '@/hooks/useLiteMode';
import { follow, usePointerLoop } from '@/hooks/usePointerLoop';

const EASE = 0.08;
const BASE_RADIUS = 300;
const EDGE_RADIUS = 200;

const Glow = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
`;

/** Luz suave atrás do cursor, do azul (esquerda) ao rosa (direita). */
const CursorGlow = () => {
  const glowRef = useRef<HTMLDivElement>(null);
  const position = useRef({ x: 0, y: 0 });
  const enabled = !useLiteMode();
  const { mode, colors } = useTheme();
  const strength = mode === 'dark' ? 4 : 5;

  usePointerLoop(enabled, mouse => {
    position.current = follow(position.current, mouse, EASE);
    if (!glowRef.current) return;

    const { x, y } = position.current;
    const half = window.innerWidth / 2;
    const pink = Math.min(Math.max((x / (half * 2)) * 100, 0), 100);
    const radius = BASE_RADIUS + (Math.abs(x - half) / half) * EDGE_RADIUS;
    const color = `color-mix(in srgb, ${colors.secondary1} ${pink}%, ${colors.primary1})`;
    const fade = (percent: number) =>
      `color-mix(in srgb, ${color} ${percent}%, transparent)`;

    glowRef.current.style.background = `radial-gradient(${radius}px circle at ${x}px ${
      y + window.scrollY
    }px, ${fade(strength)}, ${fade(strength / 3)} 50%, transparent 70%)`;
  });

  if (!enabled) return null;

  return <Glow ref={glowRef} aria-hidden="true" />;
};

export default CursorGlow;
