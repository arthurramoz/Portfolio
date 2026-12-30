import HomeContent from '@/components/Pages/Home';
import Prefetch from '@/components/Prefetch';
import { projectsQuery } from '@/services/queries';

const HomePage = () => (
  <Prefetch queries={[projectsQuery]}>
    <HomeContent />
  </Prefetch>
);

export default HomePage;
