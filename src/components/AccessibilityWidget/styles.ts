import { motion } from 'motion/react';
import styled from 'styled-components';
import { solidOnLite } from '@/styles/lite';

export const Fab = styled.button`
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 99998;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
  background: ${({ theme }) => theme.colors.navbarBg};
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  ${solidOnLite}
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.subtitle};
  box-shadow: ${({ theme }) => theme.shadows.floating};

  ${({ theme }) => theme.media.sm} {
    bottom: 16px;
    right: 16px;
    width: 44px;
    height: 44px;
  }
`;

export const Panel = styled(motion.div)`
  position: fixed;
  bottom: 84px;
  right: 24px;
  z-index: 99998;
  width: 280px;
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
  background: ${({ theme }) => theme.colors.navbarBg};
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  ${solidOnLite}
  box-shadow: ${({ theme }) => theme.shadows.floating};
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;

  ${({ theme }) => theme.media.sm} {
    bottom: 72px;
    right: 16px;
    width: 260px;
    padding: 16px;
  }
`;

export const PanelTitle = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accentText};
  margin-bottom: 8px;
`;

export const OptionRow = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? `${theme.colors.primary1}40` : 'transparent'};
  background: ${({ $active, theme }) =>
    $active ? `${theme.colors.primary1}12` : 'transparent'};
  color: ${({ theme }) => theme.colors.title};
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 500;
  text-align: left;
`;

export const OptionIcon = styled.div<{ $active: boolean }>`
  width: 34px;
  height: 34px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: ${({ $active, theme }) =>
    $active ? `${theme.colors.primary1}20` : theme.colors.btnSecondaryBg};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.accentText : theme.colors.subtitle};
`;

export const OptionText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const OptionLabel = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.title};
`;

export const OptionDesc = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  color: ${({ theme }) => theme.colors.text};
  line-height: 1.3;
`;
