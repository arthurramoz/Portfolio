'use client';

import type { ReactNode } from 'react';
import { motion, type Transition } from 'motion/react';
import styled from 'styled-components';
import { PageLead } from '@/components/Pages/global';
import { SPRING_POP } from '@/styles/motion';

const Header = styled.header`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 22px;
  margin-bottom: clamp(40px, 8svh, 80px);
`;

const Title = styled(motion.h1)`
  font-size: ${({ theme }) => theme.fontSizes.scene};
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.045em;
  transform-origin: 0 100%;
`;

const Dot = styled(motion.span)`
  display: inline-block;
  width: 0.17em;
  height: 0.17em;
  margin-left: 0.06em;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary1};
  transform-origin: 50% 100%;
`;

const BOUNCE = {
  y: [-700, 0, -110, 0, -34, 0],
  scaleY: [1.2, 0.6, 1.1, 0.8, 1, 1],
  scaleX: [0.9, 1.4, 0.95, 1.2, 1, 1],
};

const BOUNCE_TIMING: Transition = {
  duration: 1.15,
  times: [0, 0.34, 0.56, 0.76, 0.88, 1],
  ease: ['easeIn', 'easeOut', 'easeIn', 'easeOut', 'easeIn'],
};

interface PageHeaderProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

const PageHeader = ({ title, description, children }: PageHeaderProps) => (
  <Header>
    <Title
      initial={{ y: 90, rotate: 4 }}
      animate={{ y: 0, rotate: 0 }}
      transition={SPRING_POP}
    >
      {title}
      <Dot
        aria-hidden="true"
        initial={{ y: BOUNCE.y[0] }}
        animate={BOUNCE}
        transition={BOUNCE_TIMING}
      />
    </Title>
    {description && <PageLead>{description}</PageLead>}
    {children}
  </Header>
);

export default PageHeader;
