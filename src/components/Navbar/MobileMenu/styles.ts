import { motion } from 'motion/react';
import styled from 'styled-components';
import { Row } from '../controls/styles';

export const Drawer = styled(motion.div)`
  position: fixed;
  z-index: 1001;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 32px;
  padding: 96px ${({ theme }) => theme.gutter} 28px;
  overflow-x: clip;
  overflow-y: auto;
  overscroll-behavior: contain;
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.onDark.title};
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 18px;
  right: ${({ theme }) => theme.gutter};
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border: none;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary1};
  color: ${({ theme }) => theme.colors.ink};

  ${({ theme }) => theme.media.mobile} {
    top: 12px;
    width: 52px;
    height: 52px;
  }
`;

export const Links = styled(motion.nav)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

export const DrawerLink = styled(motion.div)<{ $active: boolean }>`
  a {
    display: block;
    padding: 6px 0;
    border-radius: 10px;
    font-size: ${({ theme }) => theme.fontSizes.menu};
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -0.045em;
    color: ${({ $active, theme }) =>
      $active ? theme.colors.primary1 : 'inherit'};
  }
`;

export const Controls = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;

  ${Row} {
    padding: 0;
  }
`;
