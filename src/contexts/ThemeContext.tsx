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
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { darkTheme, lightTheme } from '@/styles/theme';

type ThemeMode = 'light' | 'dark';

interface ThemeContextData {
  themeMode: ThemeMode;
  toggleTheme: () => void;
}

const STORAGE_KEY = '@Portfolio:theme';

const ThemeContext = createContext<ThemeContextData>({
  themeMode: 'dark',
  toggleTheme: () => undefined,
});

export const AppThemeProvider = ({ children }: { children: ReactNode }) => {
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === 'light') setThemeMode('light');
  }, []);

  const toggleTheme = useCallback(() => {
    const next = themeMode === 'light' ? 'dark' : 'light';
    setThemeMode(next);
    localStorage.setItem(STORAGE_KEY, next);
  }, [themeMode]);

  const value = useMemo(
    () => ({ themeMode, toggleTheme }),
    [themeMode, toggleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>
      <StyledThemeProvider
        theme={themeMode === 'light' ? lightTheme : darkTheme}
      >
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useAppTheme = () => useContext(ThemeContext);
