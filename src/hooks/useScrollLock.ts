'use client';

import { useEffect } from 'react';

/** Trava a rolagem da página enquanto um diálogo está aberto. */
export const useScrollLock = (locked: boolean) => {
  useEffect(() => {
    if (!locked) return undefined;

    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [locked]);
};
