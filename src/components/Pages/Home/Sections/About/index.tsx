'use client';

import Image from 'next/image';
import { FiMapPin } from 'react-icons/fi';
import HomeSection from '@/components/HomeSection';
import { RevealItem } from '@/components/Reveal';
import StatCard from '@/components/StatCard';
import { CAREER_STATS, PROFESSIONAL_NAME } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  BioColumn,
  BioParagraph,
  Location,
  LocationCity,
  LocationPin,
  LocationState,
  PhotoBioWrapper,
  PhotoWrap,
  StackChip,
  StacksBlock,
  StacksLabel,
  StacksRow,
  StatsRow,
} from './styles';

const STACKS = [
  'React.js',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'Prisma',
  'PostgreSQL',
  'Styled-Components',
  'Firebase',
  'REST APIs',
  'Figma',
  'Git',
  'Docker',
  'AWS',
];

const STATS = [
  {
    value: CAREER_STATS.professionalProjects,
    labelKey: 'profile.stats.professional',
  },
  { value: CAREER_STATS.inProduction, labelKey: 'profile.stats.production' },
  { value: CAREER_STATS.mobileAppsPublished, labelKey: 'profile.stats.apps' },
];

const About = () => {
  const { t } = useLanguage();

  return (
    <HomeSection
      id="sobre-mim"
      subtitle={t('about.subtitle')}
      title={t('about.title')}
    >
      <RevealItem>
        <PhotoBioWrapper>
          <PhotoWrap>
            <Image
              src="/me/1.jpg"
              alt={PROFESSIONAL_NAME}
              width={360}
              height={420}
            />
          </PhotoWrap>

          <BioColumn>
            <BioParagraph>{t('who.bio.p1')}</BioParagraph>
            <BioParagraph>{t('about.p1')}</BioParagraph>

            <Location>
              <LocationPin>
                <FiMapPin size={24} aria-hidden="true" />
              </LocationPin>
              <div>
                <LocationCity>Mogi das Cruzes</LocationCity>
                <LocationState>São Paulo, Brasil</LocationState>
              </div>
            </Location>
          </BioColumn>
        </PhotoBioWrapper>
      </RevealItem>

      <RevealItem>
        <StatsRow>
          {STATS.map(({ value, labelKey }) => (
            <StatCard key={labelKey} value={value} label={t(labelKey)} />
          ))}
        </StatsRow>
      </RevealItem>

      <RevealItem>
        <StacksBlock>
          <StacksLabel>{t('exp.stacks.label')}</StacksLabel>
          <StacksRow>
            {STACKS.map(stack => (
              <StackChip key={stack}>{stack}</StackChip>
            ))}
          </StacksRow>
        </StacksBlock>
      </RevealItem>
    </HomeSection>
  );
};

export default About;
