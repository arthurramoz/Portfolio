'use client';

import { useQuery } from '@tanstack/react-query';
import styled from 'styled-components';
import { LiquidAnchor } from '@/components/LiquidButton';
import SceneSection from '@/components/SceneSection';
import SceneTitle from '@/components/SceneTitle';
import { GITHUB_USERNAME, PROFILE_LINKS } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import { githubContributionsQuery } from '@/services/queries';
import ContributionGraph from './ContributionGraph';

const Header = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 24px;
  margin-bottom: 40px;
`;

const GitHub = () => {
  const { t } = useLanguage();
  const query = useQuery(githubContributionsQuery(GITHUB_USERNAME));

  return (
    <SceneSection id="github">
      <Header>
        <SceneTitle>GitHub</SceneTitle>
        <LiquidAnchor
          href={PROFILE_LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t('github.viewProfile')} @{GITHUB_USERNAME}
        </LiquidAnchor>
      </Header>
      <ContributionGraph query={query} />
    </SceneSection>
  );
};

export default GitHub;
