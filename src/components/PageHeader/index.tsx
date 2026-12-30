'use client';

import type { ReactNode } from 'react';
import {
  PageDescription,
  PageHeading,
  PageTag,
  PageTitleWrapper,
} from '@/components/Pages/global';
import { EASE_OUT } from '@/styles/motion';

interface PageHeaderProps {
  tag?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

const enter = (delay = 0) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: EASE_OUT, delay },
});

/** Cabeçalho padrão das páginas internas. */
const PageHeader = ({ tag, title, description, children }: PageHeaderProps) => (
  <PageTitleWrapper>
    {tag && <PageTag {...enter()}>{tag}</PageTag>}
    <PageHeading {...enter(0.04)}>{title}</PageHeading>
    {description && (
      <PageDescription {...enter(0.08)}>{description}</PageDescription>
    )}
    {children}
  </PageTitleWrapper>
);

export default PageHeader;
