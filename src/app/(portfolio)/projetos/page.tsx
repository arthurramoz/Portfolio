import ProjectsContent from '@/components/Pages/Projects';
import Prefetch from '@/components/Prefetch';
import { projectsQuery } from '@/services/queries';

const ProjectsPage = () => (
  <Prefetch queries={[projectsQuery]}>
    <ProjectsContent />
  </Prefetch>
);

export default ProjectsPage;
