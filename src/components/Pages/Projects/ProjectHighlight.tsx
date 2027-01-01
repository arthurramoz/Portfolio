'use client';

import { FiZap } from 'react-icons/fi';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ProjectItem } from '@/types/project';
import { Highlight } from './shared.styles';

interface ProjectHighlightProps {
  project: ProjectItem;
  className?: string;
}

const ProjectHighlight = ({ project, className }: ProjectHighlightProps) => {
  const { t } = useLanguage();
  if (!project.highlightKey) return null;

  return (
    <Highlight className={className}>
      <FiZap size={14} aria-hidden="true" />
      {t(project.highlightKey)}
    </Highlight>
  );
};

export default ProjectHighlight;
