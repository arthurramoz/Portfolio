import type { ContributionDay } from '@/types/github';

const DAYS_SHOWN = 364;

/** Agrupa os dias em semanas (colunas do gráfico), começando no domingo. */
export const groupByWeek = (days: ContributionDay[]): ContributionDay[][] => {
  const weeks: ContributionDay[][] = [];

  days.slice(-DAYS_SHOWN).forEach((day, index) => {
    const isSunday = new Date(`${day.date}T00:00:00Z`).getUTCDay() === 0;
    if (index === 0 || isSunday) weeks.push([]);
    weeks[weeks.length - 1].push(day);
  });

  return weeks;
};
