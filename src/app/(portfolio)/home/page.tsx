import HomeContent from '@/components/Pages/Home';
import Prefetch from '@/components/Prefetch';
import { casesQuery, projectsQuery, timelineQuery } from '@/services/queries';

const HomePage = () => (
  <Prefetch queries={[projectsQuery, casesQuery, timelineQuery]}>
    <HomeContent />
  </Prefetch>
);

export default HomePage;
