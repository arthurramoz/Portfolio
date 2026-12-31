import styled, { css } from 'styled-components';
import { Facts } from '../shared.styles';

export type PanelTone = 'cyan' | 'dark' | 'pink' | 'sky';

export const PANEL_TONES: PanelTone[] = ['cyan', 'dark', 'pink', 'sky'];

const GAP = 24;
const LEDGE = 14;

const tones = {
  cyan: css`
    background: ${({ theme }) => theme.colors.primary1};
    color: ${({ theme }) => theme.colors.ink};
  `,
  dark: css`
    background: ${({ theme }) => theme.onDark.raised};
    color: ${({ theme }) => theme.onDark.title};
  `,
  pink: css`
    background: ${({ theme }) => theme.colors.secondary2};
    color: ${({ theme }) => theme.colors.ink};
  `,
  sky: css`
    background: ${({ theme }) => theme.colors.primary2};
    color: ${({ theme }) => theme.colors.ink};
  `,
};

export const Stack = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: ${GAP}px;
`;

export const Panel = styled.article<{ $index: number; $still: boolean }>`
  position: ${({ $still }) => ($still ? 'relative' : 'sticky')};
  top: ${({ $index }) => `calc(88px + ${$index * LEDGE}px)`};

  ${({ theme }) => theme.media.tablet} {
    top: ${({ $index }) => `calc(76px + ${$index * LEDGE}px)`};
  }
`;

export const Sheet = styled.div<{ $tone: PanelTone }>`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  align-items: center;
  gap: 4vw;
  min-height: min(72svh, 640px);
  padding: clamp(24px, 3.4vw, 52px);
  border-radius: 36px;
  transform-origin: 50% 0;
  ${({ $tone }) => tones[$tone]}

  &:has(h3 :focus-visible) {
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.glassSolid},
      0 0 0 7px ${({ theme }) => theme.colors.focusRing};
  }

  ${({ theme }) => theme.media.tablet} {
    display: flex;
    flex-direction: column-reverse;
    align-items: stretch;
    justify-content: flex-end;
    gap: 20px;
    min-height: min(74svh, 620px);
    padding: 14px 14px 22px;
    border-radius: 28px;
  }
`;

export const Text = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;

  h3 {
    font-size: ${({ theme }) => theme.fontSizes.overlay};
    font-weight: 800;
    line-height: 0.95;
    letter-spacing: -0.045em;
  }

  strong {
    font-size: ${({ theme }) => theme.fontSizes.h5};
    font-weight: 700;
    line-height: 1.3;
    letter-spacing: -0.02em;
  }

  p {
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 4;
    font-size: ${({ theme }) => theme.fontSizes.body};
    line-height: 1.55;
  }

  ${Facts} li,
  ${Facts} svg {
    color: inherit;
  }

  ${({ theme }) => theme.media.tablet} {
    gap: 10px;
    padding: 0 8px;

    p {
      -webkit-line-clamp: 3;
    }

    strong {
      font-size: ${({ theme }) => theme.fontSizes.body};
    }
  }
`;

export const OpenButton = styled.button`
  border: none;
  background: none;
  font: inherit;
  letter-spacing: inherit;
  text-align: left;
  color: inherit;

  &:focus-visible:focus-visible {
    box-shadow: none;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 36px;
  }
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-top: 8px;
`;

const action = css`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 48px;
  padding: 0 24px;
  border-radius: 999px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
`;

export const Details = styled.span`
  ${action}
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.white};
`;

export const LiveLink = styled.a`
  ${action}
  position: relative;
  z-index: 1;
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.ink};
`;

export const Cover = styled.div`
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 22px;
  background: ${({ theme }) => theme.onDark.canvas};

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 0 0;
  }

  ${({ theme }) => theme.media.tablet} {
    border-radius: 18px;
  }
`;
