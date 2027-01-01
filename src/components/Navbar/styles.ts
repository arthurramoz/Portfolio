import Link from 'next/link';
import styled, { css } from 'styled-components';

const inkSurface = css`
  background: ${({ theme }) => theme.colors.ink};
  box-shadow: 0 0 0 1px ${({ theme }) => theme.onDark.border};
  color: ${({ theme }) => theme.colors.white};
  pointer-events: auto;
`;

const inkCircle = css`
  ${inkSurface}
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;

  ${({ theme }) => theme.media.mobile} {
    width: 52px;
    height: 52px;
  }
`;

export const NavbarContainer = styled.header`
  position: fixed;
  z-index: 1000;
  top: 18px;
  left: ${({ theme }) => theme.gutter};
  right: ${({ theme }) => theme.gutter};
  display: flex;
  align-items: center;
  justify-content: space-between;
  pointer-events: none;

  ${({ theme }) => theme.media.mobile} {
    top: 12px;
  }
`;

export const NavLogo = styled(Link)`
  ${inkCircle}
`;

export const Actions = styled.div`
  ${inkSurface}
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px;
  border-radius: 999px;

  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`;

export const NavCta = styled(Link)`
  display: grid;
  place-items: center;
  height: 44px;
  margin-left: 4px;
  padding: 0 22px;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.primary1};
  color: ${({ theme }) => theme.colors.ink};
  font-size: ${({ theme }) => theme.fontSizes.small};
  font-weight: 700;
  white-space: nowrap;
`;

export const HamburgerButton = styled.button`
  ${inkCircle}
  display: none;
  border: none;

  ${({ theme }) => theme.media.lg} {
    display: grid;
  }
`;
