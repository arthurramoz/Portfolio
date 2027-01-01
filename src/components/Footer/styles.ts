import Link from 'next/link';
import styled, { css } from 'styled-components';

export const Container = styled.footer`
  width: 100%;
  padding: 88px ${({ theme }) => theme.gutter} 32px;
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.onDark.title};

  ${({ theme }) => theme.media.tablet} {
    padding-top: 64px;
    padding-bottom: 96px;
  }
`;

export const Columns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 6fr) minmax(0, 2fr) minmax(0, 4fr);
  gap: 48px;

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
    gap: 40px 24px;
  }

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const Bio = styled.div`
  h2 {
    font-size: ${({ theme }) => theme.fontSizes.overlay};
    font-weight: 800;
    line-height: 0.95;
    letter-spacing: -0.045em;
  }

  p {
    max-width: 44ch;
    margin-top: 20px;
    font-size: ${({ theme }) => theme.fontSizes.body};
    line-height: 1.6;
    color: ${({ theme }) => theme.onDark.soft};
  }

  ${({ theme }) => theme.media.tablet} {
    grid-column: 1 / -1;
  }
`;

export const Column = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;

  h3 {
    margin-bottom: 8px;
    font-size: ${({ theme }) => theme.fontSizes.body};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.primary1};
  }
`;

const link = css`
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  border-radius: 8px;
  font-size: ${({ theme }) => theme.fontSizes.lead};
  font-weight: 700;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
`;

export const FooterLink = styled(Link)`
  ${link}
`;

export const FooterAnchor = styled.a`
  ${link}
`;

export const BottomRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 32px;
  margin-top: 72px;
  font-size: ${({ theme }) => theme.fontSizes.small};
  color: ${({ theme }) => theme.onDark.soft};

  ${FooterLink} {
    font-size: ${({ theme }) => theme.fontSizes.small};
  }

  ${({ theme }) => theme.media.tablet} {
    margin-top: 48px;
  }
`;
