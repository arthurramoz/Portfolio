'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_PREFERENCES,
  loadPreferences,
  savePreferences,
  type AccessibilityPreferences,
} from '@/services/accessibility.service';

interface AccessibilityContextData extends AccessibilityPreferences {
  /** Toggle do site OU prefers-reduced-motion do sistema */
  motionReduced: boolean;
  toggleLargeText: () => void;
  toggleReduceAnimations: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextData>({
  ...DEFAULT_PREFERENCES,
  motionReduced: false,
  toggleLargeText: () => undefined,
  toggleReduceAnimations: () => undefined,
});

export const AccessibilityProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES);
  const [systemReduced, setSystemReduced] = useState(false);
  const { largeText, reduceAnimations } = preferences;

  useEffect(() => setPreferences(loadPreferences()), []);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setSystemReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const { classList } = document.documentElement;
    classList.toggle('a11y-large-text', largeText);
    classList.toggle('a11y-reduce-motion', reduceAnimations);
  }, [largeText, reduceAnimations]);

  const toggle = useCallback(
    (key: keyof AccessibilityPreferences) => {
      const next = { ...preferences, [key]: !preferences[key] };
      setPreferences(next);
      savePreferences(next);
    },
    [preferences],
  );

  const value = useMemo(
    () => ({
      largeText,
      reduceAnimations,
      motionReduced: reduceAnimations || systemReduced,
      toggleLargeText: () => toggle('largeText'),
      toggleReduceAnimations: () => toggle('reduceAnimations'),
    }),
    [largeText, reduceAnimations, systemReduced, toggle],
  );

  return (
    <AccessibilityContext.Provider value={value}>
      {children}
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => useContext(AccessibilityContext);
