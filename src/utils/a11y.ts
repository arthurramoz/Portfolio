import type { KeyboardEvent } from 'react';

/**
 * Props para um elemento não-botão que precisa agir como botão
 * (ex.: um cabeçalho de card que contém títulos e não pode ser <button>).
 */
export const buttonRoleProps = (onActivate: () => void) => ({
  role: 'button' as const,
  tabIndex: 0,
  onClick: onActivate,
  onKeyDown: (event: KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onActivate();
    }
  },
});
