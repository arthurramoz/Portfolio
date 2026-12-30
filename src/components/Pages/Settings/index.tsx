'use client';

import {
  FiCode,
  FiGitBranch,
  FiMoon,
  FiMousePointer,
  FiSun,
} from 'react-icons/fi';
import PageHeader from '@/components/PageHeader';
import { PageWrapper } from '@/components/Pages/global';
import { useCursor } from '@/contexts/CursorContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAppTheme } from '@/contexts/ThemeContext';
import { useLiteMode } from '@/hooks/useLiteMode';
import LanguageCard from './LanguageCard';
import { LinkCard, ToggleCard } from './SettingCard';
import { SettingsList } from './styles';

const SettingsPage = () => {
  const { themeMode, toggleTheme } = useAppTheme();
  const { cursorMode, toggleCursor } = useCursor();
  const { t } = useLanguage();
  // O cursor customizado só existe com mouse: a opção some no toque
  const lite = useLiteMode();
  const dark = themeMode === 'dark';
  const modernCursor = cursorMode === 'modern';

  return (
    <PageWrapper>
      <PageHeader
        tag={t('settings.page.tag')}
        title={t('settings.page.title')}
        description={t('settings.page.subtitle')}
      />

      <SettingsList>
        <ToggleCard
          icon={dark ? FiMoon : FiSun}
          title={t('settings.theme')}
          description={`${t(
            dark ? 'settings.theme.dark' : 'settings.theme.light',
          )}: ${t('settings.theme.desc')}`}
          active={dark}
          onToggle={toggleTheme}
        />

        {!lite && (
          <ToggleCard
            icon={FiMousePointer}
            title={t('settings.cursor')}
            description={t(
              modernCursor
                ? 'settings.cursor.modern'
                : 'settings.cursor.default',
            )}
            active={modernCursor}
            onToggle={toggleCursor}
          />
        )}

        <LanguageCard />

        <LinkCard
          icon={FiGitBranch}
          title={t('settings.versions.title')}
          description={t('changelog.description')}
          href="/changelog"
        />

        <LinkCard
          icon={FiCode}
          title={t('settings.wip.title')}
          description={t('settings.wip.desc')}
          href="/under-development"
        />
      </SettingsList>
    </PageWrapper>
  );
};

export default SettingsPage;
