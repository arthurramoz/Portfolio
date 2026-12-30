import type { PropsWithChildren } from 'react';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import PortfolioContent from '@/components/PortfolioContent';
import Prefetch from '@/components/Prefetch';
import SkipLink from '@/components/SkipLink';
import { versionsQuery } from '@/services/queries';

const PortfolioLayout = ({ children }: PropsWithChildren) => (
  <Prefetch queries={[versionsQuery]}>
    <SkipLink />
    <Navbar />
    <PortfolioContent>{children}</PortfolioContent>
    <Footer />
  </Prefetch>
);

export default PortfolioLayout;
