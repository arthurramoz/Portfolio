'use client';

import { FiMail } from 'react-icons/fi';
import { getExperienceLabel } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import { ContactLink, Stat, Stats, StatsRow } from './styles';

const CareerSummary = () => {
  const { t } = useLanguage();

  return (
    <StatsRow>
      <Stats>
        <Stat>
          <dt>{t('projects.impact.years')}</dt>
          <dd>{getExperienceLabel()}</dd>
        </Stat>
      </Stats>

      <ContactLink href="/contato">
        <FiMail size={15} aria-hidden="true" />
        {t('projects.impact.cta')}
      </ContactLink>
    </StatsRow>
  );
};

export default CareerSummary;
