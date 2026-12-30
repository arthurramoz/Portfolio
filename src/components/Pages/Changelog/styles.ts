import { motion } from 'motion/react';
import styled from 'styled-components';

export const PageContainer = styled.div`
  min-height: 100vh;
  width: 100%;
  max-width: ${({ theme }) => theme.max};
  margin: 0 auto;
  padding: ${({ theme }) => theme.pagePadding.default};
  display: flex;
  gap: 80px;

  ${({ theme }) => theme.media.lg} {
    padding: ${({ theme }) => theme.pagePadding.lg};
    flex-direction: column;
    gap: 48px;
  }

  ${({ theme }) => theme.media.sm} {
    padding: ${({ theme }) => theme.pagePadding.sm};
  }
`;

export const SidebarColumn = styled.div`
  position: sticky;
  top: 140px;
  align-self: flex-start;
  min-width: 240px;

  ${({ theme }) => theme.media.lg} {
    position: static;
    min-width: unset;
  }
`;

export const TimelineColumn = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Entry = styled(motion.article)<{ $current: boolean }>`
  position: relative;
  padding: 0 0 48px 32px;

  /* Linha do tempo e marcador da versão */
  &::before,
  &::after {
    content: '';
    position: absolute;
  }

  &::before {
    top: 6px;
    bottom: -6px;
    left: 5px;
    width: 1px;
    background: ${({ theme }) => theme.colors.btnSecondaryBorder};
  }

  &::after {
    top: 5px;
    left: 0;
    width: 11px;
    height: 11px;
    border-radius: 50%;
    background: ${({ $current, theme }) =>
      $current ? theme.colors.accentText : theme.colors.inputBorder};
  }

  ${({ theme }) => theme.media.md} {
    padding: 0 0 32px 28px;
  }
`;

export const EntryDate = styled.time`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const EntryVersion = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.h3};
  font-weight: 800;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.title};
  margin: 8px 0 4px;

  ${({ theme }) => theme.media.sm} {
    font-size: ${({ theme }) => theme.fontSizes.h5};
  }
`;

export const EntryBadge = styled.span<{ $active?: boolean }>`
  display: inline-block;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 3px 10px;
  border-radius: 6px;
  margin-bottom: 16px;
  background: ${({ $active, theme }) =>
    $active ? `${theme.colors.primary1}20` : theme.colors.btnSecondaryBg};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.accentText : theme.colors.subtitle};
`;

export const HighlightList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0 0 0 1.1em;
  font-size: ${({ theme }) => theme.fontSizes.body};
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const DevTime = styled.p`
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 1.5em;
  margin-bottom: 16px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.subtitle};

  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.accentText};
  }
`;
