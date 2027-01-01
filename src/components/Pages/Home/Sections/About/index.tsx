'use client';

import PhotoCircle from '@/components/Portrait';
import SceneTitle from '@/components/SceneTitle';
import { getExperienceLabel } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import { useStillScene } from '@/hooks/useStillScene';
import { SPRING_POP } from '@/styles/motion';
import {
  Bio,
  Facts,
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
        <PhotoCircle />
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
