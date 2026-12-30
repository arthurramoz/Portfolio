import styled from 'styled-components';

export const PaginationContainer = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin-top: 40px;

  ${({ theme }) => theme.media.sm} {
    gap: 4px;
    margin-top: 32px;
  }
`;

export const PageButton = styled.button<{ $active: boolean }>`
  min-width: 40px;
  height: 40px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.colors.btnPrimaryBg : theme.colors.btnSecondaryBorder};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.btnPrimaryBg : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.btnPrimaryText : theme.colors.subtitle};
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  ${({ theme }) => theme.media.sm} {
    min-width: 36px;
    height: 36px;
    font-size: ${({ theme }) => theme.fontSizes.caption};
    padding: 0 8px;
  }
`;

export const NavButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
  background: transparent;
  color: ${({ theme }) => theme.colors.subtitle};
  font-size: ${({ theme }) => theme.fontSizes.body};

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  ${({ theme }) => theme.media.sm} {
    width: 36px;
    height: 36px;
  }
`;
