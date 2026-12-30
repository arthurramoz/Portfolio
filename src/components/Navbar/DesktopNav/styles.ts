import Link from 'next/link';
import { motion } from 'motion/react';
import styled, { css } from 'styled-components';

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;

  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`;

const navItem = css<{ $active?: boolean }>`
  position: relative;
  padding: 12px 16px;
  border-radius: 9999px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 600;
  background: none;
  border: none;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.navbarLinkActive : theme.colors.navbarLinkInactive};
  cursor: pointer;
  user-select: none;
`;

export const NavLink = styled(Link)<{ $active?: boolean }>`
  ${navItem}
`;

export const NavToggle = styled.button<{ $active?: boolean }>`
  ${navItem}
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const ActiveNavIndicator = styled(motion.span)`
  position: absolute;
  inset: 0;
  border-radius: 9999px;
  background: ${({ theme }) => theme.colors.navbarLinkBgActive};
  border: 1px solid ${({ theme }) => theme.colors.navbarBorder};
  box-shadow: inset 0 1px 0 0
    ${({ theme }) => theme.colors.navbarGlassHighlight};
  z-index: -1;
`;

export const MenuAnchor = styled.div`
  position: relative;

  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`;

export const Menu = styled(motion.div)`
  position: absolute;
  top: calc(100% + 8px);
  left: 50%;
  margin-left: -130px;
  min-width: 260px;
  padding: 6px;
  border-radius: 16px;
  background: ${({ theme }) => theme.colors.dropdownBg};
  backdrop-filter: blur(28px) saturate(190%) contrast(105%);
  -webkit-backdrop-filter: blur(28px) saturate(190%) contrast(105%);
  border: 1px solid ${({ theme }) => theme.colors.navbarBorder};
  box-shadow: 0 16px 40px ${({ theme }) => theme.colors.navbarShadow},
    inset 0 1px 1px 0 ${({ theme }) => theme.colors.navbarGlassHighlight};
  z-index: 100;
`;

export const MenuArrow = styled.div`
  position: absolute;
  top: -6px;
  left: 50%;
  transform: translateX(-50%) rotate(45deg);
  width: 12px;
  height: 12px;
  background: ${({ theme }) => theme.colors.dropdownBg};
  border-top: 1px solid ${({ theme }) => theme.colors.navbarBorder};
  border-left: 1px solid ${({ theme }) => theme.colors.navbarBorder};
  border-radius: 2px;
`;

export const MenuItem = styled(Link)<{ $active?: boolean }>`
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: none;
  background: ${({ $active, theme }) =>
    $active ? `${theme.colors.primary1}14` : 'transparent'};
  box-shadow: ${({ $active, theme }) =>
    $active ? `inset 0 0 0 1px ${theme.colors.primary1}33` : 'none'};
  cursor: pointer;
  text-align: left;
`;

export const MenuIcon = styled.div<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  flex-shrink: 0;
  background: ${({ $active, theme }) =>
    $active
      ? `linear-gradient(135deg, ${theme.colors.primary1}25, ${theme.colors.secondary1}25)`
      : `${theme.colors.surfaceSubtle}`};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.accentText : theme.colors.navbarLinkInactive};
`;

export const MenuName = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.navbarLinkActive};
  line-height: 1.3;
`;

export const LinkGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;
