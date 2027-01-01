'use client';

import { useMemo, useRef } from 'react';
import { FiX } from 'react-icons/fi';
import { LiquidAnchor } from '@/components/LiquidButton';
import ProjectCover from '@/components/ProjectCover';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollLock } from '@/hooks/useScrollLock';
import type { ProjectItem } from '@/types/project';
import { getProjectImage } from '@/utils/projects';
import ImageCarousel from '../ImageCarousel';
import { Tag } from '../shared.styles';
import PlatformDetails from './PlatformDetails';
import {
  Backdrop,
  ModalCloseButton,
  ModalDescription,
  ModalDialog,
  ModalHighlight,
  ModalLead,
  ModalMedia,
  ModalMore,
  ModalRole,
  ModalScroll,
  ModalSubheading,
  ModalTags,
  ModalText,
  ModalTitle,
} from './styles';
import { useModalFlight } from './useModalFlight';

interface ProjectModalProps {
  project: ProjectItem;
  origin?: HTMLElement;
  onClose: () => void;
}

const TITLE_ID = 'project-modal-title';
const COVER_SIZES = '(max-width: 900px) 92vw, 58vw';

const getLoadedCover = (origin?: HTMLElement) => {
  const loaded = origin?.querySelector('img')?.currentSrc;
  return loaded ? { backgroundImage: `url("${loaded}")` } : undefined;
};

const ProjectModal = ({ project, origin, onClose }: ProjectModalProps) => {
  const { t } = useLanguage();
  const backdrop = useRef<HTMLDivElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const refs = useMemo(() => ({ backdrop, media, text }), []);
  const close = useModalFlight(refs, origin, onClose);
  const dialogRef = useFocusTrap<HTMLDivElement>(true, close);
  useScrollLock(true);

  const image = getProjectImage(project);
  const { images = [], platforms = [] } = project;

  return (
    <ModalDialog
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={TITLE_ID}
      tabIndex={-1}
    >
      <Backdrop ref={backdrop} />
      <ModalScroll>
        <ModalCloseButton
          type="button"
          aria-label={t('projects.modal.close')}
          onClick={close}
        >
          <FiX size={24} aria-hidden="true" />
        </ModalCloseButton>

        <ModalLead $solo={!image}>
          {image && (
            <ModalMedia ref={media} style={getLoadedCover(origin)}>
              <ProjectCover project={project} sizes={COVER_SIZES} eager />
            </ModalMedia>
          )}
          <ModalText ref={text}>
            <ModalTitle id={TITLE_ID}>{project.title}</ModalTitle>
            {project.roleKey && <ModalRole>{t(project.roleKey)}</ModalRole>}
            <ModalDescription>{t(project.descriptionKey)}</ModalDescription>
            <ModalHighlight project={project} />
            {project.link && (
              <LiquidAnchor
                $variant="light"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('projects.card.live')}
              </LiquidAnchor>
            )}
          </ModalText>
        </ModalLead>

        <ModalMore>
          <ModalSubheading>{t('projects.modal.stack')}</ModalSubheading>
          <ModalTags>
            {project.tags.map(tag => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </ModalTags>

          {images.length > 1 && (
            <ImageCarousel images={images} alt={project.title} />
          )}

          {platforms.length > 0 && (
            <>
              <ModalSubheading>{t('projects.modal.platforms')}</ModalSubheading>
              {platforms.map(platform => (
                <PlatformDetails key={platform.title} platform={platform} />
              ))}
            </>
          )}
        </ModalMore>
      </ModalScroll>
    </ModalDialog>
  );
};

export default ProjectModal;
