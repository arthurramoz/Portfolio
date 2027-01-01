import { motion } from 'motion/react';
import styled from 'styled-components';
import { CSS_SPRING } from '@/styles/motion';
import { LanguageList } from '../controls/styles';

export const SettingsWrapper = styled.div`
  position: relative;
`;

export const SettingsButton = styled.button<{ $open: boolean }>`
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border: none;
  border-radius: 50%;
  background: ${({ $open, theme }) =>
    $open ? theme.onDark.raised : 'transparent'};
  color: ${({ theme }) => theme.onDark.title};

  svg {
    transform: ${({ $open }) => ($open ? 'rotate(120deg)' : 'none')};
    transition: transform 0.5s ${CSS_SPRING};
  }
`;

export const Dropdown = styled(motion.div)`
  position: absolute;
  top: calc(100% + 16px);
  right: -110px;
  width: 330px;
  padding: 12px;
  border-radius: 28px;
  background: ${({ theme }) => theme.colors.ink};
  box-shadow: 0 0 0 1px ${({ theme }) => theme.onDark.border};
  transform-origin: calc(100% - 132px) 0;

  ${LanguageList} {
    padding: 10px 2px 2px;
  }
`;
