import styled from 'styled-components';
import { CSS_SPRING } from '@/styles/motion';

export const Filters = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 32px;
  scroll-margin-top: 112px;
`;

export const Group = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
`;

export const FilterToggle = styled.button<{ $open: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  border: none;
  border-radius: 10px;
  background: none;
  color: ${({ theme }) => theme.colors.title};
  font-size: ${({ theme }) => theme.fontSizes.h5};
  font-weight: 800;
  letter-spacing: -0.02em;

  svg {
    transform: ${({ $open }) => ($open ? 'rotate(180deg)' : 'none')};
    transition: transform 0.4s ${CSS_SPRING};
  }
`;

export const List = styled.div`
  border-bottom: 2px solid ${({ theme }) => theme.colors.title};
`;

export const Row = styled.article`
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr) minmax(180px, auto) 52px;
  align-items: center;
  gap: 28px;
  padding: 22px 0;
  border-top: 2px solid ${({ theme }) => theme.colors.title};

  ${({ theme }) => theme.media.tablet} {
    grid-template-columns: 48px minmax(0, 1fr) 48px;
    gap: 6px 16px;
    padding: 18px 0;
  }
`;

export const Logo = styled.img`
  width: 100%;
  height: auto;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 50%;

  ${({ theme }) => theme.media.tablet} {
    align-self: start;
    grid-row: span 2;
  }
`;

export const Title = styled.div`
  h3 {
    font-size: ${({ theme }) => theme.fontSizes.h4};
    font-weight: 800;
    line-height: 1.15;
    letter-spacing: -0.03em;
  }

  p {
    margin-top: 6px;
    font-size: ${({ theme }) => theme.fontSizes.body};
    color: ${({ theme }) => theme.colors.subtitle};
  }

  ${({ theme }) => theme.media.tablet} {
    h3 {
      font-size: ${({ theme }) => theme.fontSizes.lead};
    }
  }
`;

export const Details = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  color: ${({ theme }) => theme.colors.subtitle};

  strong {
    font-weight: 700;
    color: ${({ theme }) => theme.colors.accentText};
  }

  ${({ theme }) => theme.media.tablet} {
    grid-column: 2;
    grid-row: 2;
    flex-flow: row wrap;
    gap: 2px 14px;
  }
`;

export const Certificate = styled.a`
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.btnPrimaryBg};
  color: ${({ theme }) => theme.colors.btnPrimaryText};

  ${({ theme }) => theme.media.tablet} {
    grid-column: 3;
    grid-row: 1;
    width: 48px;
    height: 48px;
  }
`;

export const EmptyMessage = styled.p`
  padding: 48px 0;
  font-size: ${({ theme }) => theme.fontSizes.lead};
`;
