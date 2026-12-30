'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  ReactNode,
} from 'react';

import ptDict from '@/locales/pt.json';
import enDict from '@/locales/en.json';
import frDict from '@/locales/fr.json';
import ruDict from '@/locales/ru.json';
import esDict from '@/locales/es.json';
import type { Language } from '@/types/language';
import { detectLanguage } from '@/utils/language';

export type { Language };

const STORAGE_KEY = '@Portfolio:lang';

type Dictionary = Record<string, string>;
export type DictionaryKeys = keyof typeof ptDict;
/** Chaves conhecidas têm autocompletar; as que vêm dos dados são `string`. */
export type TranslationKey = DictionaryKeys | (string & Record<never, never>);

const dictionaries: Record<Language, Dictionary> = {
  pt: ptDict,
  en: enDict,
  fr: frDict,
  ru: ruDict,
  es: esDict,
};

const getTranslation = (dict: Dictionary, key: string) => {
  return dict[key] || key;
};

interface LanguageContextData {
  language: Language;
  isChangingLanguage: boolean;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextData>({
  language: 'pt',
  isChangingLanguage: false,
  setLanguage: () => undefined,
  t: (key: TranslationKey) => getTranslation(dictionaries.pt, key),
});

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>('pt');
  const [isChangingLanguage, setIsChangingLanguage] = useState(false);

  useEffect(() => {
    setLanguageState(
      detectLanguage(
        localStorage.getItem(STORAGE_KEY),
        navigator.languages ?? [navigator.language],
      ),
    );
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const applyLanguage = useCallback(
    (newLang: Language) => {
      if (newLang === language) return;
      setIsChangingLanguage(true);
      setTimeout(() => {
        setLanguageState(newLang);
        localStorage.setItem(STORAGE_KEY, newLang);
        setIsChangingLanguage(false);
      }, 400);
    },
    [language],
  );

  const t = useCallback(
    (key: TranslationKey) => getTranslation(dictionaries[language], key),
    [language],
  );

  const value = useMemo(
    () => ({ language, isChangingLanguage, setLanguage: applyLanguage, t }),
    [language, isChangingLanguage, applyLanguage, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
