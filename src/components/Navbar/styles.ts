import Link from 'next/link';
import styled from 'styled-components';
import { solidOnLite } from '@/styles/lite';

export const NavbarContainer = styled.header`
  position: fixed;
  top: 24px;
  left: 0;
  right: 0;
  margin: 0 auto;
  z-index: 1000;

  width: calc(100% - 4rem);
  max-width: ${({ theme }) => theme.max};

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 10px 20px;
  border-radius: 9999px;

  background: ${({ theme }) => theme.colors.navbarBg};
  backdrop-filter: blur(28px) saturate(190%) contrast(105%);
  -webkit-backdrop-filter: blur(28px) saturate(190%) contrast(105%);
  ${solidOnLite}
  border: 1px solid ${({ theme }) => theme.colors.navbarBorder};
  box-shadow: ${({ theme }) => theme.colors.navbarGlassShadow};

  ${({ theme }) => theme.media.lg} {
    width: calc(100% - 2rem);
    padding: 10px 16px;
  }
`;

export const NavLogo = styled(Link)`
  display: flex;
  align-items: center;
  border-radius: 8px;
`;

export const NavCta = styled(Link)`
  padding: 11px 22px;
  border-radius: 9999px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.navbarCtaText};
  background: ${({ theme }) => theme.colors.navbarCtaBg};
  border: none;
  cursor: pointer;
  white-space: nowrap;
  box-shadow: 0 2px 12px ${({ theme }) => theme.colors.navbarShadow};

  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`;

export const HamburgerButton = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid ${({ theme }) => theme.colors.navbarBorder};
  background: transparent;
  color: ${({ theme }) => theme.colors.navbarLinkActive};
  cursor: pointer;

  ${({ theme }) => theme.media.lg} {
    display: flex;
  }
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;
