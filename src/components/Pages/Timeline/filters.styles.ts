import styled from 'styled-components';

export const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 64px;

  ${({ theme }) => theme.media.md} {
    justify-content: flex-start;
    margin-bottom: 40px;
  }
`;

export const FilterChip = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 16px;
  border-radius: 9999px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  cursor: pointer;
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.colors.btnPrimaryBg : theme.colors.navbarBorder};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.btnPrimaryBg : theme.colors.navbarBg};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.btnPrimaryText : theme.colors.navbarLinkInactive};
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
`;

export const FilterDot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accentText};
`;
