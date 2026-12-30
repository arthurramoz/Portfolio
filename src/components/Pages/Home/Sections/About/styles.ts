import styled from 'styled-components';

export const PhotoBioWrapper = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 64px;

  ${({ theme }) => theme.media.lg} {
    flex-direction: column;
    gap: 36px;
  }
`;

export const PhotoWrap = styled.div`
  flex-shrink: 0;
  width: 320px;
  height: 400px;
  border-radius: 24px;
  overflow: hidden;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
  }

  ${({ theme }) => theme.media.lg} {
    width: 100%;
    max-width: 360px;
    height: 340px;
    margin: 0 auto;
  }

  ${({ theme }) => theme.media.sm} {
    max-width: 300px;
    height: 300px;
    border-radius: 20px;
  }
`;

export const BioColumn = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 22px;
  min-width: 0;
`;

export const BioParagraph = styled.p`
  max-width: 68ch;
  font-size: ${({ theme }) => theme.fontSizes.lead};
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.subtitle};

  ${({ theme }) => theme.media.md} {
    font-size: ${({ theme }) => theme.fontSizes.body};
  }
`;

export const Location = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 12px;
`;

export const LocationPin = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary1};
  color: ${({ theme }) => theme.colors.ink};
`;

export const LocationCity = styled.strong`
  display: block;
  font-size: ${({ theme }) => theme.fontSizes.lead};
  font-weight: 700;
  line-height: 1.3;
  color: ${({ theme }) => theme.colors.title};
`;

export const LocationState = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.body};
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-top: 48px;

  ${({ theme }) => theme.media.sm} {
    gap: 8px;
    margin-top: 32px;
  }
`;

export const StacksBlock = styled.div`
  margin-top: 32px;

  ${({ theme }) => theme.media.sm} {
    margin-top: 24px;
  }
`;

export const StacksLabel = styled.h3`
  margin-bottom: 12px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.title};
`;

export const StacksRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const StackChip = styled.span`
  padding: 6px 14px;
  border-radius: 8px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  background: ${({ theme }) => theme.colors.navbarLinkBgActive};
  color: ${({ theme }) => theme.colors.title};
`;
