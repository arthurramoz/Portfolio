'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { PROJECT_FILTERS, type ProjectFilter } from '@/config/projects';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ProjectItem } from '@/types/project';
import {
  countByFilter,
  findProjectByName,
  groupProjects,
} from '@/utils/projects';
import ProjectCard from './ProjectCard';
import ProjectModal from './ProjectModal';
import {
  FilterBar,
  FilterButton,
  ProjectsGrid,
  Section,
  SectionLabel,
} from './styles';

/** Cards da primeira dobra no desktop: carregam a capa sem lazy. */
const PRIORITY_CARDS = 3;

const ProjectGallery = ({ projects }: { projects: ProjectItem[] }) => {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [filter, setFilter] = useState<ProjectFilter>('all');

  // Abre o projeto vindo de /projetos?project=nome (links da home e externos)
  useEffect(() => {
    const name = new URLSearchParams(window.location.search).get('project');
    const match = name && findProjectByName(projects, name);
    if (match) setSelected(match);
  }, [projects]);

  const closeModal = useCallback(() => setSelected(null), []);

  const sections = useMemo(() => {
    const { featured, others } = groupProjects(projects, filter);
    return [
      { labelKey: 'projects.section.featured', items: featured },
      { labelKey: 'projects.section.more', items: others },
    ].filter(({ items }) => items.length > 0);
  }, [projects, filter]);

  return (
    <>
      <FilterBar>
        {PROJECT_FILTERS.map(key => ({
          key,
          count: countByFilter(projects, key),
        }))
          .filter(({ count }) => count > 0)
          .map(({ key, count }) => (
            <FilterButton
              key={key}
              type="button"
              aria-pressed={filter === key}
              $active={filter === key}
              onClick={() => setFilter(key)}
            >
              {t(`projects.filter.${key}`)}
              <span>{count}</span>
            </FilterButton>
          ))}
      </FilterBar>

      {sections.map(({ labelKey, items }, section) => (
        <Section key={labelKey}>
          <SectionLabel>{t(labelKey)}</SectionLabel>
          <ProjectsGrid>
            {items.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                onOpen={setSelected}
                featured={project.featured}
                priority={section === 0 && index < PRIORITY_CARDS}
              />
            ))}
          </ProjectsGrid>
        </Section>
      ))}

      {selected && <ProjectModal project={selected} onClose={closeModal} />}
    </>
  );
};

export default ProjectGallery;
