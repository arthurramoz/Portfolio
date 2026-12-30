import styled, { css } from 'styled-components';
import Link from 'next/link';

const submenuItem = css<{ $active?: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px 14px;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.navbarLinkBgActive : 'transparent'};
  border: none;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.accentText : theme.colors.navbarLinkInactive};
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 600;
  cursor: pointer;
  text-align: left;
  border-radius: 10px;
`;

export const SubmenuLink = styled(Link)<{ $active?: boolean }>`
  ${submenuItem}
`;

export const SubmenuButton = styled.button<{ $active?: boolean }>`
  ${submenuItem}
`;
