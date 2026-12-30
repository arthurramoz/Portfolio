'use client';

import { useState } from 'react';
import { FiCheck, FiChevronDown, FiGlobe } from 'react-icons/fi';
import Flag from '@/components/Flag';
import { findLanguage, LANGUAGES } from '@/config/languages';
import { useLanguage } from '@/contexts/LanguageContext';
import type { Language } from '@/types/language';
import { SettingInfo } from './SettingCard';
import {
  Collapsible,
  CollapsibleHeader,
  LanguageGrid,
  LanguageName,
  LanguageOption,
} from './styles';

const LanguageCard = () => {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);

  const choose = (code: Language) => {
    setLanguage(code);
    setOpen(false);
  };

  return (
    <Collapsible>
      <CollapsibleHeader
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(previous => !previous)}
      >
        <SettingInfo
          icon={FiGlobe}
          title={t('settings.language')}
          description={findLanguage(language).label}
        />
        <FiChevronDown
          size={18}
          aria-hidden="true"
          style={{ transform: open ? 'rotate(180deg)' : undefined }}
        />
      </CollapsibleHeader>

      {open && (
        <LanguageGrid>
          {LANGUAGES.map(({ code, label, native, flag }) => {
            const active = code === language;
            return (
              <LanguageOption
                key={code}
                type="button"
                lang={code}
                $active={active}
                aria-pressed={active}
                onClick={() => choose(code)}
              >
                <Flag src={flag} width={28} />
                <LanguageName>
                  {label} <span>{native}</span>
                </LanguageName>
                {active && <FiCheck size={18} aria-hidden="true" />}
              </LanguageOption>
            );
          })}
        </LanguageGrid>
      )}
    </Collapsible>
  );
};

export default LanguageCard;
