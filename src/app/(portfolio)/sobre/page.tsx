import AboutPage from '@/components/Pages/About';
import Prefetch from '@/components/Prefetch';
import { coursesQuery, skillsQuery, timelineQuery } from '@/services/queries';

const AboutRoute = () => (
  <Prefetch queries={[timelineQuery, skillsQuery, coursesQuery]}>
    <AboutPage />
  </Prefetch>
);

export default AboutRoute;
