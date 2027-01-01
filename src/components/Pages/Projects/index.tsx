'use client';

import { useQuery } from '@tanstack/react-query';
import ContentState from '@/components/ContentState';
import { LiquidLink } from '@/components/LiquidButton';
import PageHeader from '@/components/PageHeader';
import { PageWrapper } from '@/components/Pages/global';
import { CONTACT_PATH } from '@/config/navigation';
import { getExperienceLabel } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import { projectsQuery } from '@/services/queries';
import ProjectGallery from './ProjectGallery';
import { HeaderRow } from './styles';

const ProjectsPage = () => {
  const { t } = useLanguage();
  const query = useQuery(projectsQuery);

  return (
    <PageWrapper>
      <PageHeader
        title={t('projects.title.all')}
        description={t('projects.subtitle.all')}
      >
        <HeaderRow>
          <LiquidLink href={CONTACT_PATH}>
            {t('projects.impact.cta')}
          </LiquidLink>
          <p>
            {getExperienceLabel()} {t('projects.impact.years')}
          </p>
        </HeaderRow>
      </PageHeader>
      <ContentState query={query} empty={t('projects.empty')}>
        {projects => <ProjectGallery projects={projects} />}
      </ContentState>
    </PageWrapper>
  );
};

export default ProjectsPage;
