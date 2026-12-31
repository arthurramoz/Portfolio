import styled from 'styled-components';

export const DevTime = styled.p`
  min-height: 1.5em;
  max-width: 60ch;
  font-size: ${({ theme }) => theme.fontSizes.body};
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const Entry = styled.article`
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: 5vw;
  padding: 32px 0 40px;
  border-top: 2px solid ${({ theme }) => theme.colors.title};

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: minmax(0, 1fr);
    gap: 20px;
    padding: 24px 0 32px;
  }
`;

export const EntryTitle = styled.div<{ $current: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: ${({ theme }) => theme.fontSizes.lead};

  h2 {
    font-size: ${({ theme }) => theme.fontSizes.year};
    font-weight: 800;
    line-height: 1;
    letter-spacing: -0.05em;
  }

  strong {
    font-weight: 700;
    color: ${({ $current, theme }) =>
      $current ? theme.colors.accentText : theme.colors.title};
  }

  time {
    color: ${({ theme }) => theme.colors.subtitle};
  }
`;

export const HighlightList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 70ch;
  padding-left: 1.1em;
  font-size: ${({ theme }) => theme.fontSizes.lead};
  line-height: 1.55;
`;
