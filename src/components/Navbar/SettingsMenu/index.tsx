'use client';

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { FiMoon, FiSettings, FiSliders, FiSun } from 'react-icons/fi';
import VersionBadge from '@/components/VersionBadge';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAppTheme } from '@/contexts/ThemeContext';
import { useCurrentVersion } from '@/hooks/useCurrentVersion';
import { useDismiss } from '@/hooks/useDismiss';
import { EASE_SMOOTH } from '@/styles/motion';
import LanguagePicker from './LanguagePicker';
import {
  DropdownDivider,
  DropdownLabel,
  DropdownValue,
  DropdownVersion,
  SettingsButton,
  SettingsDropdown,
  SettingsDropdownArrow,
  SettingsItem,
  SettingsItemIcon,
  SettingsLink,
  SettingsWrapper,
} from './styles';

const SettingsMenu = () => {
  const { themeMode, toggleTheme } = useAppTheme();
  const { t } = useLanguage();
  const version = useCurrentVersion();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const ref = useDismiss<HTMLDivElement>(open, close);
  const isDark = themeMode === 'dark';
  const ThemeIcon = isDark ? FiMoon : FiSun;

  return (
    <SettingsWrapper ref={ref}>
      <SettingsButton
        type="button"
        aria-label={t('nav.settings')}
        aria-expanded={open}
        onClick={() => setOpen(previous => !previous)}
      >
        <FiSettings size={18} aria-hidden="true" />
      </SettingsButton>

      <AnimatePresence>
        {open && (
          <SettingsDropdown
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: EASE_SMOOTH }}
          >
            <SettingsDropdownArrow />

            <SettingsItem type="button" onClick={toggleTheme}>
              <SettingsItemIcon>
                <ThemeIcon size={16} aria-hidden="true" />
              </SettingsItemIcon>
              <DropdownLabel>{t('settings.theme')}</DropdownLabel>
              <DropdownValue>
                {t(
                  isDark
                    ? 'settings.theme.dark.short'
                    : 'settings.theme.light.short',
                )}
              </DropdownValue>
            </SettingsItem>

            <LanguagePicker onSelect={close} />

            <DropdownDivider />

            <SettingsLink href="/configuracoes" onClick={close}>
              <SettingsItemIcon>
                <FiSliders size={16} aria-hidden="true" />
              </SettingsItemIcon>
              <DropdownLabel>{t('nav.settings')}</DropdownLabel>
            </SettingsLink>

            {version && (
              <>
                <DropdownDivider />
                <DropdownVersion>
                  <span>{version.version}</span>
                  <VersionBadge>{version.label}</VersionBadge>
                </DropdownVersion>
              </>
            )}
          </SettingsDropdown>
        )}
      </AnimatePresence>
    </SettingsWrapper>
  );
};

export default SettingsMenu;
