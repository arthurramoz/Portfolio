import styled, { css } from 'styled-components';

const surface = css`
  border-radius: 20px;
  background: ${({ theme }) => theme.colors.cardBg};
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
`;

export const TestimonialsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(340px, 100%), 1fr));
  gap: 24px;
`;

export const TestimonialCard = styled.figure`
  ${surface}
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin: 0;
  padding: 32px;

  ${({ theme }) => theme.media.md} {
    padding: 24px 20px;
  }
`;

export const QuoteText = styled.blockquote`
  flex: 1;
  margin: 0;
  font-size: ${({ theme }) => theme.fontSizes.body};
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.title};
`;

export const AuthorInfo = styled.figcaption`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const AuthorName = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.title};
`;

export const AuthorRole = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const EmptyState = styled.div`
  ${surface}
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 80px 32px;
  text-align: center;
`;

export const EmptyIcon = styled.div`
  color: ${({ theme }) => theme.colors.accentText};
`;

export const EmptyText = styled.p`
  max-width: 360px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.subtitle};
`;
