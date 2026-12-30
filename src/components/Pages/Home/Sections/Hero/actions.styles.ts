import Link from 'next/link';
import styled from 'styled-components';

export const Actions = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 12px;

  ${({ theme }) => theme.media.lg} {
    justify-content: center;
  }

  ${({ theme }) => theme.media.sm} {
    align-items: center;
    width: 100%;
    gap: 8px 16px;
    margin-top: 16px;
  }
`;

const BaseLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 14px 28px;
  border-radius: 50px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 600;
  border: none;
  letter-spacing: -0.01em;
`;

export const PrimaryButton = styled(BaseLink)`
  background: ${({ theme }) => theme.colors.btnPrimaryBg};
  color: ${({ theme }) => theme.colors.btnPrimaryText};
  gap: 10px;
  box-shadow: 0 8px 24px ${({ theme }) => theme.colors.btnPrimaryShadow};

  ${({ theme }) => theme.media.sm} {
    width: 100%;
    padding: 13px 20px;
  }
`;

export const SecondaryButton = styled(BaseLink)`
  background: ${({ theme }) => theme.colors.btnSecondaryBg};
  color: ${({ theme }) => theme.colors.btnSecondaryText};
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);

  ${({ theme }) => theme.media.sm} {
    width: auto;
    padding: 10px 2px;
    min-height: 44px;
    background: transparent;
    border: 0;
    border-radius: 0;
    backdrop-filter: none;
  }
`;

export const ResumeButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 14px 22px;
  border-radius: 50px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 600;
  letter-spacing: -0.01em;
  background: transparent;
  color: ${({ theme }) => theme.colors.accentText};
  border: 1px solid ${({ theme }) => theme.colors.primary1}40;

  ${({ theme }) => theme.media.sm} {
    width: auto;
    padding: 10px 2px;
    min-height: 44px;
    background: transparent;
    border: 0;
    border-radius: 0;
    backdrop-filter: none;
  }
`;
