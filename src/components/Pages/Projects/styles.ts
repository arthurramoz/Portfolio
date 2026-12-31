import styled from 'styled-components';

export const HeaderRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px 24px;

  p {
    font-size: ${({ theme }) => theme.fontSizes.h5};
    font-weight: 700;
    letter-spacing: -0.02em;
  }
`;

export const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  button {
    flex-shrink: 0;
    white-space: nowrap;
  }

  ${({ theme }) => theme.media.tablet} {
    flex-wrap: nowrap;
    overflow-x: auto;
    margin: 0 calc(${({ theme }) => theme.gutter} * -1);
    padding: 6px ${({ theme }) => theme.gutter};
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

export const SectionTitle = styled.h2`
  margin: clamp(48px, 9svh, 88px) 0 28px;
  font-size: ${({ theme }) => theme.fontSizes.row};
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.045em;
`;

export const List = styled.div`
  border-bottom: 2px solid ${({ theme }) => theme.colors.title};
`;
