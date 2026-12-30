import styled, { css } from 'styled-components';

export const PageHint = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const RowWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 56px;

  ${({ theme }) => theme.media.md} {
    gap: 40px;
  }
`;

export const RowLabel = styled.h2`
  margin-bottom: 16px;
  font-size: ${({ theme }) => theme.fontSizes.lead};
  font-weight: 700;
  letter-spacing: -0.01em;
  color: ${({ theme }) => theme.colors.title};
`;

export const SkillGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  grid-auto-flow: dense;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 12px;
  }

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 10px;
  }

  /* Dois blocos grandes ou três pequenos por linha */
  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 8px;
  }
`;

const surface = css`
  background: ${({ theme }) => theme.colors.cardBg};
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
`;

/** Quanto maior o domínio, maior o bloco. */
export const SkillTile = styled.li<{ $large: boolean }>`
  ${surface}
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${({ $large }) => ($large ? '16px' : '10px')};
  aspect-ratio: 1;
  min-width: 0;
  padding: 8px;
  border-radius: 16px;
  color: ${({ theme }) => theme.colors.title};
  grid-column: span ${({ $large }) => ($large ? 2 : 1)};
  grid-row: span ${({ $large }) => ($large ? 2 : 1)};

  ${({ theme }) => theme.media.mobile} {
    grid-column: span ${({ $large }) => ($large ? 3 : 2)};
    grid-row: span ${({ $large }) => ($large ? 3 : 2)};
  }

  svg {
    width: ${({ $large }) => ($large ? '40%' : '38%')};
    height: auto;
  }
`;

export const SkillName = styled.span`
  max-width: 100%;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  text-align: center;
  overflow-wrap: anywhere;
  line-height: 1.2;
  color: ${({ theme }) => theme.colors.title};
`;

export const FavoritesSection = styled.section`
  margin-bottom: 56px;

  ${({ theme }) => theme.media.md} {
    margin-bottom: 40px;
  }
`;

export const FavoritesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;

  ${({ theme }) => theme.media.md} {
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }
`;

export const FavoriteCard = styled.article`
  ${surface}
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 24px 28px;
  border-radius: 20px;

  ${({ theme }) => theme.media.md} {
    padding: 20px;
  }
`;

export const FavoriteHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  color: ${({ theme }) => theme.colors.title};
`;

export const FavoriteName = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lead};
  font-weight: 700;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.title};
`;

export const FavoriteBadge = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const FavoriteDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.small};
  line-height: 1.65;
  color: ${({ theme }) => theme.colors.subtitle};
`;
