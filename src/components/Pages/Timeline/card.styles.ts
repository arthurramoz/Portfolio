import styled, { type DefaultTheme } from 'styled-components';
import type { CompanyKey } from '@/types/content';

export const CardCell = styled.div<{ $cardLeft: boolean }>`
  grid-area: card;
  justify-self: ${({ $cardLeft }) => ($cardLeft ? 'end' : 'start')};
  width: 100%;
  max-width: 500px;

  ${({ theme }) => theme.media.md} {
    justify-self: stretch;
    max-width: none;
  }
`;

export const Card = styled.article`
  padding: 24px 26px;
  border-radius: 20px;
  background: ${({ theme }) => theme.colors.cardBg};
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};

  ${({ theme }) => theme.media.md} {
    padding: 20px;
  }
`;

export const CategoryTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 22px;
  margin-bottom: 12px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${({ theme }) => theme.colors.accentText};
`;

export const CardTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lead};
  font-weight: 700;
  line-height: 1.35;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.title};
  margin-bottom: 10px;

  ${({ theme }) => theme.media.md} {
    font-size: ${({ theme }) => theme.fontSizes.body};
  }
`;

const companyColor = (theme: DefaultTheme, company?: CompanyKey) => {
  if (company === 'codotech') return theme.colors.companyCodotech;
  if (company === 'mestres') return theme.colors.companyMestres;
  return theme.colors.accentText;
};

export const CompanyAccent = styled.span<{ $company?: CompanyKey }>`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-weight: 800;
  vertical-align: middle;
  color: ${({ $company, theme }) => companyColor(theme, $company)};
`;

export const CompanyTitleLogo = styled.img`
  width: auto;
  height: 18px;
  object-fit: contain;
`;

export const CardDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.small};
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.text};
`;
