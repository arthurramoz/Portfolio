'use client';

import { useQuery } from '@tanstack/react-query';
import { SKILL_ICONS } from '@/config/icons';
import { useLanguage } from '@/contexts/LanguageContext';
import { skillsQuery } from '@/services/queries';
import {
  FavoriteBadge,
  FavoriteCard,
  FavoriteDescription,
  FavoriteHeader,
  FavoriteName,
  FavoritesGrid,
  FavoritesSection,
  RowLabel,
} from './styles';

const FAVORITES = [
  { name: 'React', icon: 'SiReact', key: 'react' },
  { name: 'Next.js', icon: 'SiNextdotjs', key: 'next' },
  { name: 'TypeScript', icon: 'SiTypescript', key: 'ts' },
];

const Favorites = () => {
  const { t } = useLanguage();
  const { data: rows = [] } = useQuery(skillsQuery);
  const skills = rows.flatMap(row => row.skills);

  return (
    <FavoritesSection>
      <RowLabel>{t('skills.favorites.label')}</RowLabel>
      <FavoritesGrid>
        {FAVORITES.map(({ name, icon, key }) => {
          const Icon = SKILL_ICONS[icon];
          const color = skills.find(skill => skill.icon === icon)?.color;

          return (
            <FavoriteCard key={key}>
              <FavoriteHeader>
                <Icon size={36} color={color || undefined} aria-hidden="true" />
                <div>
                  <FavoriteName>{name}</FavoriteName>
                  <FavoriteBadge>
                    {t(`skills.favorites.${key}.badge`)}
                  </FavoriteBadge>
                </div>
              </FavoriteHeader>
              <FavoriteDescription>
                {t(`skills.favorites.${key}.desc`)}
              </FavoriteDescription>
            </FavoriteCard>
          );
        })}
      </FavoritesGrid>
    </FavoritesSection>
  );
};

export default Favorites;
