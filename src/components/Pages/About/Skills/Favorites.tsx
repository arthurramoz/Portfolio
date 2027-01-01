'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { Favorite, FavoriteList, FavoritesTitle } from './styles';

const FAVORITES = [
  { name: 'React', key: 'react' },
  { name: 'Next.js', key: 'next' },
  { name: 'TypeScript', key: 'ts' },
];

const Favorites = () => {
  const { t } = useLanguage();

  return (
    <>
      <FavoritesTitle>{t('skills.favorites.label')}</FavoritesTitle>
      <FavoriteList>
        {FAVORITES.map(({ name, key }) => (
          <Favorite key={key}>
            <h4>{name}</h4>
            <strong>{t(`skills.favorites.${key}.badge`)}</strong>
            <p>{t(`skills.favorites.${key}.desc`)}</p>
          </Favorite>
        ))}
      </FavoriteList>
    </>
  );
};

export default Favorites;
