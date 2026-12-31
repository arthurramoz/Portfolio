import styled, { css } from 'styled-components';

interface StillProps {
  $still: boolean;
}

const stillGrid = css`
  position: relative;
  height: auto;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  padding: 120px ${({ theme }) => theme.gutter} 80px;

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
`;

const stillRow = css`
  position: static;
  grid-column: 1 / -1;
`;

export const Track = styled.section<StillProps>`
  position: relative;
  width: 100%;
  height: ${({ $still }) => ($still ? 'auto' : '330svh')};
`;

export const GalleryAnchor = styled.span`
  position: absolute;
  top: 205svh;
`;

export const Stage = styled.div<StillProps>`
  position: sticky;
  top: 0;
  height: 100svh;
  overflow: clip;
  touch-action: pan-y;
  cursor: grab;
  ${({ $still }) => $still && stillGrid}
`;

export const Scene = styled.div<StillProps>`
  position: absolute;
  inset: 0;
  perspective: 1500px;
  transform-style: preserve-3d;
  ${({ $still }) => $still && 'display: contents;'}
`;

export const Name = styled.h1<StillProps>`
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  font-size: ${({ theme }) => theme.fontSizes.heroName};
  font-weight: 800;
  line-height: 0.86;
  letter-spacing: -0.045em;
  text-align: center;
  color: ${({ theme }) => theme.colors.title};
  transform: translateY(-62%);
  user-select: none;

  span {
    display: block;
  }

  ${({ theme }) => theme.media.tablet} {
    top: 62%;
    font-size: ${({ theme }) => theme.fontSizes.heroNameCompact};
  }

  ${({ $still }) =>
    $still &&
    css`
      ${stillRow}
      order: -3;
      transform: none;
    `}
`;

export const Intro = styled.div<StillProps>`
  position: absolute;
  z-index: 3;
  top: 104px;
  left: ${({ theme }) => theme.gutter};
  right: ${({ theme }) => theme.gutter};
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px 40px;

  ${({ theme }) => theme.media.tablet} {
    top: 84px;
    flex-direction: column;
    gap: 14px;
  }

  ${({ $still }) =>
    $still &&
    css`
      ${stillRow}
      order: -2;
      padding: 24px 0 40px;
    `}
`;

export const Description = styled.p`
  max-width: 50ch;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 500;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.title};

  strong {
    display: block;
    margin-bottom: 4px;
    font-size: ${({ theme }) => theme.fontSizes.h5};
    font-weight: 800;
    letter-spacing: -0.02em;
  }
`;

export const GalleryHeading = styled.div<StillProps>`
  position: absolute;
  z-index: 3;
  top: 50%;
  left: ${({ theme }) => theme.gutter};
  width: 23vw;
  max-width: 340px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 28px;
  opacity: 0;
  visibility: hidden;
  color: ${({ theme }) => theme.colors.title};
  transform: translateY(-50%);

  h2 {
    font-size: ${({ theme }) => theme.fontSizes.gallery};
    font-weight: 800;
    line-height: 0.95;
    letter-spacing: -0.045em;
  }

  ${({ theme }) => theme.media.tablet} {
    top: 84px;
    right: ${({ theme }) => theme.gutter};
    bottom: 32px;
    width: auto;
    max-width: none;
    justify-content: space-between;
    transform: none;
    pointer-events: none;

    a {
      pointer-events: auto;
    }

    h2 {
      font-size: ${({ theme }) => theme.fontSizes.galleryCompact};
    }
  }

  ${({ $still }) =>
    $still &&
    css`
      ${stillRow}
      order: -1;
      width: auto;
      max-width: none;
      flex-flow: row wrap;
      align-items: center;
      justify-content: space-between;
      opacity: 1;
      visibility: visible;
      transform: none;
      padding-bottom: 16px;
    `}
`;
