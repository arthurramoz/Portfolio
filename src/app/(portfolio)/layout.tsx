import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import PortfolioContent from '@/components/PortfolioContent';
import SkipLink from '@/components/SkipLink';
import { PropsWithChildren } from 'react';

const PortfolioLayout = ({ children }: PropsWithChildren) => {
  return (
    <>
      <SkipLink />
      <Navbar />
      <PortfolioContent>{children}</PortfolioContent>
      <Footer />
    </>
  );
};

export default PortfolioLayout;
