import type { ProjectItem } from '@/types/project';
import { getProjectImage } from '@/utils/projects';

const byMostRecent = (a: ProjectItem, b: ProjectItem) =>
  b.year * 100 + (b.month ?? 0) - (a.year * 100 + (a.month ?? 0));

export const getProjects = async (): Promise<ProjectItem[]> => {
  const { default: projects } = await import('@/mock/projects.json');

  return (projects as ProjectItem[])
    .filter(project => !project.hidden)
    .sort(byMostRecent);
};

const homeRank = ({ homeOrder }: ProjectItem) => homeOrder ?? Infinity;

export const selectShowcaseProjects = (
  projects: ProjectItem[],
): ProjectItem[] =>
  projects
    .filter(project => getProjectImage(project))
    .sort((a, b) => {
      const [first, second] = [homeRank(a), homeRank(b)];
      return first === second ? 0 : first - second;
    });
