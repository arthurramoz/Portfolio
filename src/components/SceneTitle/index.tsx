'use client';

import { motion } from 'motion/react';
import styled from 'styled-components';
import { SPRING_POP } from '@/styles/motion';

const Title = styled(motion.h2)`
  font-size: ${({ theme }) => theme.fontSizes.scene};
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.045em;
  transform-origin: 0 100%;
`;

const SceneTitle = ({ children }: { children: string }) => (
  <Title
    initial={{ opacity: 0, y: 120, rotate: 4 }}
    whileInView={{ opacity: 1, y: 0, rotate: 0 }}
    viewport={{ once: true, margin: '0px 0px 80px' }}
    transition={SPRING_POP}
  >
    {children}
  </Title>
);

export default SceneTitle;
