'use client';

import { useQuery } from '@tanstack/react-query';
import { FiMessageSquare } from 'react-icons/fi';
import ContentState from '@/components/ContentState';
import PageHeader from '@/components/PageHeader';
import { PageWrapper } from '@/components/Pages/global';
import { useLanguage } from '@/contexts/LanguageContext';
import { testimonialsQuery } from '@/services/queries';
import {
  AuthorInfo,
  AuthorName,
  AuthorRole,
  EmptyIcon,
  EmptyState,
  EmptyText,
  QuoteText,
  TestimonialCard,
  TestimonialsGrid,
} from './styles';

const TestimonialsPage = () => {
  const { t } = useLanguage();
  const query = useQuery(testimonialsQuery);

  return (
    <PageWrapper>
      <PageHeader
        tag={t('testimonials.page.tag')}
        title={t('testimonials.page.title')}
        description={t('testimonials.page.subtitle')}
      />

      <ContentState
        query={query}
        empty={
          <EmptyState>
            <EmptyIcon>
              <FiMessageSquare size={28} aria-hidden="true" />
            </EmptyIcon>
            <EmptyText>{t('testimonials.empty')}</EmptyText>
          </EmptyState>
        }
      >
        {testimonials => (
          <TestimonialsGrid>
            {testimonials.map(({ id, name, role, company, quoteKey }) => (
              <TestimonialCard key={id}>
                <QuoteText>{t(quoteKey)}</QuoteText>
                <AuthorInfo>
                  <AuthorName>{name}</AuthorName>
                  <AuthorRole>
                    {role}, {company}
                  </AuthorRole>
                </AuthorInfo>
              </TestimonialCard>
            ))}
          </TestimonialsGrid>
        )}
      </ContentState>
    </PageWrapper>
  );
};

export default TestimonialsPage;
