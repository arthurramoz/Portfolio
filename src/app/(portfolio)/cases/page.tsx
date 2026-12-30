import CasesPage from '@/components/Pages/Cases';
import Prefetch from '@/components/Prefetch';
import { casesQuery } from '@/services/queries';

const CasesRoute = () => (
  <Prefetch queries={[casesQuery]}>
    <CasesPage />
  </Prefetch>
);

export default CasesRoute;
