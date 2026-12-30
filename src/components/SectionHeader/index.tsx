'use client';

import styled from 'styled-components';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 48px;

  ${({ theme }) => theme.media.md} {
    margin-bottom: 32px;
  }

  ${({ theme }) => theme.media.sm} {
    margin-bottom: 24px;
  }
`;

const Subtitle = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accentText};
`;

const Title = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.h2};
  font-weight: 800;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.colors.title};

  ${({ theme }) => theme.media.lg} {
    font-size: ${({ theme }) => theme.fontSizes.h3};
  }
`;

interface SectionHeaderProps {
  subtitle: string;
  title: string;
}

/** Título das seções da home. */
const SectionHeader = ({ subtitle, title }: SectionHeaderProps) => (
  <Wrapper>
    <Subtitle>{subtitle}</Subtitle>
    <Title>{title}</Title>
  </Wrapper>
);

export default SectionHeader;
