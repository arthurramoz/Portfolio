import type { Language } from '@/types/language';

const SUPPORTED: Language[] = ['pt', 'en', 'es', 'fr', 'ru'];

const isSupported = (value: string): value is Language =>
  (SUPPORTED as string[]).includes(value);

export const detectLanguage = (
  saved: string | null,
  preferred: readonly string[],
): Language => {
  if (saved && isSupported(saved)) return saved;

  return (
    preferred.map(tag => tag.toLowerCase().split('-')[0]).find(isSupported) ??
    'en'
  );
};
