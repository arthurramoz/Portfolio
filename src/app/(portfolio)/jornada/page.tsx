import TimelinePage from '@/components/Pages/Timeline';
import Prefetch from '@/components/Prefetch';
import { timelineQuery } from '@/services/queries';

const TimelineRoute = () => (
  <Prefetch queries={[timelineQuery]}>
    <TimelinePage />
  </Prefetch>
);

export default TimelineRoute;
