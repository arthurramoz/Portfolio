'use client';

import { FiAlertCircle, FiCpu, FiTrendingUp } from 'react-icons/fi';
import { useLanguage } from '@/contexts/LanguageContext';
import type { CaseStudy } from '@/types/content';
import { StepHeader, StepText, Story, StoryStep } from './styles';

interface CaseStoryProps {
  study: CaseStudy;
}

/** Problema, solução e resultado do estudo de caso. */
const CaseStory = ({ study }: CaseStoryProps) => {
  const { t } = useLanguage();
  const steps = [
    {
      label: 'cases.section.problem',
      text: study.problemKey,
      icon: FiAlertCircle,
    },
    { label: 'cases.section.approach', text: study.approachKey, icon: FiCpu },
    {
      label: 'cases.section.result',
      text: study.resultKey,
      icon: FiTrendingUp,
    },
  ];

  return (
    <Story>
      {steps.map(({ label, text, icon: Icon }) => (
        <StoryStep key={label}>
          <StepHeader>
            <Icon size={16} aria-hidden="true" />
            {t(label)}
          </StepHeader>
          <StepText>{t(text)}</StepText>
        </StoryStep>
      ))}
    </Story>
  );
};

export default CaseStory;
