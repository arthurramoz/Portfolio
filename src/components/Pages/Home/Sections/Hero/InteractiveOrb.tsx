'use client';

import { useEffect, useRef } from 'react';
import styled, { keyframes, useTheme } from 'styled-components';
import { useLiteMode } from '@/hooks/useLiteMode';
import { createOrb } from '@/libs/orb/createOrb';

const appear = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const Canvas = styled.canvas`
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  animation: ${appear} 1s ease both;
`;

/** Só existe no desktop: no modo leve o canvas nem é montado. */
const InteractiveOrb = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lite = useLiteMode();
  const { colors } = useTheme();

  useEffect(() => {
    if (lite || !canvasRef.current) return undefined;
    return createOrb(canvasRef.current, colors.orb);
  }, [lite, colors.orb]);

  if (lite) return null;

  return <Canvas ref={canvasRef} aria-hidden="true" />;
};

export default InteractiveOrb;
