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

export const formatElapsed = (language: Language, start: Date, end: Date) => {
  let months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    end.getMonth() -
    start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
  }

  const unit = (value: number, name: 'month' | 'day') =>
    new Intl.NumberFormat(language, {
      style: 'unit',
      unit: name,
      unitDisplay: 'long',
    }).format(value);

  const parts = [
    ...(months > 0 ? [unit(months, 'month')] : []),
    ...(days > 0 ? [unit(days, 'day')] : []),
  ];

  return new Intl.ListFormat(language, { type: 'conjunction' }).format(parts);
};
