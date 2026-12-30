import styled from 'styled-components';

export const Logo = styled.img`
  width: 32px;
  height: 32px;
  border-radius: 9px;
  flex-shrink: 0;
  object-fit: cover;
  background: ${({ theme }) => theme.onDark.surface};
`;

export const Facts = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: ${({ theme }) => theme.fontSizes.caption};
    font-weight: 600;
    color: ${({ theme }) => theme.colors.title};
    min-width: 0;
  }

  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.colors.accentText};
  }
`;

export const TagsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

export const Tag = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  padding: 4px 9px;
  border-radius: 6px;
  background: ${({ theme }) => theme.colors.navbarLinkBgActive};
  color: ${({ theme }) => theme.colors.subtitle};
  white-space: nowrap;
`;
