'use client';

import { useQuery } from '@tanstack/react-query';
import ContentState from '@/components/ContentState';
import SceneSection from '@/components/SceneSection';
import SceneTitle from '@/components/SceneTitle';
import { useLanguage } from '@/contexts/LanguageContext';
import { skillsQuery } from '@/services/queries';
import { SectionLead } from '../styles';
import Favorites from './Favorites';
import SkillPit from './SkillPit';
import { GROUP_TONES, Group, Groups, Legend } from './styles';

const Skills = () => {
  const { t } = useLanguage();
  const query = useQuery(skillsQuery);

  return (
    <SceneSection id="habilidades">
      <SceneTitle>{t('nav.skills')}</SceneTitle>
      <SectionLead>
        {t('skills.page.subtitle')} {t('skills.page.hint')}
      </SectionLead>

      <ContentState query={query} empty={null}>
        {rows => (
          <>
            <SkillPit rows={rows} />
            <Groups>
              {rows.map(({ labelKey, skills }, index) => (
                <Group key={labelKey}>
                  <h3>
                    <Legend $tone={GROUP_TONES[index]} aria-hidden="true" />
                    {t(labelKey)}
                  </h3>
                  <ul>
                    {skills.map(({ name }) => (
                      <li key={name}>{name}</li>
                    ))}
                  </ul>
                </Group>
              ))}
            </Groups>
          </>
        )}
      </ContentState>

      <Favorites />
    </SceneSection>
  );
};

export default Skills;
