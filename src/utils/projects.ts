import type { ProjectFilter } from '@/config/projects';
import type { ProjectItem } from '@/types/project';

const normalize = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[^a-z0-9]/g, '');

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

export const getProjectImage = ({ cover, images }: ProjectItem) =>
  cover ?? images?.[0];

const mediaRank = (project: ProjectItem) => {
  if (project.cover) return 0;
  return project.images?.length ? 1 : 2;
};

const isShowcase = ({ featured, cover }: ProjectItem) =>
  Boolean(featured && cover);

export const groupProjects = (
  projects: ProjectItem[],
  filter: ProjectFilter,
) => {
  const visible = projects
    .filter(project => filter === 'all' || project.projectType === filter)
    .sort((a, b) => mediaRank(a) - mediaRank(b));

  return {
    showcase: visible.filter(isShowcase),
    others: visible.filter(project => !isShowcase(project)),
  };
};

export const countByFilter = (projects: ProjectItem[], filter: ProjectFilter) =>
  filter === 'all'
    ? projects.length
    : projects.filter(project => project.projectType === filter).length;

export const getProjectHref = (project: ProjectItem) =>
  `/projetos?project=${encodeURIComponent(project.title)}`;
