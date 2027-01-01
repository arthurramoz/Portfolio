'use client';

import { useRef } from 'react';
import { PROJECT_TYPE_ICONS } from '@/config/projects';
import ProjectCover from '@/components/ProjectCover';
import { useLanguage } from '@/contexts/LanguageContext';
import { SPRING_POP } from '@/styles/motion';
import type { ProjectItem } from '@/types/project';
import { getProjectImage } from '@/utils/projects';
import { Meta, OpenButton, Row, Thumb, Title } from './styles';

interface ProjectRowProps {
  project: ProjectItem;
  fromRight: boolean;
  onOpen: (project: ProjectItem, origin?: HTMLElement) => void;
}

const ProjectRow = ({ project, fromRight, onOpen }: ProjectRowProps) => {
  const { t } = useLanguage();
  const thumb = useRef<HTMLDivElement>(null);
  const image = getProjectImage(project);
  const Icon = PROJECT_TYPE_ICONS[project.projectType];

  return (
    <Row
      initial={{ opacity: 0, x: fromRight ? 90 : -90 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={SPRING_POP}
    >
      <Thumb ref={thumb}>
        {image ? (
          <ProjectCover project={project} sizes="320px" />
        ) : (
          <Icon aria-hidden="true" />
        )}
      </Thumb>
      <Title>
        <h3>
          <OpenButton
            type="button"
            aria-haspopup="dialog"
            onClick={() =>
              onOpen(project, image ? thumb.current ?? undefined : undefined)
            }
          >
            {project.title}
          </OpenButton>
        </h3>
        {project.roleKey && <p>{t(project.roleKey)}</p>}
      </Title>
      <Meta>
        <span>{t(`projects.type.${project.projectType}`)}</span>
        <span>{project.year}</span>
      </Meta>
    </Row>
  );
};

export default ProjectRow;
