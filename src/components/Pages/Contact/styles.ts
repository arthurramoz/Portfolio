import styled from 'styled-components';

export const ContactPage = styled.div`
  position: relative;
  min-height: 100vh;
  width: 100%;
  max-width: ${({ theme }) => theme.max};
  margin: 0 auto;
  padding: ${({ theme }) => theme.pagePadding.default};
  overflow: hidden;

  ${({ theme }) => theme.media.lg} {
    padding: ${({ theme }) => theme.pagePadding.lg};
  }

  ${({ theme }) => theme.media.md} {
    padding: ${({ theme }) => theme.pagePadding.sm};
  }
`;

export const ContactWatermark = styled.div`
  position: fixed;
  top: 40px;
  left: 50%;
  font-size: ${({ theme }) => theme.fontSizes.watermark};
  transform: translateX(-50%);
  font-weight: 900;
  letter-spacing: -0.04em;
  line-height: 1;
  color: ${({ theme }) => theme.colors.title};
  opacity: 0.03;
  pointer-events: none;
  user-select: none;
  white-space: nowrap;
  z-index: 0;
`;

export const ContactGrid = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: start;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: 1fr;
    gap: 40px;
    justify-items: center;
  }

  ${({ theme }) => theme.media.md} {
    gap: 32px;
  }
`;

export const ContactInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  width: 100%;

  ${({ theme }) => theme.media.lg} {
    max-width: 580px;
    margin: 0 auto;
  }
`;

export const InfoCardsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 8px;
`;

export const InfoCard = styled.a`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  border-radius: 16px;
  background: ${({ theme }) => theme.colors.cardBg};
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
  color: ${({ theme }) => theme.colors.subtitle};

  ${({ theme }) => theme.media.md} {
    padding: 16px;
    gap: 12px;
    border-radius: 12px;
  }
`;

export const InfoCardIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background: ${({ theme }) => theme.colors.primary1}1f;
  color: ${({ theme }) => theme.colors.accentText};

  ${({ theme }) => theme.media.md} {
    width: 40px;
    height: 40px;
    border-radius: 10px;

    svg {
      width: 20px;
      height: 20px;
    }
  }
`;

export const InfoCardContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  min-width: 0;
`;

export const InfoCardLabel = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.title};

  ${({ theme }) => theme.media.md} {
    font-size: ${({ theme }) => theme.fontSizes.caption};
  }
`;

export const InfoCardValue = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.body};
  color: ${({ theme }) => theme.colors.text};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;

  ${({ theme }) => theme.media.md} {
    font-size: ${({ theme }) => theme.fontSizes.caption};
    white-space: normal;
    overflow-wrap: anywhere;
    font-size: ${({ theme }) => theme.fontSizes.body};
  }
`;
