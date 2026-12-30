'use client';

import { useQuery } from '@tanstack/react-query';
import ContentState from '@/components/ContentState';
import PageHeader from '@/components/PageHeader';
import { PageWrapper } from '@/components/Pages/global';
import { SKILL_ICONS } from '@/config/icons';
import { useLanguage } from '@/contexts/LanguageContext';
import { skillsQuery } from '@/services/queries';
import type { Skill } from '@/types/content';
import Favorites from './Favorites';
import {
  PageHint,
  RowLabel,
  RowWrapper,
  SkillGrid,
  SkillName,
  SkillTile,
} from './styles';

/** A partir deste nível a tecnologia ocupa um bloco maior. */
const LARGE_LEVEL = 4;

const SkillItem = ({ skill }: { skill: Skill }) => {
  const Icon = SKILL_ICONS[skill.icon];
  const large = skill.level >= LARGE_LEVEL;

  return (
    <SkillTile
      $large={large}
      style={skill.color ? { color: skill.color } : undefined}
    >
      {Icon && <Icon aria-hidden="true" />}
      <SkillName>{skill.name}</SkillName>
    </SkillTile>
  );
};

const SkillsPage = () => {
  const { t } = useLanguage();
  const query = useQuery(skillsQuery);

  return (
    <PageWrapper>
      <PageHeader
        tag={t('skills.page.tag')}
        title={t('skills.page.title')}
        description={t('skills.page.subtitle')}
      >
        <PageHint>{t('skills.page.hint')}</PageHint>
      </PageHeader>

      <Favorites />

      <ContentState query={query} empty={null}>
        {rows => (
          <RowWrapper>
            {rows.map(row => (
              <section key={row.labelKey}>
                <RowLabel>{t(row.labelKey)}</RowLabel>
                <SkillGrid>
                  {row.skills.map(skill => (
                    <SkillItem key={skill.name} skill={skill} />
                  ))}
                </SkillGrid>
              </section>
            ))}
          </RowWrapper>
        )}
      </ContentState>
    </PageWrapper>
  );
};

export default SkillsPage;
