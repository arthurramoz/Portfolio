'use client';

import Image from 'next/image';
import SceneTitle from '@/components/SceneTitle';
import { getExperienceLabel, PROFESSIONAL_NAME } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import { useStillScene } from '@/hooks/useStillScene';
import { SPRING_POP } from '@/styles/motion';
import {
  Bio,
  Facts,
  Photo,
  Portrait,
  Section,
  Stack,
  StackList,
  Stacks,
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

const stackList = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.035 } },
};

const stackItem = {
  hidden: { opacity: 0, y: 40, scale: 0.6 },
  visible: { opacity: 1, y: 0, scale: 1, transition: SPRING_POP },
};

const About = () => {
  const { t } = useLanguage();
  const still = useStillScene();

  return (
    <Section id="sobre-mim" $overlap={!still}>
      <Portrait>
        <Bio>
          <SceneTitle>{t('about.title')}</SceneTitle>
          <p>{t('who.bio.p1')}</p>
          <p>{t('about.p1')}</p>
        </Bio>
        <Photo
          initial={{ opacity: 0, y: 160, rotate: -6, scale: 0.8 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={SPRING_POP}
        >
          <Image
            src="/me/1.jpg"
            alt={PROFESSIONAL_NAME}
            fill
            sizes="(max-width: 900px) 90vw, 45vw"
          />
        </Photo>
      </Portrait>

      <Facts>
        <li>
          {getExperienceLabel()} {t('projects.impact.years')}
        </li>
        <li>Mogi das Cruzes, {t('hero.fact.location')}</li>
        <li>{t('hero.fact.english')}</li>
      </Facts>

      <Stacks>
        <h3>{t('exp.stacks.label')}</h3>
        <StackList
          variants={stackList}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {STACKS.map(stack => (
            <Stack key={stack} variants={stackItem}>
              {stack}
            </Stack>
          ))}
        </StackList>
      </Stacks>
    </Section>
  );
};

export default About;
