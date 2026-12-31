import { motion } from 'motion/react';
import styled from 'styled-components';
import SceneSection from '@/components/SceneSection';
import { OVERLAP } from '@/libs/journey/path';

export const Section = styled(SceneSection)<{ $overlap: boolean }>`
  position: relative;
  z-index: 1;
  margin-top: ${({ $overlap }) => ($overlap ? `-${OVERLAP}svh` : '0')};
  background: ${({ theme }) => theme.colors.primary1};
  color: ${({ theme }) => theme.colors.ink};
  scroll-margin-top: 24px;
  ${({ $overlap }) => $overlap && 'padding-top: 72px;'}
`;

export const Portrait = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
  align-items: center;
  gap: 5vw;

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    gap: 32px;
  }
`;

export const Bio = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;

  p {
    max-width: 58ch;
    font-size: ${({ theme }) => theme.fontSizes.lead};
    font-weight: 500;
    line-height: 1.55;
  }

  p:first-of-type {
    margin-top: 12px;
  }
`;

export const Photo = styled(motion.div)`
  position: relative;
  justify-self: end;
  width: min(100%, 68svh);
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.ink};

  img {
    object-fit: cover;
    object-position: 50% 24%;
  }

  ${({ theme }) => theme.media.tablet} {
    justify-self: start;
    width: min(100%, 420px);
  }
`;

export const Facts = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 72px;
  list-style: none;

  li {
    padding: 22px 26px;
    border-radius: 22px;
    background: ${({ theme }) => theme.colors.primary2};
    font-size: ${({ theme }) => theme.fontSizes.h5};
    font-weight: 700;
    line-height: 1.3;
    letter-spacing: -0.02em;
    text-wrap: balance;
  }

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
    margin-top: 40px;
  }
`;

export const Stacks = styled.div`
  margin-top: 56px;

  h3 {
    margin-bottom: 16px;
    font-size: ${({ theme }) => theme.fontSizes.h5};
    font-weight: 800;
    letter-spacing: -0.02em;
  }
`;

export const StackList = styled(motion.ul)`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
`;

export const Stack = styled(motion.li)`
  padding: 10px 20px;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.ink};
  color: ${({ theme }) => theme.colors.white};
  font-size: ${({ theme }) => theme.fontSizes.h5};
  font-weight: 700;
  letter-spacing: -0.02em;

  ${({ theme }) => theme.media.tablet} {
    padding: 8px 16px;
    font-size: ${({ theme }) => theme.fontSizes.body};
  }
`;
