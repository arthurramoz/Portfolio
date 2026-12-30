import CoursesPage from '@/components/Pages/Courses';
import Prefetch from '@/components/Prefetch';
import { coursesQuery } from '@/services/queries';

const CoursesRoute = () => (
  <Prefetch queries={[coursesQuery]}>
    <CoursesPage />
  </Prefetch>
);

export default CoursesRoute;
