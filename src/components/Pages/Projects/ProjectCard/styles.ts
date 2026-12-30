import Link from 'next/link';
import styled, { css, keyframes } from 'styled-components';
import type { ProjectType } from '@/types/project';
import { TagsRow } from '../shared.styles';

const riseIn = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`;

export const Card = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.cardBg};
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
  animation: ${riseIn} 0.4s ease both;

  /* O foco do título contorna o card inteiro */
  &:has(h3 :focus-visible) {
    box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.focusRing};
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

export const CardMedia = styled.div<{ $type: ProjectType; $empty?: boolean }>`
  position: relative;
  aspect-ratio: 4 / 3;

  ${({ theme }) => theme.media.mobile} {
    aspect-ratio: ${({ $empty }) => ($empty ? '16 / 7' : '4 / 3')};
  }

  overflow: hidden;
  background: linear-gradient(
    135deg,
    ${({ theme, $type }) => theme.categories.project[$type]}33 0%,
    ${({ theme }) => theme.colors.bgPrimary2} 100%
  );

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: top left;
  }
`;

export const CardPlaceholder = styled.div<{ $type: ProjectType }>`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: ${({ theme, $type }) => theme.categories.project[$type]};

  strong {
    font-size: ${({ theme }) => theme.fontSizes.fluid};
    font-weight: 800;
    letter-spacing: -0.03em;
    color: ${({ theme }) => theme.colors.title};
    text-align: center;
    padding: 0 16px;
  }
`;

export const TypeBadge = styled.span<{ $type: ProjectType }>`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.text};

  &::before {
    content: '';
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: ${({ theme, $type }) => theme.categories.project[$type]};
  }
`;

export const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 18px 20px 20px;
  flex: 1;

  ${({ theme }) => theme.media.sm} {
    padding: 16px;
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 0;
`;

export const CardTitle = styled.h3`
  flex: 1;
  min-width: 0;
  font-size: ${({ theme }) => theme.fontSizes.lead};
  font-weight: 700;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.colors.title};
`;

const cardAction = css`
  display: block;
  width: 100%;
  overflow: hidden;
  font: inherit;
  letter-spacing: inherit;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: inherit;

  /* Estica a área clicável até as bordas do card */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
  }
`;

export const CardButton = styled.button`
  ${cardAction}
  padding: 0;
  border: none;
  background: none;
`;

export const CardLink = styled(Link)`
  ${cardAction}
`;

export const CardYear = styled.span`
  flex-shrink: 0;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  font-variant-numeric: tabular-nums;
`;

export const CardRole = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accentText};
`;

export const CardDescription = styled.p<{ $lines?: number }>`
  font-size: ${({ theme }) => theme.fontSizes.small};
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.subtitle};
  display: -webkit-box;
  -webkit-line-clamp: ${({ $lines }) => $lines ?? 2};
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

/* No celular as tecnologias ficam so no detalhe do projeto */
export const CardTags = styled(TagsRow)`
  ${({ theme }) => theme.media.mobile} {
    display: none;
  }
`;

export const CardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: auto;
  padding-top: 8px;
`;

export const DetailsLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.title};
`;

export const LiveLink = styled.a`
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  border-radius: 999px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.accentText};
  border: 1px solid ${({ theme }) => theme.colors.primary1}55;
`;
