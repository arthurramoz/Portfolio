'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Pill from '@/components/Pill';
import { PROJECT_FILTERS, type ProjectFilter } from '@/config/projects';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ProjectItem } from '@/types/project';
import {
  countByFilter,
  findProjectByName,
  groupProjects,
} from '@/utils/projects';
import ProjectModal from './ProjectModal';
import ProjectRow from './ProjectRow';
import ProjectStack from './ProjectStack';
import { FilterBar, List, SectionTitle } from './styles';

interface Selection {
  project: ProjectItem;
  origin?: HTMLElement;
}

const ProjectGallery = ({ projects }: { projects: ProjectItem[] }) => {
  const { t } = useLanguage();
  const [selection, setSelection] = useState<Selection | null>(null);
  const [filter, setFilter] = useState<ProjectFilter>('all');

  useEffect(() => {
    const name = new URLSearchParams(window.location.search).get('project');
    const project = name && findProjectByName(projects, name);
    if (project) setSelection({ project });
  }, [projects]);

  const open = useCallback(
    (project: ProjectItem, origin?: HTMLElement) =>
      setSelection({ project, origin }),
    [],
  );
  const close = useCallback(() => setSelection(null), []);

  const { showcase, others } = useMemo(
    () => groupProjects(projects, filter),
    [projects, filter],
  );

  return (
    <>
      <FilterBar>
        {PROJECT_FILTERS.map(key => ({
          key,
          count: countByFilter(projects, key),
        }))
          .filter(({ count }) => count > 0)
          .map(({ key, count }) => (
            <Pill
              key={key}
              type="button"
              aria-pressed={filter === key}
              $active={filter === key}
              onClick={() => setFilter(key)}
            >
              {t(`projects.filter.${key}`)}
              <span>{count}</span>
            </Pill>
          ))}
      </FilterBar>

      {showcase.length > 0 && (
        <section>
          <SectionTitle>{t('projects.section.featured')}</SectionTitle>
          <ProjectStack key={filter} projects={showcase} onOpen={open} />
        </section>
      )}

      {others.length > 0 && (
        <section>
          <SectionTitle>{t('projects.section.more')}</SectionTitle>
          <List>
            {others.map((project, index) => (
              <ProjectRow
                key={`${filter}-${project.title}`}
                project={project}
                fromRight={index % 2 === 1}
                onOpen={open}
              />
            ))}
          </List>
        </section>
      )}

      {selection && (
        <ProjectModal
          project={selection.project}
          origin={selection.origin}
          onClose={close}
        />
      )}
    </>
  );
};

export default ProjectGallery;
