import type { ProjectItem } from '@/types/project';

const byMostRecent = (a: ProjectItem, b: ProjectItem) =>
  b.year * 100 + (b.month ?? 0) - (a.year * 100 + (a.month ?? 0));

export const getProjects = async (): Promise<ProjectItem[]> => {
  const { default: projects } = await import('@/mock/projects.json');

  return (projects as ProjectItem[])
    .filter(project => !project.hidden)
    .sort(byMostRecent);
};

export const selectHomeProjects = (projects: ProjectItem[]): ProjectItem[] =>
  projects
    .filter(project => project.homeOrder !== undefined)
    .sort((a, b) => (a.homeOrder ?? 0) - (b.homeOrder ?? 0));
