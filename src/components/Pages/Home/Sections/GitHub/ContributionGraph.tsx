'use client';

import { useMemo } from 'react';
import type { UseQueryResult } from '@tanstack/react-query';
import { useLanguage } from '@/contexts/LanguageContext';
import { SPRING_POP } from '@/styles/motion';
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
  GraphTotal,
  Grid,
  Legend,
  LoadingBar,
} from './graph.styles';

const LEVELS = [0, 1, 2, 3, 4];

const graphWave = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.014 } },
};

const weekPop = {
  hidden: { opacity: 0, y: 60, scaleY: 0.2 },
  visible: { opacity: 1, y: 0, scaleY: 1, transition: SPRING_POP },
};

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
        <GraphTotal>{summary}</GraphTotal>
      </GraphHeader>

      <GraphScroll role="img" aria-label={summary}>
        <Grid
          variants={graphWave}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {weeks.map(week => (
            <Column key={week[0].date} variants={weekPop}>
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
