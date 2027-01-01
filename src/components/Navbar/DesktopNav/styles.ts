import Link from 'next/link';
import { motion } from 'motion/react';
import styled from 'styled-components';

export const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-right: 10px;
`;

export const NavLink = styled(Link)<{ $active: boolean }>`
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  height: 44px;
  padding: 0 18px;
  border-radius: 999px;
  font-size: ${({ theme }) => theme.fontSizes.small};
  font-weight: 600;
  white-space: nowrap;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.ink : theme.onDark.title};
`;

export const ActiveNavIndicator = styled(motion.span)`
  position: absolute;
  z-index: -1;
  inset: 0;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.white};
`;
