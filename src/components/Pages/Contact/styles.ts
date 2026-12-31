import { motion } from 'motion/react';
import styled from 'styled-components';

export const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  align-items: start;
  gap: 5vw;

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
  }
`;

export const Channels = styled.div`
  border-bottom: 2px solid ${({ theme }) => theme.colors.title};
`;

export const Channel = styled(motion.a)`
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 28px 0;
  border-top: 2px solid ${({ theme }) => theme.colors.title};
  overflow-wrap: anywhere;

  span {
    font-size: ${({ theme }) => theme.fontSizes.body};
    font-weight: 700;
    color: ${({ theme }) => theme.colors.accentText};
  }

  strong {
    font-size: ${({ theme }) => theme.fontSizes.channel};
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -0.04em;
  }

  ${({ theme }) => theme.media.tablet} {
    padding: 20px 0;
  }
`;
