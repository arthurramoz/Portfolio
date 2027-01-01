'use client';

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { FiSettings } from 'react-icons/fi';
import { useCursor } from '@/contexts/CursorContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAppTheme } from '@/contexts/ThemeContext';
import { useDismiss } from '@/hooks/useDismiss';
import { useLiteMode } from '@/hooks/useLiteMode';
import LanguageOptions from '../controls/LanguageOptions';
import ToggleRow from '../controls/ToggleRow';
import { Dropdown, SettingsButton, SettingsWrapper } from './styles';

const SettingsMenu = () => {
  const { themeMode, toggleTheme } = useAppTheme();
  const { cursorMode, toggleCursor } = useCursor();
  const { t } = useLanguage();
  const lite = useLiteMode();
  const [open, setOpen] = useState(false);
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));

  return (
    <SettingsWrapper ref={ref}>
      <SettingsButton
        type="button"
        $open={open}
        aria-label={t('nav.settings')}
        aria-expanded={open}
        onClick={() => setOpen(previous => !previous)}
      >
        <FiSettings size={18} aria-hidden="true" />
      </SettingsButton>

      <AnimatePresence>
        {open && (
          <Dropdown
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.4, transition: { duration: 0.14 } }}
            transition={{ type: 'spring', bounce: 0.35, duration: 0.45 }}
          >
            <ToggleRow
              label={t('settings.theme.dark')}
              active={themeMode === 'dark'}
              onToggle={toggleTheme}
            />
            {!lite && (
              <ToggleRow
                label={t('settings.cursor.toggle')}
                active={cursorMode === 'modern'}
                onToggle={toggleCursor}
              />
            )}
            <LanguageOptions />
          </Dropdown>
        )}
      </AnimatePresence>
    </SettingsWrapper>
  );
};

export default SettingsMenu;
