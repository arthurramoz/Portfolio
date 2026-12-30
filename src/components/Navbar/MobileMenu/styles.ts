import Link from 'next/link';
import { motion } from 'motion/react';
import styled, { css } from 'styled-components';
import { solidOnLite } from '@/styles/lite';

export const MobileOverlay = styled(motion.div)`
  position: fixed;
  inset: 0;
  background: ${({ theme }) => theme.onDark.scrim};
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 999;
`;

export const MobileDrawer = styled(motion.div)`
  position: fixed;
  top: 16px;
  bottom: 16px;
  left: 16px;
  right: 16px;
  z-index: 1001;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.colors.dropdownBg};
  backdrop-filter: blur(32px) saturate(190%) contrast(105%);
  -webkit-backdrop-filter: blur(32px) saturate(190%) contrast(105%);
  ${solidOnLite}
  border: 1px solid ${({ theme }) => theme.colors.navbarBorder};
  border-radius: 28px;
  box-shadow: ${({ theme }) => theme.shadows.dialog},
    inset 0 1px 1px ${({ theme }) => theme.colors.navbarGlassHighlight};
  overflow: hidden;

  ${({ theme }) => theme.media.sm} {
    top: 12px;
    bottom: 12px;
    left: 12px;
    right: 12px;
    border-radius: 24px;
  }
`;

export const MobileDrawerContent = styled.div`
  flex: 1;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
  padding: 24px 20px 40px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  max-width: 480px;
  width: 100%;
  margin: 0 auto;
  position: relative;
  z-index: 1;

  &::-webkit-scrollbar {
    display: none;
  }

  scrollbar-width: none;
`;

export const MobileDrawerHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 4px;
`;

export const MobileDrawerClose = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.colors.navbarBorder};
  background: ${({ theme }) => theme.colors.surfaceSubtle};
  color: ${({ theme }) => theme.colors.navbarLinkActive};
  cursor: pointer;
`;

export const MobileNavLink = styled(motion.div)`
  position: relative;
  border-bottom: 1px solid ${({ theme }) => theme.colors.navbarBorder}12;
`;

const drawerItem = css<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 12px 0;
  border: none;
  background: none;
  font-size: ${({ theme }) => theme.fontSizes.fluid};
  font-weight: 800;
  text-align: left;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.accentText : theme.colors.title};
`;

export const DrawerLink = styled(Link)<{ $active?: boolean }>`
  ${drawerItem}
`;

export const DrawerToggle = styled.button<{ $active?: boolean }>`
  ${drawerItem}
`;

export const MobileSubmenuContainer = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px;
  margin-top: 4px;
  margin-bottom: 12px;
  background: ${({ theme }) => theme.colors.surfaceSubtle};
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
  border-radius: 16px;
`;

export const MobileDrawerDivider = styled.div`
  height: 1px;
  margin: 2px 0;
  background: ${({ theme }) => theme.colors.navbarBorder}15;
`;

export const MobileVersionWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.navbarLinkInactive};
  opacity: 0.85;
  border-top: 1px solid ${({ theme }) => theme.colors.navbarBorder}15;
  z-index: 2;
  margin-top: auto;
`;

export const NavList = styled(motion.nav)`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
