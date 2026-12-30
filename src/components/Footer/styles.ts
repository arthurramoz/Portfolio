import Link from 'next/link';
import styled from 'styled-components';

export const FooterContainer = styled.footer`
  width: 100%;
  background: ${({ theme }) => theme.colors.footerBg};
  padding: 80px 40px 40px;

  ${({ theme }) => theme.media.lg} {
    padding: 64px 24px 32px;
  }

  ${({ theme }) => theme.media.sm} {
    padding: 48px 16px 24px;
  }
`;

export const FooterContent = styled.div`
  max-width: ${({ theme }) => theme.max};
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto max-content max-content;
  gap: 64px;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: 1fr 1fr;
    gap: 48px;
  }

  ${({ theme }) => theme.media.md} {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

export const FooterBrand = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const BrandName = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.h5};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.footerHeading};
  letter-spacing: -0.02em;
`;

export const BrandDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.body};
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.footerText};
  max-width: 360px;
`;

export const SocialRow = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 8px;
`;

export const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.colors.footerBorder};
  color: ${({ theme }) => theme.colors.footerIcon};
`;

export const FooterColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const ColumnTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.colors.footerHeading};
  margin-bottom: 4px;
`;

export const FooterLink = styled(Link)`
  width: fit-content;
  font-size: ${({ theme }) => theme.fontSizes.body};
  color: ${({ theme }) => theme.colors.footerLink};
`;

export const FooterToggle = styled.button`
  width: fit-content;
  margin-top: 8px;
  padding: 0;
  border: none;
  background: none;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  letter-spacing: 0.06em;
  text-align: left;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.footerLink};
`;

export const ContactItem = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  color: ${({ theme }) => theme.colors.footerLink};
  overflow-wrap: anywhere;
`;

export const Divider = styled.div`
  width: 100%;
  max-width: ${({ theme }) => theme.max};
  margin: 48px auto 0;
  height: 1px;
  background: ${({ theme }) => theme.colors.footerBorder};
`;

export const BottomRow = styled.div`
  max-width: ${({ theme }) => theme.max};
  margin: 24px auto 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  color: ${({ theme }) => theme.colors.footerText};
  padding: 0 40px;

  ${({ theme }) => theme.media.lg} {
    padding: 0 24px;
  }
`;

export const VersionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const VersionItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  color: ${({ theme }) => theme.colors.footerLink};
`;

export const VersionTag = styled.span<{ $active?: boolean }>`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 2px 6px;
  border-radius: 4px;
  background: ${({ $active, theme }) =>
    $active ? `${theme.colors.primary1}20` : `${theme.colors.footerText}15`};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.primary1 : theme.colors.footerText};
`;

export const VersionDate = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  color: ${({ theme }) => theme.colors.footerText};
  margin-left: auto;
`;
