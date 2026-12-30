'use client';

import { useQuery } from '@tanstack/react-query';
import { FiArrowRight } from 'react-icons/fi';
import ContentState from '@/components/ContentState';
import ProjectCard from '@/components/Pages/Projects/ProjectCard';
import { ProjectsGrid } from '@/components/Pages/Projects/styles';
import { useLanguage } from '@/contexts/LanguageContext';
import { selectHomeProjects } from '@/services/projects.service';
import { projectsQuery } from '@/services/queries';
import { getProjectHref } from '@/utils/projects';
import { AllLink, Header, MobileAllLink, Section, Tag, Title } from './styles';

const Featured = () => {
  const { t } = useLanguage();
  const query = useQuery({ ...projectsQuery, select: selectHomeProjects });

  const allProjects = (
    <>
      {t('home.featured.cta')}
      <FiArrowRight size={15} aria-hidden="true" />
    </>
  );

  return (
    <Section id="projects">
      <Header>
        <div>
          <Tag>{t('home.featured.tag')}</Tag>
          <Title>{t('home.featured.title')}</Title>
        </div>
        <AllLink href="/projetos">{allProjects}</AllLink>
      </Header>

      <ContentState query={query} empty={t('projects.empty')}>
        {projects => (
          <ProjectsGrid>
            {projects.map(project => (
              <ProjectCard
                key={project.title}
                project={project}
                href={getProjectHref(project)}
              />
            ))}
          </ProjectsGrid>
        )}
      </ContentState>

      <MobileAllLink href="/projetos">{allProjects}</MobileAllLink>
    </Section>
  );
};

export default Featured;
