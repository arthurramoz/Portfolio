'use client';

import { useRef } from 'react';
import { FiExternalLink } from 'react-icons/fi';
import ProjectCover from '@/components/ProjectCover';
import { useLanguage } from '@/contexts/LanguageContext';
import { useStillScene } from '@/hooks/useStillScene';
import type { ProjectItem } from '@/types/project';
import ProjectHighlight from '../ProjectHighlight';
import {
  Actions,
  Cover,
  Details,
  LiveLink,
  OpenButton,
  Panel,
  Sheet,
  Stack,
  Text,
} from './styles';
import { useStack } from './useStack';

const COVER_SIZES = '(max-width: 900px) 92vw, 50vw';

interface ProjectStackProps {
  projects: ProjectItem[];
  onOpen: (project: ProjectItem, origin?: HTMLElement) => void;
}

const ProjectStack = ({ projects, onOpen }: ProjectStackProps) => {
  const { t } = useLanguage();
  const still = useStillScene();
  const stack = useRef<HTMLDivElement>(null);
  useStack(stack, !still);

  return (
    <Stack ref={stack}>
      {projects.map((project, index) => (
        <Panel key={project.title} $index={index} $still={still}>
          <Sheet $tone={project.tone ?? 'sky'}>
            <Text>
              <h3>
                <OpenButton
                  type="button"
                  aria-haspopup="dialog"
                  onClick={event =>
                    onOpen(
                      project,
                      event.currentTarget
                        .closest('article')
                        ?.querySelector<HTMLElement>('[data-cover]') ??
                        undefined,
                    )
                  }
                >
                  {project.title}
                </OpenButton>
              </h3>
              {project.roleKey && <strong>{t(project.roleKey)}</strong>}
              <p>{t(project.descriptionKey)}</p>
              <ProjectHighlight project={project} />
              <Actions>
                <Details aria-hidden="true">
                  {t('projects.card.details')}
                </Details>
                {project.link && (
                  <LiveLink
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t('projects.card.live')}: ${project.title}`}
                  >
                    {t('projects.card.live')}
                    <FiExternalLink size={18} aria-hidden="true" />
                  </LiveLink>
                )}
              </Actions>
            </Text>
            <Cover data-cover="">
              <ProjectCover
                project={project}
                sizes={COVER_SIZES}
                eager={index === 0}
              />
            </Cover>
          </Sheet>
        </Panel>
      ))}
    </Stack>
  );
};

export default ProjectStack;
