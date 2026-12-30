'use client';

import { FiMail } from 'react-icons/fi';
import { CAREER_STATS, getExperienceLabel } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import { ContactLink, Stat, Stats, StatsRow } from './styles';

const CareerSummary = () => {
  const { t } = useLanguage();
  const stats = [
    {
      labelKey: 'profile.stats.professional',
      value: CAREER_STATS.professionalProjects,
    },
    { labelKey: 'profile.stats.production', value: CAREER_STATS.inProduction },
    { labelKey: 'projects.impact.years', value: getExperienceLabel() },
  ];

  return (
    <StatsRow>
      <Stats>
        {stats.map(({ labelKey, value }) => (
          <Stat key={labelKey}>
            <dt>{t(labelKey)}</dt>
            <dd>{value}</dd>
          </Stat>
        ))}
      </Stats>

      <ContactLink href="/contato">
        <FiMail size={15} aria-hidden="true" />
        {t('projects.impact.cta')}
      </ContactLink>
    </StatsRow>
  );
};

export default CareerSummary;
