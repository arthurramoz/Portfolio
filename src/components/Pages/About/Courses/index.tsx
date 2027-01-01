'use client';

import { useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import ContentState from '@/components/ContentState';
import Pagination from '@/components/Pagination';
import SceneSection from '@/components/SceneSection';
import SceneTitle from '@/components/SceneTitle';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCourseFilters } from '@/hooks/useCourseFilters';
import { coursesQuery } from '@/services/queries';
import type { CourseItem } from '@/types/content';
import { SectionLead } from '../styles';
import CourseRow from './CourseRow';
import FilterGroup from './FilterGroup';
import { EmptyMessage, Filters, List } from './styles';

const CourseCatalog = ({ courses }: { courses: CourseItem[] }) => {
  const { t } = useLanguage();
  const filters = useCourseFilters(courses);
  const top = useRef<HTMLDivElement>(null);

  const handlePageChange = (page: number) => {
    filters.setPage(page);
    top.current?.scrollIntoView();
  };

  return (
    <>
      <Filters ref={top}>
        <FilterGroup
          label={t('courses.filter.organization')}
          options={filters.options.platforms}
          selected={filters.platforms}
          onToggle={filters.togglePlatform}
        />
        <FilterGroup
          label={t('courses.filter.skills')}
          options={filters.options.skills}
          selected={filters.skills}
          onToggle={filters.toggleSkill}
        />
      </Filters>

      {filters.visible.length === 0 ? (
        <EmptyMessage role="status">{t('courses.empty')}</EmptyMessage>
      ) : (
        <List>
          {filters.visible.map(course => (
            <CourseRow
              key={`${course.platform}-${course.title}`}
              course={course}
            />
          ))}
        </List>
      )}

      <Pagination
        currentPage={filters.page}
        totalPages={filters.totalPages}
        onPageChange={handlePageChange}
      />
    </>
  );
};

const Courses = () => {
  const { t } = useLanguage();
  const query = useQuery(coursesQuery);

  return (
    <SceneSection id="cursos">
      <SceneTitle>{t('courses.title')}</SceneTitle>
      <SectionLead>{t('courses.subtitle')}</SectionLead>
      <ContentState query={query} empty={t('courses.empty')}>
        {courses => <CourseCatalog courses={courses} />}
      </ContentState>
    </SceneSection>
  );
};

export default Courses;
