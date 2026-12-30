import SkillsPage from '@/components/Pages/Skills';
import Prefetch from '@/components/Prefetch';
import { skillsQuery } from '@/services/queries';

const SkillsRoute = () => (
  <Prefetch queries={[skillsQuery]}>
    <SkillsPage />
  </Prefetch>
);

export default SkillsRoute;
