'use client';

import { useQuery } from '@tanstack/react-query';
import ContentState from '@/components/ContentState';
import PageHeader from '@/components/PageHeader';
import { PageWrapper } from '@/components/Pages/global';
import { useLanguage } from '@/contexts/LanguageContext';
import { projectsQuery } from '@/services/queries';
import CareerSummary from './CareerSummary';
import ProjectGallery from './ProjectGallery';

const ProjectsPage = () => {
  const { t } = useLanguage();
  const query = useQuery(projectsQuery);

  return (
    <PageWrapper>
      <PageHeader
        title={t('projects.title.all')}
        description={t('projects.subtitle.all')}
      />
      <CareerSummary />
      <ContentState query={query} empty={t('projects.empty')}>
        {projects => <ProjectGallery projects={projects} />}
      </ContentState>
    </PageWrapper>
  );
};

export default ProjectsPage;
