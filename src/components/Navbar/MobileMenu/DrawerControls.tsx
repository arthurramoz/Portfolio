'use client';

import { FiGlobe, FiMoon, FiSliders, FiSun } from 'react-icons/fi';
import Switch from '@/components/Switch';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAppTheme } from '@/contexts/ThemeContext';
import {
  ControlButton,
  ControlLink,
  MobileControlCenter,
  MobileControlRow,
} from './controls.styles';

interface DrawerControlsProps {
  onOpenLanguages: () => void;
  onNavigate: () => void;
}

const DrawerControls = ({
  onOpenLanguages,
  onNavigate,
}: DrawerControlsProps) => {
  const { themeMode, toggleTheme } = useAppTheme();
  const { t } = useLanguage();
  const isDark = themeMode === 'dark';
  const ThemeIcon = isDark ? FiMoon : FiSun;

  return (
    <MobileControlCenter>
      <MobileControlRow>
        <ControlButton
          type="button"
          role="switch"
          aria-checked={isDark}
          aria-label={t('settings.theme.dark')}
          onClick={toggleTheme}
        >
          <ThemeIcon size={18} aria-hidden="true" />
          <Switch active={isDark} />
        </ControlButton>

        <ControlButton
          type="button"
          aria-haspopup="dialog"
          aria-label={t('settings.language')}
          onClick={onOpenLanguages}
        >
          <FiGlobe size={18} aria-hidden="true" />
        </ControlButton>

        <ControlLink
          href="/configuracoes"
          aria-label={t('nav.settings')}
          onClick={onNavigate}
        >
          <FiSliders size={18} aria-hidden="true" />
        </ControlLink>
      </MobileControlRow>
    </MobileControlCenter>
  );
};

export default DrawerControls;
