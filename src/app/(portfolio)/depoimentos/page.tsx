import TestimonialsPage from '@/components/Pages/Testimonials';
import Prefetch from '@/components/Prefetch';
import { testimonialsQuery } from '@/services/queries';

const TestimonialsRoute = () => (
  <Prefetch queries={[testimonialsQuery]}>
    <TestimonialsPage />
  </Prefetch>
);

export default TestimonialsRoute;
