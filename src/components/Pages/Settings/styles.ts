import Link from 'next/link';
import styled, { css } from 'styled-components';

export const SettingsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const surface = css`
  border-radius: 20px;
  background: ${({ theme }) => theme.colors.cardBg};
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
`;

const row = css`
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  padding: 24px 28px;
  text-align: left;
  color: ${({ theme }) => theme.colors.subtitle};

  & > svg:last-child {
    flex-shrink: 0;
  }

  ${({ theme }) => theme.media.md} {
    padding: 20px;
  }
`;

export const CardButton = styled.button`
  ${surface}
  ${row}
`;

export const CardAnchor = styled(Link)`
  ${surface}
  ${row}
`;

export const Collapsible = styled.div`
  ${surface}
`;

export const CollapsibleHeader = styled.button`
  ${row}
  border: none;
  border-radius: 20px;
  background: transparent;
`;

export const CardIcon = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.primary1}1f;
  color: ${({ theme }) => theme.colors.accentText};
`;

export const CardText = styled.span`
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
`;

export const CardTitle = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.title};
`;

export const CardDescription = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.subtitle};
`;

export const LanguageGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
  padding: 4px 28px 28px;

  ${({ theme }) => theme.media.md} {
    padding: 4px 20px 20px;
  }

  ${({ theme }) => theme.media.sm} {
    grid-template-columns: minmax(0, 1fr);
  }
`;

export const LanguageOption = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 14px;
  text-align: left;
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.colors.accentText : theme.colors.btnSecondaryBorder};
  background: ${({ $active, theme }) =>
    $active ? theme.colors.navbarLinkBgActive : 'transparent'};
  color: ${({ theme }) => theme.colors.accentText};
`;

export const LanguageName = styled.span`
  flex: 1;
  font-size: ${({ theme }) => theme.fontSizes.body};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.title};

  span {
    font-size: ${({ theme }) => theme.fontSizes.caption};
    font-weight: 400;
    color: ${({ theme }) => theme.colors.subtitle};
  }
`;
