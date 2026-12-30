'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import ContentState from '@/components/ContentState';
import PageHeader from '@/components/PageHeader';
import { PageWrapper } from '@/components/Pages/global';
import { TIMELINE_CATEGORIES } from '@/config/timeline';
import { useLanguage } from '@/contexts/LanguageContext';
import { timelineQuery } from '@/services/queries';
import type { TimelineCategory } from '@/types/content';
import { FilterBar, FilterChip, FilterDot } from './filters.styles';
import TimelineTrack from './TimelineTrack';

type Filter = 'all' | TimelineCategory;

const TimelinePage = () => {
  const { t } = useLanguage();
  const query = useQuery(timelineQuery);
  const [filter, setFilter] = useState<Filter>('all');

  const renderFilter = (value: Filter, label: string) => (
    <FilterChip
      key={value}
      type="button"
      $active={filter === value}
      aria-pressed={filter === value}
      onClick={() => setFilter(value)}
    >
      {value !== 'all' && <FilterDot />}
      {label}
    </FilterChip>
  );

  return (
    <PageWrapper>
      <PageHeader
        tag={t('timeline.page.tag')}
        title={t('timeline.page.title')}
        description={t('timeline.page.subtitle')}
      />

      <FilterBar>
        {renderFilter('all', t('courses.filter.all'))}
        {TIMELINE_CATEGORIES.map(category =>
          renderFilter(category, t(`timeline.cat.${category}`)),
        )}
      </FilterBar>

      <ContentState query={query} empty={null}>
        {entries => (
          <TimelineTrack
            entries={entries.filter(
              entry => filter === 'all' || entry.category === filter,
            )}
          />
        )}
      </ContentState>
    </PageWrapper>
  );
};

export default TimelinePage;
