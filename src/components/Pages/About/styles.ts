import styled from 'styled-components';
import { ButtonRow } from '@/components/LiquidButton';
import { PageWrapper } from '@/components/Pages/global';

export const Intro = styled(PageWrapper)`
  display: grid;
  grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
  align-items: center;
  gap: 5vw;
  padding-bottom: 72px;

  ${({ theme }) => theme.media.tablet} {
    min-height: 0;
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
    padding-bottom: 32px;
  }
`;

export const Bio = styled.div`
  header {
    margin-bottom: 28px;
  }

  > p {
    max-width: 60ch;
    margin-bottom: 16px;
    font-size: ${({ theme }) => theme.fontSizes.lead};
    line-height: 1.6;
  }

  ${ButtonRow} {
    margin-top: 32px;
  }
`;

export const SectionLead = styled.p`
  max-width: 46ch;
  margin: 22px 0 56px;
  font-size: ${({ theme }) => theme.fontSizes.h5};
  font-weight: 500;
  line-height: 1.45;

  ${({ theme }) => theme.media.tablet} {
    margin-bottom: 36px;
  }
`;
