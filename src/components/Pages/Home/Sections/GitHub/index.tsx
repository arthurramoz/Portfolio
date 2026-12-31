'use client';

import Image from 'next/image';
import { useQuery } from '@tanstack/react-query';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink } from 'react-icons/fi';
import HomeSection from '@/components/HomeSection';
import { RevealItem } from '@/components/Reveal';
import {
  GITHUB_USERNAME,
  PROFESSIONAL_NAME,
  PROFILE_LINKS,
} from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import { githubContributionsQuery } from '@/services/queries';
import ContributionGraph from './ContributionGraph';
import {
  Avatar,
  CardHeader,
  GitHubCard,
  Identity,
  ProfileLink,
  ProfileName,
  Username,
} from './styles';

const GitHub = () => {
  const { t } = useLanguage();
  const query = useQuery(githubContributionsQuery(GITHUB_USERNAME));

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

          <ContributionGraph query={query} />
        </GitHubCard>
      </RevealItem>
    </HomeSection>
  );
};

export default GitHub;
