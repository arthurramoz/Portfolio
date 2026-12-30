'use client';

import styled from 'styled-components';

const Image = styled.img`
  object-fit: cover;
  border-radius: 3px;
  flex-shrink: 0;
`;

interface FlagProps {
  src: string;
  /** Vazio quando o nome do idioma já aparece ao lado. */
  alt?: string;
  width?: number;
}

const RATIO = 2 / 3;

const Flag = ({ src, alt = '', width = 24 }: FlagProps) => {
  const height = Math.round(width * RATIO);
  return <Image src={src} alt={alt} width={width} height={height} />;
};

export default Flag;
