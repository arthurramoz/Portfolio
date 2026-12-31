'use client';

import styled from 'styled-components';

const SceneSection = styled.section`
  width: 100%;
  padding: clamp(88px, 14svh, 150px) ${({ theme }) => theme.gutter};
  color: ${({ theme }) => theme.colors.title};
`;

export default SceneSection;
