'use client';

import { useEffect, useState } from 'react';

/** Id da seção visível no momento, para destacar o item no menu. */
export const useActiveSection = (ids: readonly string[], enabled: boolean) => {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    if (!enabled) return undefined;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.scrollY + window.innerHeight / 3;
      const current = [...ids].reverse().find(id => {
        const section = document.getElementById(id);
        return section !== null && section.offsetTop <= line;
      });
      if (current) setActive(current);
    };
    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [ids, enabled]);

  return active;
};
