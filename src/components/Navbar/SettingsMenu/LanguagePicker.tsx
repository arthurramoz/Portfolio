'use client';

import { useState } from 'react';
import { FiChevronDown, FiGlobe } from 'react-icons/fi';
import Flag from '@/components/Flag';
import { LANGUAGES } from '@/config/languages';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  DropdownLabel,
  LanguageList,
  LanguageOption,
  SettingsItem,
  SettingsItemIcon,
} from './styles';

interface LanguagePickerProps {
  onSelect: () => void;
}

const LanguagePicker = ({ onSelect }: LanguagePickerProps) => {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <>
      <SettingsItem
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(previous => !previous)}
      >
        <SettingsItemIcon>
          <FiGlobe size={16} aria-hidden="true" />
        </SettingsItemIcon>
        <DropdownLabel>{t('settings.language')}</DropdownLabel>
        <FiChevronDown
          size={14}
          aria-hidden="true"
          style={{ transform: open ? 'rotate(180deg)' : undefined }}
        />
      </SettingsItem>

      {open && (
        <LanguageList>
          {LANGUAGES.map(({ code, label, flag }) => (
            <LanguageOption
              key={code}
              type="button"
              lang={code}
              $active={language === code}
              aria-pressed={language === code}
              onClick={() => {
                setLanguage(code);
                onSelect();
              }}
            >
              <Flag src={flag} />
              <span>{label}</span>
            </LanguageOption>
          ))}
        </LanguageList>
      )}
    </>
  );
};

export default LanguagePicker;
