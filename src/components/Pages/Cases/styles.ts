import { motion } from 'motion/react';
import styled from 'styled-components';

export const CasesGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;

  ${({ theme }) => theme.media.md} {
    gap: 20px;
  }
`;

export const Card = styled.article`
  border-radius: 20px;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.cardBg};
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
`;

export const CaseHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 28px 32px 20px;

  ${({ theme }) => theme.media.md} {
    gap: 14px;
    padding: 22px 20px 16px;
  }
`;

/** A cor de cada case fica só no ícone; o texto usa as cores do tema. */
export const CaseIconWrap = styled.div<{ $accent: string }>`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: 14px;
  background: ${({ $accent }) => $accent}1f;
  color: ${({ $accent }) => $accent};
`;

export const CaseHeaderText = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`;

export const CaseDomain = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accentText};
`;

export const CaseTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.h5};
  font-weight: 700;
  line-height: 1.3;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.title};
`;

export const CaseSubtitle = styled.p`
  max-width: 820px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const CaseTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
`;

export const CaseTag = styled.span`
  padding: 4px 10px;
  border-radius: 8px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  background: ${({ theme }) => theme.colors.surfaceSubtle};
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const MetricRow = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: 16px 48px;
  margin: 0;
  padding: 0 32px 24px 98px;

  ${({ theme }) => theme.media.md} {
    gap: 14px 32px;
    padding: 0 20px 20px;
  }
`;

export const MetricItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const MetricLabel = styled.dt`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const MetricValue = styled.dd`
  margin: 0;
  font-size: ${({ theme }) => theme.fontSizes.lead};
  font-weight: 800;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.title};
`;

export const CaseBody = styled(motion.div)`
  overflow: hidden;
`;

export const Story = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 32px;
  padding: 24px 32px 28px;
  border-top: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    padding: 20px;
  }
`;

export const StoryStep = styled.section`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const StepHeader = styled.h3`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.title};

  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.accentText};
  }
`;

export const StepText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.small};
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const ExpandButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 16px 32px;
  border: none;
  border-top: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
  background: transparent;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accentText};

  ${({ theme }) => theme.media.md} {
    padding: 16px 20px;
  }
`;
