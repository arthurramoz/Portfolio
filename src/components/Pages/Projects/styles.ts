import Link from 'next/link';
import styled from 'styled-components';

export const StatsRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  flex-wrap: wrap;
  padding: 20px 0;
  margin-bottom: 28px;
  border-top: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};
  border-bottom: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};

  ${({ theme }) => theme.media.sm} {
    gap: 16px;
    padding: 16px 0;
    margin-bottom: 20px;
  }
`;

export const Stats = styled.dl`
  display: flex;
  gap: 40px;
  margin: 0;

  ${({ theme }) => theme.media.sm} {
    gap: 12px;
    width: 100%;
    justify-content: space-between;
  }
`;

export const Stat = styled.div`
  display: flex;
  flex-direction: column-reverse;
  gap: 2px;

  dd {
    margin: 0;
    font-size: ${({ theme }) => theme.fontSizes.h3};
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1;
    color: ${({ theme }) => theme.colors.title};
  }

  dt {
    font-size: ${({ theme }) => theme.fontSizes.caption};
    font-weight: 500;
    color: ${({ theme }) => theme.colors.subtitle};
  }

  ${({ theme }) => theme.media.sm} {
    dd {
      font-size: ${({ theme }) => theme.fontSizes.h4};
    }
    dt {
      font-size: ${({ theme }) => theme.fontSizes.caption};
    }
  }
`;

export const ContactLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 22px;
  border-radius: 999px;
  border: none;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  background: ${({ theme }) => theme.colors.btnPrimaryBg};
  color: ${({ theme }) => theme.colors.btnPrimaryText};

  ${({ theme }) => theme.media.sm} {
    width: 100%;
  }
`;

export const FilterBar = styled.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 32px;

  ${({ theme }) => theme.media.md} {
    flex-wrap: nowrap;
    overflow-x: auto;
    margin: 0 -16px 24px;
    padding: 0 16px 4px;
    scrollbar-width: none;
    -webkit-overflow-scrolling: touch;

    &::-webkit-scrollbar {
      display: none;
    }
  }
`;

export const FilterButton = styled.button<{ $active: boolean }>`
  flex-shrink: 0;
  padding: 9px 16px;
  border-radius: 999px;
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 600;
  white-space: nowrap;
  border: 1px solid
    ${({ theme, $active }) =>
      $active ? theme.colors.title : theme.colors.btnSecondaryBorder};
  background: ${({ theme, $active }) =>
    $active ? theme.colors.title : 'transparent'};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.btnPrimaryText : theme.colors.subtitle};

  span {
    margin-left: 6px;
    opacity: 0.6;
    font-weight: 500;
  }
`;

export const SectionLabel = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accentText};
  margin: 0 0 16px;
`;

export const Section = styled.section`
  margin-bottom: 56px;

  ${({ theme }) => theme.media.md} {
    margin-bottom: 40px;
  }
`;

export const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 24px;

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }

  ${({ theme }) => theme.media.mobile} {
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
`;
