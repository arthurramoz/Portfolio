'use client';

import { ButtonRow, LiquidAnchor } from '@/components/LiquidButton';
import PageHeader from '@/components/PageHeader';
import Portrait from '@/components/Portrait';
import { ABOUT_SECTIONS } from '@/config/about';
import { useLanguage } from '@/contexts/LanguageContext';
import Career from './Career';
import CoursesSection from './Courses';
import SkillsSection from './Skills';
import { Bio, Intro } from './styles';

const AboutPage = () => {
  const { t } = useLanguage();

  return (
    <>
      <Intro>
        <Bio>
          <PageHeader
            title={t('about.title')}
            description={t('about.subtitle')}
          />
          <p>{t('who.bio.p1')}</p>
          <p>{t('about.p1')}</p>
          <ButtonRow>
            {ABOUT_SECTIONS.map(({ id, labelKey }, index) => (
              <LiquidAnchor
                key={id}
                href={`#${id}`}
                $variant={index === 0 ? 'solid' : 'outline'}
              >
                {t(labelKey)}
              </LiquidAnchor>
            ))}
          </ButtonRow>
        </Bio>
        <Portrait />
      </Intro>

      <Career />
      <SkillsSection />
      <CoursesSection />
    </>
  );
};

export default AboutPage;
