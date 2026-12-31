'use client';

import { FiClock, FiZap } from 'react-icons/fi';
import { useLanguage } from '@/contexts/LanguageContext';
import type { ProjectItem } from '@/types/project';
import { Facts } from './shared.styles';

interface ProjectFactsProps {
  project: ProjectItem;
  className?: string;
}

/** Destaque e duração do projeto. */
const ProjectFacts = ({ project, className }: ProjectFactsProps) => {
  const { t } = useLanguage();
  const { highlightKey, durationKey } = project;

  const facts = [
    ...(highlightKey ? [{ icon: FiZap, text: t(highlightKey) }] : []),
    ...(durationKey ? [{ icon: FiClock, text: t(durationKey) }] : []),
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
