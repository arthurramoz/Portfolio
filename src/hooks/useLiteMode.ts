'use client';

import { useEffect, useState } from 'react';
import { LITE_QUERY } from '@/styles/lite';

export const useLiteMode = () => {
  const [lite, setLite] = useState(true);

  useEffect(() => {
    const query = window.matchMedia(LITE_QUERY);
    const update = () => setLite(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return lite;
};
