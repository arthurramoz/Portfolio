import { motion } from 'motion/react';
import styled, { keyframes } from 'styled-components';

const pulse = keyframes`
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
`;

export const GraphSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const GraphHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 4px 12px;
`;

export const GraphLabel = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.title};
`;

export const GraphTotal = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.row};
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.045em;
  color: ${({ theme }) => theme.colors.title};
`;

export const GraphNote = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const GraphScroll = styled.div`
  display: flex;
  justify-content: flex-end;
  overflow: hidden;
`;

export const Grid = styled(motion.div)`
  display: flex;
  flex: 1 0 auto;
  gap: 4px;
`;

export const Column = styled(motion.div)`
  display: flex;
  flex: 1 0 14px;
  flex-direction: column;
  gap: 4px;
  transform-origin: 50% 100%;

  &:first-child {
    justify-content: flex-end;
  }
`;

export const Cell = styled.div<{ $level: number }>`
  width: 100%;
  min-width: 14px;
  aspect-ratio: 1;
  border-radius: 28%;
  background: ${({ $level, theme }) =>
    theme.categories.github[$level - 1] ?? theme.colors.btnSecondaryBorder};
`;

export const Legend = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;

  ${Cell} {
    width: 14px;
  }
`;

export const GraphMessage = styled.p`
  padding: 24px 0;
  font-size: ${({ theme }) => theme.fontSizes.body};
  text-align: center;
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const LoadingBar = styled.div`
  height: 100px;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.btnSecondaryBorder};
  animation: ${pulse} 1.5s ease-in-out infinite;
`;
