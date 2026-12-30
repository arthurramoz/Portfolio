import Link from 'next/link';
import { motion } from 'motion/react';
import styled, { css } from 'styled-components';

export const SettingsWrapper = styled.div`
  position: relative;

  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`;

export const SettingsButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.colors.navbarBorder};
  background: transparent;
  color: ${({ theme }) => theme.colors.navbarLinkInactive};
  cursor: pointer;
`;

export const SettingsDropdown = styled(motion.div)`
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  min-width: 220px;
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

export const SettingsDropdownArrow = styled.div`
  position: absolute;
  top: -6px;
  right: 14px;
  transform: rotate(45deg);
  width: 12px;
  height: 12px;
  background: ${({ theme }) => theme.colors.dropdownBg};
  border-top: 1px solid ${({ theme }) => theme.colors.navbarBorder};
  border-left: 1px solid ${({ theme }) => theme.colors.navbarBorder};
  border-radius: 2px;
`;

const settingsItem = css`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px 14px;
  border-radius: 12px;
  border: none;
  background: transparent;
  color: ${({ theme }) => theme.colors.navbarLinkActive};
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 500;
  cursor: pointer;
  text-align: left;
`;

export const SettingsItem = styled.button`
  ${settingsItem}
`;

export const SettingsLink = styled(Link)`
  ${settingsItem}
`;

export const SettingsItemIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  flex-shrink: 0;
  background: ${({ theme }) => theme.colors.surfaceSubtle};
  color: ${({ theme }) => theme.colors.navbarLinkInactive};
`;

export const DropdownLabel = styled.span`
  flex: 1;
  text-align: left;
`;

export const DropdownValue = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.navbarLinkInactive};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

export const DropdownDivider = styled.div`
  height: 1px;
  margin: 6px 8px;
  background: ${({ theme }) => theme.colors.navbarBorder};
`;

export const DropdownVersion = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 500;
  color: ${({ theme }) => theme.colors.navbarLinkInactive};
`;

export const LanguageOption = styled.button<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 12px;
  border-radius: 10px;
  border: none;
  background: ${({ $active, theme }) =>
    $active ? `${theme.colors.primary1}12` : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.accentText : theme.colors.navbarLinkActive};
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  cursor: pointer;
  text-align: left;
`;

export const LanguageList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 0 6px 6px;
`;
