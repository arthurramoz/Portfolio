'use client';

import { FiGlobe, FiMapPin } from 'react-icons/fi';
import { CAREER_STATS, getExperienceLabel } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import { Fact, Facts, ProfileDetails } from './styles';

const HeroFacts = () => {
  const { t } = useLanguage();

  return (
    <ProfileDetails>
      <summary>{t('hero.details')}</summary>
      <Facts>
        <Fact>
          <strong>{getExperienceLabel()}</strong>
          {t('projects.impact.years')}
        </Fact>
        <Fact>
          <strong>{CAREER_STATS.professionalProjects}</strong>
          {t('profile.stats.professional')}
        </Fact>
        <Fact>
          <FiMapPin size={14} aria-hidden="true" />
          {t('hero.fact.location')}
        </Fact>
        <Fact>
          <FiGlobe size={14} aria-hidden="true" />
          {t('hero.fact.english')}
        </Fact>
      </Facts>
    </ProfileDetails>
  );
};

export default HeroFacts;
