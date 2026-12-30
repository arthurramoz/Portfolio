import type { Language } from '@/types/language';

export interface LanguageOption {
  code: Language;
  label: string;
  native: string;
  flag: string;
}

export const LANGUAGES: LanguageOption[] = [
  {
    code: 'pt',
    label: 'Português',
    native: 'PT-BR',
    flag: 'https://flagcdn.com/w40/br.png',
  },
  {
    code: 'en',
    label: 'English',
    native: 'EN-US',
    flag: 'https://flagcdn.com/w40/us.png',
  },
  {
    code: 'es',
    label: 'Español',
    native: 'ES',
    flag: 'https://flagcdn.com/w40/es.png',
  },
  {
    code: 'fr',
    label: 'Français',
    native: 'FR',
    flag: 'https://flagcdn.com/w40/fr.png',
  },
  {
    code: 'ru',
    label: 'Русский',
    native: 'RU',
    flag: 'https://flagcdn.com/w40/ru.png',
  },
];

export const findLanguage = (code: Language) =>
  LANGUAGES.find(language => language.code === code) ?? LANGUAGES[0];
