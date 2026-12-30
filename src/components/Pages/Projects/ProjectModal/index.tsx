'use client';

import { FiExternalLink, FiX } from 'react-icons/fi';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollLock } from '@/hooks/useScrollLock';
import type { ProjectItem } from '@/types/project';
import ImageCarousel from '../ImageCarousel';
import { Logo, Tag } from '../shared.styles';
import PlatformDetails from './PlatformDetails';
import {
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalDescription,
  ModalFacts,
  ModalHeader,
  ModalLive,
  ModalOverlay,
  ModalRole,
  ModalSubheading,
  ModalTags,
  ModalTitle,
} from './styles';

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
}

const TITLE_ID = 'project-modal-title';

const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const { t } = useLanguage();
  const dialogRef = useFocusTrap<HTMLDivElement>(true, onClose);
  useScrollLock(true);

  const { images = [], platforms = [] } = project;

  return (
    <ModalOverlay
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <ModalContent
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={TITLE_ID}
        tabIndex={-1}
      >
        <ModalHeader>
          {project.logo && <Logo src={project.logo} alt="" />}
          <ModalTitle id={TITLE_ID}>{project.title}</ModalTitle>
          <ModalCloseButton
            type="button"
            aria-label={t('projects.modal.close')}
            onClick={onClose}
          >
            <FiX size={18} aria-hidden="true" />
          </ModalCloseButton>
        </ModalHeader>

        <ModalBody>
          {images.length > 0 && (
            <ImageCarousel images={images} alt={project.title} />
          )}

          {project.roleKey && <ModalRole>{t(project.roleKey)}</ModalRole>}
          <ModalDescription>{t(project.descriptionKey)}</ModalDescription>
          <ModalFacts project={project} />

          {project.link && (
            <ModalLive
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('projects.card.live')}
              <FiExternalLink size={15} aria-hidden="true" />
            </ModalLive>
          )}

          <ModalSubheading>{t('projects.modal.stack')}</ModalSubheading>
          <ModalTags>
            {project.tags.map(tag => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </ModalTags>

          {platforms.length > 0 && (
            <>
              <ModalSubheading>{t('projects.modal.platforms')}</ModalSubheading>
              {platforms.map(platform => (
                <PlatformDetails key={platform.title} platform={platform} />
              ))}
            </>
          )}
        </ModalBody>
      </ModalContent>
    </ModalOverlay>
  );
};

export default ProjectModal;
