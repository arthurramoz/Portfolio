'use client';

import { useEffect, useState } from 'react';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { SHORT_QUERY } from '@/styles/lite';

export const useStillScene = () => {
  const { motionReduced } = useAccessibility();
  const [short, setShort] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(SHORT_QUERY);
    const update = () => setShort(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return motionReduced || short;
};
