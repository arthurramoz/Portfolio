import { motion } from 'motion/react';
import styled from 'styled-components';

export const Row = styled(motion.article)`
  position: relative;
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr) auto;
  align-items: center;
  gap: 36px;
  padding: 20px 0;
  border-top: 2px solid ${({ theme }) => theme.colors.title};

  &:has(:focus-visible) {
    border-radius: 14px;
    box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.focusRing};
  }

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: 104px minmax(0, 1fr);
    gap: 4px 18px;
    padding: 14px 0;
  }
`;

export const Thumb = styled.div`
  display: grid;
  place-items: center;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 18px;
  background: ${({ theme }) => theme.colors.primary1};
  color: ${({ theme }) => theme.colors.ink};

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 0 0;
  }

  svg {
    width: 34%;
    height: auto;
  }

  ${({ theme }) => theme.media.tablet} {
    grid-row: 1 / span 2;
    border-radius: 14px;
  }
`;

export const Title = styled.div`
  h3 {
    font-size: ${({ theme }) => theme.fontSizes.row};
    font-weight: 800;
    line-height: 1.04;
    letter-spacing: -0.045em;
  }

  p {
    margin-top: 6px;
    font-size: ${({ theme }) => theme.fontSizes.lead};
    color: ${({ theme }) => theme.colors.subtitle};
  }

  ${({ theme }) => theme.media.tablet} {
    align-self: end;

    p {
      margin-top: 2px;
      font-size: ${({ theme }) => theme.fontSizes.small};
      line-height: 1.35;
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
  }
`;

export const Meta = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  font-size: ${({ theme }) => theme.fontSizes.lead};
  font-weight: 700;

  ${({ theme }) => theme.media.tablet} {
    align-self: start;
    flex-direction: row;
    gap: 14px;
    font-size: ${({ theme }) => theme.fontSizes.small};
  }
`;
