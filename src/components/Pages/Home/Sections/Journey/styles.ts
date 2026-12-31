import styled, { css } from 'styled-components';

interface StillProps {
  $still: boolean;
}

export const Track = styled.section<StillProps & { $length: number }>`
  position: relative;
  width: 100%;
  height: ${({ $still, $length }) => ($still ? 'auto' : `${100 + $length}svh`)};
  background: ${({ theme }) => theme.onDark.scene};
`;

export const Stage = styled.div<StillProps>`
  position: ${({ $still }) => ($still ? 'relative' : 'sticky')};
  top: 0;
  height: ${({ $still }) => ($still ? 'auto' : '100svh')};
  overflow: clip;
  color: ${({ theme }) => theme.onDark.title};
`;

export const Title = styled.h2<StillProps>`
  position: ${({ $still }) => ($still ? 'static' : 'absolute')};
  top: 104px;
  left: ${({ theme }) => theme.gutter};
  right: ${({ theme }) => theme.gutter};
  padding: ${({ $still, theme }) =>
    $still ? `96px ${theme.gutter} 40px` : '0'};
  font-size: ${({ theme }) => theme.fontSizes.journey};
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.045em;

  ${({ theme }) => theme.media.tablet} {
    top: 88px;
    font-size: ${({ theme }) => theme.fontSizes.journeyCompact};
  }
`;

export const TitleDot = styled.span<StillProps>`
  display: inline-block;
  width: 0.17em;
  height: 0.17em;
  margin-left: 0.06em;
  border-radius: 50%;
  background: ${({ $still, theme }) =>
    $still ? theme.colors.primary1 : 'transparent'};
`;

export const Steps = styled.ol<StillProps>`
  list-style: none;
  will-change: transform;

  ${({ $still, theme }) =>
    $still
      ? css`
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 10px;
          padding: 0 ${theme.gutter} 96px;

          ${theme.media.lg} {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          ${theme.media.mobile} {
            grid-template-columns: minmax(0, 1fr);
          }
        `
      : css`
          position: absolute;
          top: 0;
          left: 0;
          height: 100%;
          --step: max(300px, 25vw);

          ${theme.media.tablet} {
            --step: 70vw;
          }
        `}
`;

export const Step = styled.li<StillProps & { $index: number }>`
  padding: 26px;
  border-radius: 26px;
  background: ${({ theme }) => theme.onDark.raised};
  transition: background 0.3s, color 0.3s;

  ${({ $still, $index }) =>
    !$still &&
    css`
      position: absolute;
      top: ${56 - $index * 8.5}svh;
      left: calc(var(--step) * ${$index});
      width: calc(var(--step) - 10px);
      height: 160svh;
    `}

  &[data-active='true'] {
    background: ${({ theme }) => theme.colors.primary2};
    color: ${({ theme }) => theme.colors.ink};
  }

  strong {
    display: block;
    font-size: ${({ theme }) => theme.fontSizes.year};
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.05em;
  }

  h3 {
    margin: 12px 0 10px;
    font-size: ${({ theme }) => theme.fontSizes.h5};
    font-weight: 800;
    line-height: 1.2;
    letter-spacing: -0.02em;
    hyphens: auto;
  }

  ${({ theme }) => theme.media.mobile} {
    padding: 22px;

    h3 {
      font-size: ${({ theme }) => theme.fontSizes.lead};
    }
  }

  p {
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: ${({ $still }) => ($still ? 'none' : 5)};
    font-size: ${({ theme }) => theme.fontSizes.small};
    line-height: 1.5;
    color: ${({ theme }) => theme.onDark.soft};
  }

  &[data-active='true'] p {
    color: inherit;
  }
`;

export const Ball = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: var(--ball, 60px);
  height: var(--ball, 60px);
  margin: calc(var(--ball, 60px) / -2) 0 0 calc(var(--ball, 60px) / -2);
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary1};
  pointer-events: none;
  will-change: transform;
  visibility: hidden;
`;

export const Flood = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ theme }) => theme.colors.primary1};
  pointer-events: none;
  visibility: hidden;
`;
