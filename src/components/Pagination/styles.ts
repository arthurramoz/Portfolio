import styled, { css } from 'styled-components';

export const PaginationContainer = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 40px;

  ${({ theme }) => theme.media.sm} {
    gap: 4px;
    margin-top: 32px;
  }
`;

const round = css`
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: none;
  border-radius: 50%;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  ${({ theme }) => theme.media.sm} {
    width: 44px;
    height: 44px;
  }
`;

export const PageButton = styled.button<{ $active: boolean }>`
  ${round}
  background: ${({ $active, theme }) =>
    $active ? theme.colors.primary1 : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.ink : theme.colors.title};
`;

export const NavButton = styled.button`
  ${round}
  background: ${({ theme }) => theme.colors.btnPrimaryBg};
  color: ${({ theme }) => theme.colors.btnPrimaryText};
`;
