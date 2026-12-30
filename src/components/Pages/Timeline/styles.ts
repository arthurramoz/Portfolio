import styled from 'styled-components';
import { motion } from 'motion/react';

const ANCHOR = 34;
const PILL_HEIGHT = 36;
const PILL_HEIGHT_MOBILE = 32;
const DOT_SIZE = 12;
const SPINE_SIZE = 36;
const SPINE_SIZE_MOBILE = 32;
const MOBILE_COLUMN = 32;

export const TimelineWrapper = styled.div`
  position: relative;
  max-width: 1120px;
  margin: 0 auto;
`;

export const SpineTop = styled.div`
  position: relative;
  z-index: 3;
  width: ${SPINE_SIZE}px;
  height: ${SPINE_SIZE}px;
  margin: 0 auto 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.navbarBg};
  border: 1px solid ${({ theme }) => theme.colors.navbarBorder};
  color: ${({ theme }) => theme.colors.title};
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);

  ${({ theme }) => theme.media.md} {
    width: ${SPINE_SIZE_MOBILE}px;
    height: ${SPINE_SIZE_MOBILE}px;
    margin: 0 0 28px;
  }
`;

const spineLine = `
  position: absolute;
  top: ${SPINE_SIZE}px;
  bottom: 0;
  left: calc(50% - 1px);
  width: 2px;
`;

export const SpineRail = styled.div`
  ${spineLine}
  z-index: 1;
  background: linear-gradient(
    to bottom,
    ${({ theme }) => theme.colors.navbarBorder} 0%,
    ${({ theme }) => theme.colors.navbarBorder} 92%,
    transparent 100%
  );

  ${({ theme }) => theme.media.md} {
    top: ${SPINE_SIZE_MOBILE}px;
    left: ${MOBILE_COLUMN / 2 - 1}px;
  }
`;

export const SpineBeam = styled(motion.div)`
  ${spineLine}
  z-index: 2;
  transform-origin: top center;
  background: linear-gradient(
    to bottom,
    ${({ theme }) => theme.colors.primary1} 0%,
    ${({ theme }) => theme.colors.primary2} 100%
  );
  mask-image: linear-gradient(to bottom, black 0%, black 92%, transparent 100%);
  -webkit-mask-image: linear-gradient(
    to bottom,
    black 0%,
    black 92%,
    transparent 100%
  );

  ${({ theme }) => theme.media.md} {
    top: ${SPINE_SIZE_MOBILE}px;
    left: ${MOBILE_COLUMN / 2 - 1}px;
  }
`;

export const TimelineRow = styled(motion.div)<{ $cardLeft: boolean }>`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 56px minmax(0, 1fr);
  grid-template-areas: ${({ $cardLeft }) =>
    $cardLeft ? '"card node date"' : '"date node card"'};
  column-gap: 32px;
  align-items: start;
  margin-bottom: 56px;

  &:last-child {
    margin-bottom: 0;
  }

  ${({ theme }) => theme.media.md} {
    grid-template-columns: ${MOBILE_COLUMN}px minmax(0, 1fr);
    grid-template-areas:
      'node date'
      '. card';
    column-gap: 16px;
    row-gap: 12px;
    margin-bottom: 40px;
  }
`;

export const DateCell = styled.div<{ $cardLeft: boolean }>`
  grid-area: date;
  justify-self: ${({ $cardLeft }) => ($cardLeft ? 'start' : 'end')};
  margin-top: ${ANCHOR - PILL_HEIGHT / 2}px;

  ${({ theme }) => theme.media.md} {
    justify-self: start;
    margin-top: 0;
  }
`;

export const NodeCell = styled.div`
  grid-area: node;
  justify-self: center;
  margin-top: ${ANCHOR - DOT_SIZE / 2}px;
  position: relative;
  z-index: 3;

  ${({ theme }) => theme.media.md} {
    margin-top: ${PILL_HEIGHT_MOBILE / 2 - DOT_SIZE / 2}px;
  }
`;

export const DatePill = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: ${PILL_HEIGHT}px;
  padding: 0 18px;
  border-radius: 9999px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
  background: ${({ theme }) => theme.colors.btnPrimaryBg};
  color: ${({ theme }) => theme.colors.btnPrimaryText};

  ${({ theme }) => theme.media.md} {
    height: ${PILL_HEIGHT_MOBILE}px;
    padding: 0 14px;
    font-size: ${({ theme }) => theme.fontSizes.caption};
  }
`;

export const NodeDot = styled.span`
  display: block;
  width: ${DOT_SIZE}px;
  height: ${DOT_SIZE}px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accentText};
  box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.primary1}26;
`;
