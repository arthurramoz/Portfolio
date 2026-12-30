'use client';

import Image from 'next/image';
import BrandMark from '@/components/BrandMark';
import { PROFESSIONAL_NAME } from '@/config/profile';
import { SCREENS, TAGS } from './content';
import {
  CenterContent,
  Container,
  MainTitle,
  Screen,
  Subtitle,
  Tag,
  TagsRow,
  Vignette,
} from './styles';

/** Quadro para captura de tela: imagem de capa do portfólio. */
const ThumbnailPage = () => (
  <Container>
    {SCREENS.map(({ src, alt, width, height, position, rotation }) => (
      <Screen
        key={src}
        style={{ ...position, transform: `rotate(${rotation}deg)` }}
      >
        <Image src={src} alt={alt} width={width} height={height} quality={85} />
      </Screen>
    ))}

    <Vignette />

    <CenterContent>
      <BrandMark size={140} />
      <MainTitle>{PROFESSIONAL_NAME}</MainTitle>
      <Subtitle>Front-End Developer</Subtitle>
      <TagsRow>
        {TAGS.map(tag => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </TagsRow>
    </CenterContent>
  </Container>
);

export default ThumbnailPage;
