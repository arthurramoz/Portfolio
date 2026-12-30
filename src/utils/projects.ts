import type { ProjectFilter } from '@/config/projects';
import type { ProjectItem } from '@/types/project';

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9]/g, '');

/** Acha o projeto de um link como /projetos?project=nome. */
export const findProjectByName = (projects: ProjectItem[], name: string) => {
  const wanted = normalize(name);
  if (!wanted) return undefined;

  const titled = projects.map(project => ({
    project,
    title: normalize(project.title),
  }));
  const match =
    titled.find(({ title }) => title === wanted) ??
    titled.find(
      ({ title }) => title.includes(wanted) || wanted.includes(title),
    );

  return match?.project;
};

/** Projetos com capa primeiro, depois os que têm prints. */
const mediaRank = (project: ProjectItem) => {
  if (project.cover) return 0;
  return project.images?.length ? 1 : 2;
};

export const groupProjects = (
  projects: ProjectItem[],
  filter: ProjectFilter,
) => {
  const visible = projects
    .filter(project => filter === 'all' || project.projectType === filter)
    .sort((a, b) => mediaRank(a) - mediaRank(b));

  return {
    featured: visible.filter(project => project.featured),
    others: visible.filter(project => !project.featured),
  };
};

export const countByFilter = (projects: ProjectItem[], filter: ProjectFilter) =>
  filter === 'all'
    ? projects.length
    : projects.filter(project => project.projectType === filter).length;

export const getProjectHref = (project: ProjectItem) =>
  `/projetos?project=${encodeURIComponent(project.title)}`;
