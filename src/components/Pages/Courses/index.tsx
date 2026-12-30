'use client';

import { useQuery } from '@tanstack/react-query';
import ContentState from '@/components/ContentState';
import PageHeader from '@/components/PageHeader';
import { PageWrapper } from '@/components/Pages/global';
import Pagination from '@/components/Pagination';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCourseFilters } from '@/hooks/useCourseFilters';
import { coursesQuery } from '@/services/queries';
import type { CourseItem } from '@/types/content';
import CourseCard from './CourseCard';
import FilterGroup from './FilterGroup';
import { CoursesList, EmptyMessage, FiltersSection } from './styles';

const CourseCatalog = ({ courses }: { courses: CourseItem[] }) => {
  const { t } = useLanguage();
  const filters = useCourseFilters(courses);

  const handlePageChange = (page: number) => {
    filters.setPage(page);
    window.scrollTo({ top: 0 });
  };

  return (
    <>
      <FiltersSection>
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
      </FiltersSection>

      {filters.visible.length === 0 ? (
        <EmptyMessage role="status">{t('courses.empty')}</EmptyMessage>
      ) : (
        <CoursesList>
          {filters.visible.map(course => (
            <CourseCard
              key={`${course.platform}-${course.title}`}
              course={course}
            />
          ))}
        </CoursesList>
      )}

      <Pagination
        currentPage={filters.page}
        totalPages={filters.totalPages}
        onPageChange={handlePageChange}
      />
    </>
  );
};

const CoursesPage = () => {
  const { t } = useLanguage();
  const query = useQuery(coursesQuery);

  return (
    <PageWrapper>
      <PageHeader
        title={t('courses.title')}
        description={t('courses.subtitle')}
      />
      <ContentState query={query} empty={t('courses.empty')}>
        {courses => <CourseCatalog courses={courses} />}
      </ContentState>
    </PageWrapper>
  );
};

export default CoursesPage;
