import { motion } from 'motion/react';
import styled from 'styled-components';
import { solidOnLite } from '@/styles/lite';

export const ConsentBanner = styled(motion.div)`
  position: fixed;
  bottom: 24px;
  left: 24px;
  z-index: 99999;
  width: calc(100% - 48px);
  max-width: 400px;
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
  background: ${({ theme }) => theme.colors.navbarBg};
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  ${solidOnLite}
  box-shadow: ${({ theme }) => theme.shadows.floating};
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;

  ${({ theme }) => theme.media.sm} {
    bottom: 16px;
    left: 16px;
    width: calc(100% - 32px);
    padding: 18px;
    gap: 14px;
  }
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Title = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.title};
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const Description = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.text};
`;

export const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;

  ${({ theme }) => theme.media.sm} {
    flex-direction: column-reverse;
  }
`;

export const DeclineButton = styled.button`
  flex: 1;
  padding: 10px 16px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
  background: transparent;
  color: ${({ theme }) => theme.colors.subtitle};
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  cursor: pointer;

  ${({ theme }) => theme.media.sm} {
    width: 100%;
  }
`;

export const AcceptButton = styled.button`
  flex: 2;
  padding: 10px 16px;
  border-radius: 10px;
  border: none;
  background: ${({ theme }) => theme.colors.primary1};
  color: ${({ theme }) => theme.colors.ink};
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  cursor: pointer;

  ${({ theme }) => theme.media.sm} {
    width: 100%;
  }
`;
