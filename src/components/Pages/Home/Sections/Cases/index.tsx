'use client';

import { useQuery } from '@tanstack/react-query';
import styled from 'styled-components';
import CaseAccordion from '@/components/CaseAccordion';
import ContentState from '@/components/ContentState';
import { LiquidLink } from '@/components/LiquidButton';
import SceneSection from '@/components/SceneSection';
import SceneTitle from '@/components/SceneTitle';
import { useLanguage } from '@/contexts/LanguageContext';
import { casesQuery } from '@/services/queries';

const HOME_CASES = 5;

const Lead = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px 40px;
  margin: 22px 0 56px;

  p {
    max-width: 42ch;
    font-size: ${({ theme }) => theme.fontSizes.h5};
    font-weight: 500;
    line-height: 1.4;
  }

  ${({ theme }) => theme.media.tablet} {
    margin-bottom: 36px;
  }
`;

const Cases = () => {
  const { t } = useLanguage();
  const query = useQuery(casesQuery);

  return (
    <SceneSection id="cases">
      <SceneTitle>{t('cases.page.title')}</SceneTitle>
      <Lead>
        <p>{t('cases.page.subtitle')}</p>
        <LiquidLink href="/cases">{t('hero.btn.secondary')}</LiquidLink>
      </Lead>

      <ContentState query={query} empty={null}>
        {cases => (
          <div>
            {cases.slice(0, HOME_CASES).map((study, index) => (
              <CaseAccordion
                key={study.id}
                study={study}
                fromRight={index % 2 === 1}
                defaultOpen={index === 0}
              />
            ))}
          </div>
        )}
      </ContentState>
    </SceneSection>
  );
};

export default Cases;
