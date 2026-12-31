import Link from 'next/link';
import styled, { css } from 'styled-components';
import { CSS_OUT, CSS_SPRING } from '@/styles/motion';

export type LiquidVariant = 'solid' | 'ink' | 'light' | 'outline';

interface LiquidProps {
  $variant?: LiquidVariant;
}

const variants = {
  solid: css`
    background: ${({ theme }) => theme.colors.btnPrimaryBg};
    color: ${({ theme }) => theme.colors.btnPrimaryText};
  `,
  ink: css`
    background: ${({ theme }) => theme.colors.ink};
    color: ${({ theme }) => theme.colors.white};
  `,
  light: css`
    background: ${({ theme }) => theme.colors.white};
    color: ${({ theme }) => theme.colors.ink};
  `,
  outline: css`
    background: transparent;
    color: inherit;
    border-color: currentColor;
  `,
};

const liquid = css<LiquidProps>`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-height: 52px;
  padding: 0 28px;
  border: 2px solid transparent;
  border-radius: 999px;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  white-space: nowrap;
  transition: transform 0.35s ${CSS_SPRING}, color 0.25s;
  ${({ $variant = 'solid' }) => variants[$variant]}

  &::before {
    content: '';
    position: absolute;
    z-index: -1;
    inset: -30% -12% -60%;
    border-radius: 46% 54% 40% 60% / 30% 34% 0 0;
    background: ${({ theme }) => theme.colors.primary1};
    transform: translateY(104%) rotate(4deg);
    transition: transform 0.6s ${CSS_OUT};
  }

  &:active {
    transform: scale(0.95);
  }

  &:active,
  &:focus-visible {
    color: ${({ theme }) => theme.colors.ink};
  }

  &:active::before,
  &:focus-visible::before {
    transform: none;
  }

  ${({ theme }) => theme.media.mobile} {
    min-height: 48px;
    padding: 0 20px;
  }
`;

export const LiquidLink = styled(Link)<LiquidProps>`
  ${liquid}
`;

export const LiquidAnchor = styled.a<LiquidProps>`
  ${liquid}
`;

export const LiquidButton = styled.button<LiquidProps>`
  ${liquid}
`;

export const ButtonRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;
