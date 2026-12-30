'use client';

import { useEffect, useRef } from 'react';

/** Fecha um menu ao clicar fora dele ou apertar Esc. */
export const useDismiss = <T extends HTMLElement>(
  open: boolean,
  onDismiss: () => void,
) => {
  const ref = useRef<T>(null);
  const onDismissRef = useRef(onDismiss);
  onDismissRef.current = onDismiss;

  useEffect(() => {
    if (!open) return undefined;

    const handlePointer = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) onDismissRef.current();
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onDismissRef.current();
    };

    document.addEventListener('mousedown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return ref;
};
