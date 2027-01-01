'use client';

import type { PropsWithChildren } from 'react';
import { Main } from '@/app/styles';
import { MAIN_CONTENT_ID } from '@/components/SkipLink';

const PortfolioContent = ({ children }: PropsWithChildren) => (
  <Main id={MAIN_CONTENT_ID} tabIndex={-1}>
    {children}
  </Main>
);

export default PortfolioContent;
