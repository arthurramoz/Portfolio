'use client';

import { useRef } from 'react';
import { FiExternalLink } from 'react-icons/fi';
import { useLanguage } from '@/contexts/LanguageContext';
import { useStillScene } from '@/hooks/useStillScene';
import type { ProjectItem } from '@/types/project';
import { getProjectImage } from '@/utils/projects';
import ProjectFacts from '../ProjectFacts';
import {
  Actions,
  Cover,
  Details,
  LiveLink,
  OpenButton,
  Panel,
  PANEL_TONES,
  Sheet,
  Stack,
  Text,
} from './styles';
import { useStack } from './useStack';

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
          <Sheet $tone={PANEL_TONES[index % PANEL_TONES.length]}>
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
              <ProjectFacts project={project} />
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
              <img
                src={getProjectImage(project)}
                alt=""
                width={1280}
                height={960}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </Cover>
          </Sheet>
        </Panel>
      ))}
    </Stack>
  );
};

export default ProjectStack;
