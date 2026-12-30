import styled, { css } from 'styled-components';

const follower = css`
  position: fixed;
  top: 0;
  left: 0;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity 0.25s ease;
  will-change: transform;
`;

export const Dot = styled.div<{ $visible: boolean }>`
  ${follower}
  z-index: 999999;
  width: 10px;
  height: 10px;
  background: ${({ theme }) => theme.colors.title};
  opacity: ${({ $visible }) => ($visible ? 1 : 0)};
`;

export const Ring = styled.div<{ $visible: boolean }>`
  ${follower}
  z-index: 999998;
  width: 20px;
  height: 20px;
  border: 1.5px solid ${({ theme }) => theme.colors.title};
  opacity: ${({ $visible }) => ($visible ? 0.5 : 0)};
`;
