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

type CursorMode = 'modern' | 'default';

interface CursorContextData {
  cursorMode: CursorMode;
  toggleCursor: () => void;
}

const STORAGE_KEY = '@Portfolio:cursor';

const CursorContext = createContext<CursorContextData>({
  cursorMode: 'default',
  toggleCursor: () => undefined,
});

export const CursorProvider = ({ children }: { children: ReactNode }) => {
  const [cursorMode, setCursorMode] = useState<CursorMode>('modern');

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === 'default') {
      setCursorMode('default');
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle(
      'modern-cursor',
      cursorMode === 'modern',
    );
  }, [cursorMode]);

  const toggleCursor = useCallback(() => {
    const next = cursorMode === 'modern' ? 'default' : 'modern';
    setCursorMode(next);
    localStorage.setItem(STORAGE_KEY, next);
  }, [cursorMode]);

  const value = useMemo(
    () => ({ cursorMode, toggleCursor }),
    [cursorMode, toggleCursor],
  );

  return (
    <CursorContext.Provider value={value}>{children}</CursorContext.Provider>
  );
};

export const useCursor = () => useContext(CursorContext);
