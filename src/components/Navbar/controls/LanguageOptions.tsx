'use client';

import Flag from '@/components/Flag';
import { LANGUAGES } from '@/config/languages';
import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageButton, LanguageList } from './styles';

const LanguageOptions = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <LanguageList role="group" aria-label={t('settings.language')}>
      {LANGUAGES.map(({ code, label, flag }) => (
        <LanguageButton
          key={code}
          type="button"
          lang={code}
          $active={language === code}
          aria-pressed={language === code}
          onClick={() => setLanguage(code)}
        >
          <Flag src={flag} />
          {label}
        </LanguageButton>
      ))}
    </LanguageList>
  );
};

export default LanguageOptions;
