'use client';

import { useQuery } from '@tanstack/react-query';
import ContentState from '@/components/ContentState';
import PageHeader from '@/components/PageHeader';
import { PageWrapper } from '@/components/Pages/global';
import { useLanguage } from '@/contexts/LanguageContext';
import { casesQuery } from '@/services/queries';
import CaseCard from './CaseCard';
import { CasesGrid } from './styles';

const CasesPage = () => {
  const { t } = useLanguage();
  const query = useQuery(casesQuery);

  return (
    <PageWrapper>
      <PageHeader
        tag={t('cases.page.tag')}
        title={t('cases.page.title')}
        description={t('cases.page.subtitle')}
      />

      <ContentState query={query} empty={null}>
        {cases => (
          <CasesGrid>
            {cases.map(study => (
              <CaseCard key={study.id} study={study} />
            ))}
          </CasesGrid>
        )}
      </ContentState>
    </PageWrapper>
  );
};

export default CasesPage;
