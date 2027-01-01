'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import styled from 'styled-components';
import { PROFESSIONAL_NAME } from '@/config/profile';
import { SPRING_POP } from '@/styles/motion';

const Frame = styled(motion.div)`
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

const Portrait = () => (
  <Frame
    initial={{ opacity: 0, y: 160, rotate: -6, scale: 0.8 }}
    whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
    viewport={{ once: true }}
    transition={SPRING_POP}
  >
    <Image
      src="/me/1.jpg"
      alt={PROFESSIONAL_NAME}
      fill
      sizes="(max-width: 900px) 90vw, 45vw"
    />
  </Frame>
);

export default Portrait;
