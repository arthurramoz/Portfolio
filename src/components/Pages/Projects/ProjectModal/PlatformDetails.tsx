'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import type { ProjectPlatform } from '@/types/project';
import ImageCarousel from '../ImageCarousel';
import { Tag } from '../shared.styles';
import {
  ModalTags,
  PlatformSection,
  PlatformText,
  PlatformTitle,
} from './styles';

/** Uma das plataformas de um produto (app do cliente, painel, etc.). */
const PlatformDetails = ({ platform }: { platform: ProjectPlatform }) => {
  const { t } = useLanguage();
  const { title, images = [], portrait, featuresKey, tags } = platform;

  return (
    <PlatformSection>
      <PlatformTitle>{title}</PlatformTitle>
      {images.length > 0 && (
        <ImageCarousel images={images} alt={title} portrait={portrait} />
      )}
      <PlatformText>{t(platform.descriptionKey)}</PlatformText>
      {featuresKey && <PlatformText>{t(featuresKey)}</PlatformText>}
      <ModalTags>
        {tags.map(tag => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </ModalTags>
    </PlatformSection>
  );
};

export default PlatformDetails;
