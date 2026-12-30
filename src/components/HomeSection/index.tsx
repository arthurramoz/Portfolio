'use client';

import type { ReactNode } from 'react';
import styled from 'styled-components';
import { RevealGroup, RevealItem } from '@/components/Reveal';
import SectionHeader from '@/components/SectionHeader';

const Section = styled.section`
  width: 100%;
  max-width: ${({ theme }) => theme.max};
  margin: 0 auto;
  padding: 96px 40px;

  ${({ theme }) => theme.media.lg} {
    padding: 72px 24px 56px;
  }

  ${({ theme }) => theme.media.sm} {
    padding: 56px 6vw;
  }
`;

interface HomeSectionProps {
  id: string;
  subtitle: string;
  title: string;
  children: ReactNode;
}

/** Seção da home com título padrão e entrada animada. */
const HomeSection = ({ id, subtitle, title, children }: HomeSectionProps) => (
  <Section id={id}>
    <RevealGroup>
      <RevealItem>
        <SectionHeader subtitle={subtitle} title={title} />
      </RevealItem>
      {children}
    </RevealGroup>
  </Section>
);

export default HomeSection;
