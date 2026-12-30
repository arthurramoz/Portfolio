'use client';

import styled from 'styled-components';

const Track = styled.span<{ $active: boolean }>`
  position: relative;
  width: 52px;
  height: 28px;
  flex-shrink: 0;
  border-radius: 999px;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.accentText : theme.colors.inputBorder};
  transition: background-color 0.2s ease;

  &::after {
    content: '';
    position: absolute;
    top: 3px;
    left: 3px;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.white};
    transform: translateX(${({ $active }) => ($active ? '24px' : '0')});
    transition: transform 0.2s ease;
  }
`;

interface SwitchProps {
  active: boolean;
}

/** Só o desenho: o estado é anunciado pelo botão com role="switch". */
const Switch = ({ active }: SwitchProps) => (
  <Track $active={active} aria-hidden="true" />
);

export default Switch;
