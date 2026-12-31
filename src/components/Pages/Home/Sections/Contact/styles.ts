import styled from 'styled-components';
import { ButtonRow } from '@/components/LiquidButton';
import { tileStyles } from '../Orbit/ProjectTile';

export const Section = styled.section`
  position: relative;
  width: 100%;
  height: 100svh;
  min-height: 560px;
  overflow: clip;
  touch-action: pan-y;
  cursor: grab;
  color: ${({ theme }) => theme.colors.title};
`;

export const Scene = styled.div`
  position: absolute;
  inset: 0;
  perspective: 1300px;
  transform-style: preserve-3d;
`;

export const Heading = styled.div`
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  gap: 12px;
  padding: 0 ${({ theme }) => theme.gutter};
  text-align: center;
  user-select: none;

  h2 {
    font-size: ${({ theme }) => theme.fontSizes.scene};
    font-weight: 800;
    line-height: 0.95;
    letter-spacing: -0.045em;
  }

  p {
    font-size: ${({ theme }) => theme.fontSizes.h5};
    font-weight: 700;
    letter-spacing: -0.02em;
  }
`;

export const RingTile = styled.div<{ $still: boolean }>`
  ${tileStyles}
  ${({ $still }) => $still && 'display: none;'}
`;

export const Actions = styled.div`
  position: absolute;
  z-index: 4;
  left: ${({ theme }) => theme.gutter};
  right: ${({ theme }) => theme.gutter};
  bottom: 56px;

  ${ButtonRow} {
    justify-content: center;
  }
`;
