import styled from 'styled-components';

export const Row = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  width: 100%;
  min-height: 52px;
  padding: 0 14px;
  border: none;
  border-radius: 16px;
  background: none;
  color: ${({ theme }) => theme.onDark.title};
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  text-align: left;
`;

export const LanguageList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

export const LanguageButton = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 0 16px;
  border: none;
  border-radius: 999px;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.primary1 : theme.onDark.raised};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.ink : theme.onDark.title};
  font-size: ${({ theme }) => theme.fontSizes.small};
  font-weight: 700;
`;
