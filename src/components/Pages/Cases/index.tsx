'use client';

import { useQuery } from '@tanstack/react-query';
import CaseAccordion from '@/components/CaseAccordion';
import ContentState from '@/components/ContentState';
import PageHeader from '@/components/PageHeader';
import { PageWrapper } from '@/components/Pages/global';
import { useLanguage } from '@/contexts/LanguageContext';
import { casesQuery } from '@/services/queries';

const CasesPage = () => {
  const { t } = useLanguage();
  const query = useQuery(casesQuery);

  return (
    <PageWrapper>
      <PageHeader
        title={t('cases.page.title')}
        description={t('cases.page.subtitle')}
      />

      <ContentState query={query} empty={null}>
        {cases => (
          <div>
            {cases.map((study, index) => (
              <CaseAccordion
                key={study.id}
                study={study}
                fromRight={index % 2 === 1}
                defaultOpen={index === 0}
                detailed
              />
            ))}
          </div>
        )}
      </ContentState>
    </PageWrapper>
  );
};

export default CasesPage;
