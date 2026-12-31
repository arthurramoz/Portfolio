import styled, { css } from 'styled-components';
import { CSS_SPRING } from '@/styles/motion';

export const PillRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const pillStyles = css<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 18px;
  border: 2px solid
    ${({ $active, theme }) =>
      $active ? theme.colors.primary1 : theme.colors.inputBorder};
  border-radius: 999px;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.primary1 : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.ink : theme.colors.title};
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  transition: background 0.2s, color 0.2s, transform 0.35s ${CSS_SPRING};

  &:active {
    transform: scale(0.94);
  }
`;

const Pill = styled.button<{ $active?: boolean }>`
  ${pillStyles}
`;

export default Pill;
