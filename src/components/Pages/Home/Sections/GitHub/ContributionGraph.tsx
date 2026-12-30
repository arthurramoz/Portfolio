'use client';

import { useMemo } from 'react';
import type { UseQueryResult } from '@tanstack/react-query';
import { useLanguage } from '@/contexts/LanguageContext';
import type { GitHubContributions } from '@/types/github';
import { groupByWeek } from '@/utils/contributions';
import { formatNumber } from '@/utils/format';
import {
  Cell,
  Column,
  GraphHeader,
  GraphLabel,
  GraphMessage,
  GraphNote,
  GraphScroll,
  GraphSection,
  Grid,
  Legend,
  LoadingBar,
} from './graph.styles';

const LEVELS = [0, 1, 2, 3, 4];

interface ContributionGraphProps {
  query: UseQueryResult<GitHubContributions>;
}

const ContributionGraph = ({ query }: ContributionGraphProps) => {
  const { t, language } = useLanguage();
  const { data, isPending } = query;
  const weeks = useMemo(() => groupByWeek(data?.days ?? []), [data]);

  if (isPending) {
    return (
      <GraphSection>
        <LoadingBar role="status" aria-label={t('github.loading')} />
      </GraphSection>
    );
  }

  if (!data) {
    return <GraphMessage role="status">{t('github.error')}</GraphMessage>;
  }

  const summary = `${formatNumber(language, data.total)} ${t(
    'github.inLastYear',
  )}`;

  return (
    <GraphSection>
      <GraphHeader>
        <GraphLabel>{t('github.contributions')}</GraphLabel>
        <GraphNote>{summary}</GraphNote>
      </GraphHeader>

      <GraphScroll role="img" aria-label={summary}>
        <Grid>
          {weeks.map(week => (
            <Column key={week[0].date}>
              {week.map(day => (
                <Cell key={day.date} $level={day.level} />
              ))}
            </Column>
          ))}
        </Grid>
      </GraphScroll>

      <Legend aria-hidden="true">
        <GraphNote>{t('github.less')}</GraphNote>
        {LEVELS.map(level => (
          <Cell key={level} $level={level} />
        ))}
        <GraphNote>{t('github.more')}</GraphNote>
      </Legend>
    </GraphSection>
  );
};

export default ContributionGraph;
