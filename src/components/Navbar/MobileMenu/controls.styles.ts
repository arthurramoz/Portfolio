import Link from 'next/link';
import { motion } from 'motion/react';
import styled, { css } from 'styled-components';
import { solidOnLite } from '@/styles/lite';

export const MobileControlCenter = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: ${({ theme }) => theme.colors.surfaceSubtle};
  border: 1px solid ${({ theme }) => theme.colors.navbarBorder};
  border-radius: 24px;
  padding: 14px;
  margin-top: 6px;
`;

export const MobileControlRow = styled.div`
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 10px;
`;

const control = css`
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 52px;
  padding: 12px 14px;
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
  background: ${({ theme }) => theme.colors.surfaceSubtle};
  color: ${({ theme }) => theme.colors.navbarLinkInactive};
`;

export const ControlButton = styled.button`
  ${control}
`;

export const ControlLink = styled(Link)`
  ${control}
`;

export const MobileLanguageModalOverlay = styled(motion.div)`
  position: absolute;
  inset: 0;
  background: ${({ theme }) => theme.onDark.scrim};
  z-index: 99990;
  border-radius: 28px;
`;

export const MobileLanguageModal = styled(motion.div)`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 99991;
  width: calc(100% - 48px);
  max-width: 300px;
  border-radius: 20px;
  border: 1px solid ${({ theme }) => theme.colors.navbarBorder};
  background: ${({ theme }) => theme.colors.dropdownBg};
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  ${solidOnLite}
  box-shadow: ${({ theme }) => theme.shadows.dialog};
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const MobileLanguageModalTitle = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accentText};
  margin-bottom: 8px;
`;
