import type { Language } from '@/types/language';

const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

export const formatMonthYear = (
  language: Language,
  year: number,
  month?: number,
) => {
  if (!month) return String(year);

  return capitalize(
    new Intl.DateTimeFormat(language, {
      month: 'long',
      year: 'numeric',
    }).format(new Date(year, month - 1, 1)),
  );
};

export const formatDate = (language: Language, isoDate: string) => {
  const [year, month, day] = isoDate.split('-').map(Number);

  return new Intl.DateTimeFormat(language, { dateStyle: 'medium' }).format(
    new Date(year, month - 1, day),
  );
};

export const formatNumber = (language: Language, value: number) =>
  new Intl.NumberFormat(language).format(value);
