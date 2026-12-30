import styled from 'styled-components';

export const GitHubCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 36px;
  padding: 44px;
  border-radius: 24px;
  background: ${({ theme }) => theme.colors.btnSecondaryBg};
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};

  ${({ theme }) => theme.media.md} {
    gap: 28px;
    padding: 28px 20px;
  }

  ${({ theme }) => theme.media.sm} {
    gap: 24px;
    padding: 20px 16px;
    border-radius: 18px;
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
`;

export const Identity = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

export const Avatar = styled.div`
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 50%;
  overflow: hidden;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

export const ProfileName = styled.strong`
  display: block;
  font-size: ${({ theme }) => theme.fontSizes.lead};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.title};
`;

export const Username = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const ProfileLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 18px;
  border-radius: 999px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.title};
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};

  ${({ theme }) => theme.media.sm} {
    width: 100%;
  }
`;

export const StatsRow = styled.div`
  display: flex;
  gap: 16px;

  ${({ theme }) => theme.media.sm} {
    gap: 8px;
  }
`;
