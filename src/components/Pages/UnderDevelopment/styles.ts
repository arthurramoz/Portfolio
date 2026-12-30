import Link from 'next/link';
import styled from 'styled-components';

export const WipWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 32px;
  width: 100%;
  min-height: 100vh;
  padding: ${({ theme }) => theme.pagePadding.default};
  text-align: center;

  ${({ theme }) => theme.media.md} {
    gap: 24px;
    padding: ${({ theme }) => theme.pagePadding.sm};
  }
`;

export const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.accentText};
`;

export const TabBar = styled.div`
  display: flex;
  gap: 4px;
  padding: 5px;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.cardBg};
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
`;

export const TabButton = styled.button<{ $active: boolean }>`
  padding: 10px 22px;
  border: none;
  border-radius: 999px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.btnPrimaryBg : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.btnPrimaryText : theme.colors.subtitle};
`;

export const TabContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  width: 100%;
  max-width: 520px;
  min-height: 400px;
`;

export const WipBadge = styled.p`
  padding: 8px 18px;
  border-radius: 999px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 600;
  background: ${({ theme }) => theme.colors.navbarLinkBgActive};
  color: ${({ theme }) => theme.colors.accentText};
`;

export const WipTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSizes.display};
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.colors.title};

  ${({ theme }) => theme.media.sm} {
    font-size: ${({ theme }) => theme.fontSizes.h3};
  }
`;

export const WipSubtitle = styled.p`
  max-width: 420px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const AboutPhoto = styled.div`
  width: 180px;
  height: 180px;
  border-radius: 50%;
  overflow: hidden;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }

  ${({ theme }) => theme.media.md} {
    width: 140px;
    height: 140px;
  }
`;

export const AboutName = styled.h1`
  font-size: ${({ theme }) => theme.fontSizes.h3};
  font-weight: 800;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.colors.title};
`;

export const SocialLinks = styled.div`
  display: flex;
  gap: 16px;
`;

export const SocialLink = styled.a`
  display: flex;
  padding: 10px;
  border-radius: 12px;
  color: ${({ theme }) => theme.colors.title};
`;
