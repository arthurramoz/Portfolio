import { motion } from 'motion/react';
import styled from 'styled-components';
import { CSS_OUT, CSS_SPRING } from '@/styles/motion';

export const Case = styled(motion.article)`
  border-top: 2px solid ${({ theme }) => theme.colors.title};

  &:last-child {
    border-bottom: 2px solid ${({ theme }) => theme.colors.title};
  }
`;

export const CaseHeading = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.row};
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.045em;
`;

export const CaseButton = styled.button`
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 20px;
  padding: 22px 0;
  border: none;
  border-radius: 14px;
  background: none;
  font: inherit;
  letter-spacing: inherit;
  text-align: left;
  color: ${({ theme }) => theme.colors.title};
`;

export const Toggle = styled.span<{ $open: boolean }>`
  position: relative;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: ${({ $open, theme }) =>
    $open ? theme.colors.secondary1 : theme.colors.btnPrimaryBg};
  color: ${({ $open, theme }) =>
    $open ? theme.colors.ink : theme.colors.btnPrimaryText};
  transform: ${({ $open }) => ($open ? 'rotate(180deg)' : 'none')};
  transition: background 0.3s, transform 0.5s ${CSS_SPRING};

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 32%;
    right: 32%;
    height: 4px;
    margin-top: -2px;
    border-radius: 4px;
    background: currentColor;
  }

  &::after {
    transform: ${({ $open }) => ($open ? 'none' : 'rotate(90deg)')};
    transition: transform 0.4s ${CSS_SPRING};
  }

  ${({ theme }) => theme.media.tablet} {
    width: 48px;
    height: 48px;
  }
`;

export const Panels = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }
`;

export const Panel = styled.section`
  padding: 26px;
  border-radius: 22px;
  background: ${({ theme }) => theme.colors.cardBg};
  color: ${({ theme }) => theme.colors.title};
  transition: transform 0.6s ${CSS_SPRING};

  h3,
  h4 {
    margin-bottom: 8px;
    font-size: ${({ theme }) => theme.fontSizes.h5};
    font-weight: 800;
    letter-spacing: -0.02em;
  }

  p {
    font-size: ${({ theme }) => theme.fontSizes.body};
    line-height: 1.6;
  }

  &:nth-child(2) {
    transition-delay: 0.05s;
  }

  &:nth-child(3) {
    background: ${({ theme }) => theme.colors.primary1};
    color: ${({ theme }) => theme.colors.ink};
    transition-delay: 0.1s;
  }

  ${({ theme }) => theme.media.tablet} {
    padding: 20px;
  }
`;

export const Body = styled.div`
  overflow: hidden;

  > :last-child {
    margin-bottom: 26px;
  }
`;

export const Domain = styled.span`
  display: block;
  margin-bottom: 6px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  letter-spacing: -0.01em;
  color: ${({ theme }) => theme.colors.accentText};
`;

export const Summary = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px 56px;
  margin-bottom: 28px;

  > p {
    max-width: 44ch;
    font-size: ${({ theme }) => theme.fontSizes.h5};
    font-weight: 500;
    line-height: 1.45;
  }
`;

export const Metrics = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: 14px 40px;

  dt {
    font-size: ${({ theme }) => theme.fontSizes.small};
    color: ${({ theme }) => theme.colors.subtitle};
  }

  dd {
    font-size: ${({ theme }) => theme.fontSizes.h5};
    font-weight: 800;
    letter-spacing: -0.02em;
  }
`;

export const Technologies = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 20px;
  margin-top: 20px;
  list-style: none;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const Clip = styled.div<{ $open: boolean }>`
  display: grid;
  grid-template-rows: ${({ $open }) => ($open ? '1fr' : '0fr')};
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  transition: grid-template-rows 0.5s ${CSS_OUT}, visibility 0.5s;

  ${Panel} {
    transform: ${({ $open }) =>
      $open ? 'none' : 'translateY(60px) rotate(3deg)'};
  }
`;
