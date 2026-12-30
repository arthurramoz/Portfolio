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

export const GraphNote = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  color: ${({ theme }) => theme.colors.subtitle};
`;

/** Mostra as semanas mais recentes primeiro quando não cabe tudo na tela. */
export const GraphScroll = styled.div`
  display: flex;
  justify-content: flex-end;
  overflow: hidden;
`;

export const Grid = styled.div`
  display: flex;
  flex-shrink: 0;
  gap: 3px;
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;

  &:first-child {
    justify-content: flex-end;
  }
`;

export const Cell = styled.div<{ $level: number }>`
  width: 12px;
  height: 12px;
  border-radius: 3px;
  background: ${({ $level, theme }) =>
    theme.categories.github[$level - 1] ?? theme.colors.btnSecondaryBorder};
`;

export const Legend = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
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
