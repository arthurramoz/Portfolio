'use client';

import styled from 'styled-components';

const Card = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 28px 20px;
  border-radius: 20px;
  text-align: center;
  background: ${({ theme }) => theme.colors.cardBg};
  border: 1px solid ${({ theme }) => theme.colors.btnSecondaryBorder};

  ${({ theme }) => theme.media.sm} {
    padding: 18px 10px;
    border-radius: 16px;
  }
`;

const Value = styled.strong`
  font-size: ${({ theme }) => theme.fontSizes.h2};
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.colors.title};

  ${({ theme }) => theme.media.md} {
    font-size: ${({ theme }) => theme.fontSizes.h3};
  }
`;

const Label = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 500;
  line-height: 1.35;
  color: ${({ theme }) => theme.colors.subtitle};
`;

interface StatCardProps {
  value: string;
  label: string;
}

const StatCard = ({ value, label }: StatCardProps) => (
  <Card>
    <Value>{value}</Value>
    <Label>{label}</Label>
  </Card>
);

export default StatCard;
