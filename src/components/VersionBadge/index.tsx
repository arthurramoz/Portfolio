'use client';

import styled from 'styled-components';

const VersionBadge = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.caption};
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 3px 8px;
  border-radius: 6px;
  background: ${({ theme }) => theme.colors.primary1}20;
  color: ${({ theme }) => theme.colors.accentText};
`;

export default VersionBadge;
