'use client';

import { useQuery } from '@tanstack/react-query';
import ContentState from '@/components/ContentState';
import PageHeader from '@/components/PageHeader';
import { PageWrapper } from '@/components/Pages/global';
import { useLanguage } from '@/contexts/LanguageContext';
import { versionsQuery } from '@/services/queries';
import { formatDate } from '@/utils/format';
import { Entry, EntryTitle, HighlightList } from './styles';

const ChangelogPage = () => {
  const { language, t } = useLanguage();
  const query = useQuery(versionsQuery);

  return (
    <PageWrapper>
      <PageHeader
        title={t('changelog.title')}
        description={t('changelog.description')}
      />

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
