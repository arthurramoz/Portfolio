'use client';

import Image from 'next/image';
import { useQuery } from '@tanstack/react-query';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';
import HomeSection from '@/components/HomeSection';
import { RevealItem } from '@/components/Reveal';
import StatCard from '@/components/StatCard';
import {
  GITHUB_ACTIVE_YEARS,
  GITHUB_USERNAME,
  PROFESSIONAL_NAME,
  PROFILE_LINKS,
  TOTAL_COMMITS,
} from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import { githubContributionsQuery } from '@/services/queries';
import { formatNumber } from '@/utils/format';
import ContributionGraph from './ContributionGraph';
import {
  Avatar,
  CardHeader,
  GitHubCard,
  Identity,
  ProfileLink,
  ProfileName,
  StatsRow,
  Username,
} from './styles';

const GitHub = () => {
  const { t, language } = useLanguage();
  const query = useQuery(githubContributionsQuery(GITHUB_USERNAME));

  const lastYear = query.data ? formatNumber(language, query.data.total) : '…';

  return (
    <HomeSection id="github" subtitle="Open Source" title="GitHub">
      <RevealItem>
        <GitHubCard>
          <CardHeader>
            <Identity>
              <Avatar>
                <Image src="/me/primary.jpg" alt="" width={44} height={44} />
              </Avatar>
              <div>
                <ProfileName>{PROFESSIONAL_NAME}</ProfileName>
                <Username>
                  <FaGithub size={14} aria-hidden="true" /> @{GITHUB_USERNAME}
                </Username>
              </div>
            </Identity>
            <ProfileLink
              href={PROFILE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('github.viewProfile')}
              <FiExternalLink size={14} aria-hidden="true" />
            </ProfileLink>
          </CardHeader>

          <StatsRow>
            <StatCard value={TOTAL_COMMITS} label={t('github.totalCommits')} />
            {!query.isError && (
              <StatCard value={lastYear} label={t('github.lastYear')} />
            )}
            <StatCard
              value={GITHUB_ACTIVE_YEARS}
              label={t('github.activeYears')}
            />
          </StatsRow>

          <ContributionGraph query={query} />
        </GitHubCard>
      </RevealItem>
    </HomeSection>
  );
};

export default GitHub;
