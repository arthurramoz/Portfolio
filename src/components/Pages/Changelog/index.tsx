'use client';

import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import ContentState from '@/components/ContentState';
import PageHeader from '@/components/PageHeader';
import { PageWrapper } from '@/components/Pages/global';
import { useLanguage } from '@/contexts/LanguageContext';
import { versionsQuery } from '@/services/queries';
import { formatDate, formatElapsed } from '@/utils/format';
import { DevTime, Entry, EntryTitle, HighlightList } from './styles';

const PROJECT_START = new Date(2026, 0, 14);

const ChangelogPage = () => {
  const { language, t } = useLanguage();
  const query = useQuery(versionsQuery);
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);

  return (
    <PageWrapper>
      <PageHeader
        title={t('changelog.title')}
        description={t('changelog.description')}
      >
        <DevTime>
          {now &&
            t('changelog.devtime').replace(
              '{time}',
              formatElapsed(language, PROJECT_START, now),
            )}
        </DevTime>
      </PageHeader>

      <ContentState query={query} empty={null}>
        {versions => (
          <div>
            {versions.map(({ version, date, label, highlights }, index) => (
              <Entry key={version}>
                <EntryTitle $current={index === 0}>
                  <h2>{version}</h2>
                  <strong>
                    {index === 0 ? t('changelog.current') : label}
                  </strong>
                  <time dateTime={date}>{formatDate(language, date)}</time>
                </EntryTitle>
                <HighlightList>
                  {(highlights[language] ?? highlights.pt).map(text => (
                    <li key={text}>{text}</li>
                  ))}
                </HighlightList>
              </Entry>
            ))}
          </div>
        )}
      </ContentState>
    </PageWrapper>
  );
};

export default ChangelogPage;
