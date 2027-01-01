import styled, { css } from 'styled-components';

export type Tone = 'cyan' | 'pink' | 'neutral';

export const GROUP_TONES: Tone[] = ['cyan', 'pink', 'neutral'];

const tones = {
  cyan: css`
    background: ${({ theme }) => theme.colors.primary1};
    color: ${({ theme }) => theme.colors.ink};
  `,
  pink: css`
    background: ${({ theme }) => theme.colors.secondary2};
    color: ${({ theme }) => theme.colors.ink};
  `,
  neutral: css`
    background: ${({ theme }) => theme.colors.btnPrimaryBg};
    color: ${({ theme }) => theme.colors.btnPrimaryText};
  `,
};

interface StillProps {
  $still: boolean;
}

export const Pit = styled.div<StillProps>`
  position: relative;
  overflow: hidden;
  border-radius: 36px;
  background: ${({ theme }) => theme.colors.cardBg};
  touch-action: pan-y;
  user-select: none;

  ${({ $still }) =>
    $still
      ? css`
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 32px 20px;
        `
      : css`
          height: clamp(440px, 68svh, 640px);
        `}

  ${({ theme }) => theme.media.mobile} {
    border-radius: 28px;
  }
`;

export const Ball = styled.span<StillProps & { $tone: Tone; $level: number }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8%;
  border-radius: 50%;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 800;
  letter-spacing: -0.02em;
  ${({ $tone }) => tones[$tone]}

  svg {
    width: 34%;
    height: 34%;
  }

  ${({ $still, $level }) =>
    $still
      ? css`
          width: ${72 + $level * 14}px;
          height: ${72 + $level * 14}px;
        `
      : css`
          position: absolute;
          top: 0;
          left: 0;
          cursor: grab;
          visibility: hidden;
          will-change: transform;

          [data-named='false'] & span {
            display: none;
          }

          [data-named='false'] & svg {
            width: 52%;
            height: 52%;
          }
        `}
`;

export const Legend = styled.span<{ $tone: Tone }>`
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  ${({ $tone }) => tones[$tone]}
`;

const columns = css`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 40px;

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
`;

export const Groups = styled.div`
  ${columns}
  margin-top: 40px;
`;

export const Group = styled.div`
  h3 {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 14px;
    font-size: ${({ theme }) => theme.fontSizes.h5};
    font-weight: 800;
    letter-spacing: -0.02em;
  }

  ul {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 20px;
    list-style: none;
    font-size: ${({ theme }) => theme.fontSizes.lead};
    color: ${({ theme }) => theme.colors.subtitle};
  }
`;

export const FavoritesTitle = styled.h3`
  margin: clamp(72px, 12svh, 120px) 0 28px;
  font-size: ${({ theme }) => theme.fontSizes.row};
  font-weight: 800;
  letter-spacing: -0.045em;
`;

export const FavoriteList = styled.div`
  ${columns}
`;

export const Favorite = styled.article`
  padding-top: 24px;
  border-top: 2px solid ${({ theme }) => theme.colors.title};

  h4 {
    font-size: ${({ theme }) => theme.fontSizes.h3};
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.04em;
  }

  strong {
    display: block;
    margin: 8px 0 16px;
    font-size: ${({ theme }) => theme.fontSizes.body};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.accentText};
  }

  p {
    font-size: ${({ theme }) => theme.fontSizes.body};
    line-height: 1.65;
    color: ${({ theme }) => theme.colors.subtitle};
  }
`;
