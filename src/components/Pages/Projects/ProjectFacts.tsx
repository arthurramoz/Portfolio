'use client';

import { FiClock, FiLayers, FiZap } from 'react-icons/fi';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ProjectItem } from '@/types/project';
import { Facts } from './shared.styles';

interface ProjectFactsProps {
  project: ProjectItem;
  showPlatforms?: boolean;
  className?: string;
}

/** Destaque, duração e número de plataformas do projeto. */
const ProjectFacts = ({
  project,
  showPlatforms,
  className,
}: ProjectFactsProps) => {
  const { t } = useLanguage();
  const { highlightKey, durationKey, platforms = [] } = project;

  const facts = [
    ...(highlightKey ? [{ icon: FiZap, text: t(highlightKey) }] : []),
    ...(durationKey ? [{ icon: FiClock, text: t(durationKey) }] : []),
    ...(showPlatforms && platforms.length > 1
      ? [
          {
            icon: FiLayers,
            text: `${platforms.length} ${t('projects.platforms')}`,
          },
        ]
      : []),
  ];

  if (facts.length === 0) return null;

  return (
    <Facts className={className}>
      {facts.map(({ icon: Icon, text }) => (
        <li key={text}>
          <Icon size={14} aria-hidden="true" />
          {text}
        </li>
      ))}
    </Facts>
  );
};

export default ProjectFacts;
