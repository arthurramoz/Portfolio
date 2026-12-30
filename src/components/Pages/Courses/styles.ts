import styled from 'styled-components';

export const FiltersSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 48px;

  ${({ theme }) => theme.media.md} {
    margin-bottom: 32px;
  }
`;

export const Group = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const FilterLabel = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${({ theme }) => theme.colors.subtitle};
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
`;

export const FiltersRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const FilterChip = styled.button<{ $active: boolean }>`
  padding: 8px 18px;
  border-radius: 100px;
  border: 1px solid
    ${({ $active, theme }) =>
      $active ? theme.colors.primary1 : theme.colors.btnSecondaryBorder};
  background: ${({ $active, theme }) =>
    $active ? `${theme.colors.primary1}18` : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.accentText : theme.colors.text};
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  cursor: pointer;

  ${({ theme }) => theme.media.sm} {
    padding: 6px 14px;
    font-size: ${({ theme }) => theme.fontSizes.caption};
  }
`;

export const CoursesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const Card = styled.article`
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 24px 28px;
  background: ${({ theme }) => theme.colors.btnSecondaryBg};
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
  border-radius: 16px;

  ${({ theme }) => theme.media.md} {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    padding: 20px;
  }
`;

export const PlatformLogo = styled.img`
  width: 76px;
  height: 76px;
  border-radius: 12px;
  object-fit: contain;
  flex-shrink: 0;

  ${({ theme }) => theme.media.md} {
    width: 56px;
    height: 56px;
  }
`;

export const CourseInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const CourseTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.lead};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.title};
  line-height: 1.4;
  display: flex;
  align-items: center;
  gap: 8px;

  ${({ theme }) => theme.media.sm} {
    font-size: ${({ theme }) => theme.fontSizes.body};
  }
`;

export const CourseMeta = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 500;
  color: ${({ theme }) => theme.colors.text};
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const PlatformBadge = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.primary1}15;
  color: ${({ theme }) => theme.colors.accentText};
  white-space: nowrap;
`;

export const SkillsRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 4px;
`;

export const SkillTag = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 6px;
  background: ${({ theme }) => theme.colors.btnSecondaryBorder};
  color: ${({ theme }) => theme.colors.text};
`;

/** Área de toque maior que o ícone. */
export const CertificateLink = styled.a`
  display: inline-flex;
  flex-shrink: 0;
  padding: 6px;
  border-radius: 8px;
  color: ${({ theme }) => theme.colors.accentText};
`;

export const EmptyMessage = styled.p`
  padding: 48px 0;
  font-size: ${({ theme }) => theme.fontSizes.body};
  color: ${({ theme }) => theme.colors.subtitle};
`;
