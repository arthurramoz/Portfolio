'use client';

import Image from 'next/image';
import { CAREER_STATS, PROFESSIONAL_NAME } from '@/config/profile';
import { motion } from 'motion/react';
import { FiMapPin } from 'react-icons/fi';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  Section,
  TitleWrapper,
  SectionTitle,
  SectionSubtitle,
  PhotoBioWrapper,
  PhotoWrap,
  BioColumn,
  BioParagraph,
  LocationCard,
  LocationPin,
  LocationInfo,
  LocationCountry,
  LocationState,
  LocationCity,
  StatsRow,
  StacksBlock,
} from './styles';
import {
  StatCard,
  StatNumber,
  StatLabel,
  StacksLabel,
  StacksRow,
  StackChip,
} from '../Experience/styles';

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
  { value: CAREER_STATS.professionalProjects, labelKey: 'profile.stats.professional' },
  { value: CAREER_STATS.inProduction, labelKey: 'profile.stats.production' },
  { value: CAREER_STATS.mobileAppsPublished, labelKey: 'profile.stats.apps' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

const About = () => {
  const { t } = useLanguage();

  return (
    <Section id="sobre-mim">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        <TitleWrapper>
          <motion.div variants={itemVariants}>
            <SectionSubtitle>{t('about.subtitle' as Parameters<typeof t>[0])}</SectionSubtitle>
          </motion.div>
          <motion.div variants={itemVariants}>
            <SectionTitle>{t('about.title' as Parameters<typeof t>[0])}</SectionTitle>
          </motion.div>
        </TitleWrapper>

        <PhotoBioWrapper>
          <motion.div variants={itemVariants}>
            <PhotoWrap>
              <Image
                src="/me/1.jpg"
                alt={PROFESSIONAL_NAME}
                width={360}
                height={420}
                style={{ objectFit: 'cover', objectPosition: 'center top', width: '100%', height: '100%' }}
                priority
              />
            </PhotoWrap>
          </motion.div>

          <BioColumn>
            <motion.div variants={itemVariants}>
              <BioParagraph>{t('who.bio.p1' as Parameters<typeof t>[0])}</BioParagraph>
            </motion.div>
            <motion.div variants={itemVariants}>
              <BioParagraph>{t('about.p1' as Parameters<typeof t>[0])}</BioParagraph>
            </motion.div>

            <motion.div variants={itemVariants}>
              <LocationCard>
                <LocationPin>
                  <FiMapPin size={28} aria-hidden="true" />
                </LocationPin>
                <LocationInfo>
                  <LocationCountry>Brasil</LocationCountry>
                  <LocationState>São Paulo</LocationState>
                  <LocationCity>Mogi das Cruzes</LocationCity>
                </LocationInfo>
              </LocationCard>
            </motion.div>
          </BioColumn>
        </PhotoBioWrapper>

        <motion.div variants={itemVariants}>
          <StatsRow>
            {STATS.map(({ value, labelKey }) => (
              <StatCard key={labelKey}>
                <StatNumber>{value}</StatNumber>
                <StatLabel>{t(labelKey as Parameters<typeof t>[0])}</StatLabel>
              </StatCard>
            ))}
          </StatsRow>
        </motion.div>

        <motion.div variants={itemVariants}>
          <StacksBlock>
            <StacksLabel>{t('exp.stacks.label' as Parameters<typeof t>[0])}</StacksLabel>
            <StacksRow>
              {STACKS.map(stack => (
                <StackChip key={stack}>{stack}</StackChip>
              ))}
            </StacksRow>
          </StacksBlock>
        </motion.div>
      </motion.div>
    </Section>
  );
};

export default About;

