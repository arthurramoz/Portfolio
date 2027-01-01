import styled from 'styled-components';

export const PageWrapper = styled.div`
  width: 100%;
  min-height: 100svh;
  padding: clamp(120px, 19svh, 190px) ${({ theme }) => theme.gutter} 96px;
  color: ${({ theme }) => theme.colors.title};

  ${({ theme }) => theme.media.tablet} {
    padding-top: 112px;
    padding-bottom: 72px;
  }
`;

export const PageLead = styled.p`
  max-width: 46ch;
  font-size: ${({ theme }) => theme.fontSizes.h5};
  font-weight: 500;
  line-height: 1.45;
`;
