import type { ReactElement } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AccessibilityProvider } from '@/contexts/AccessibilityContext';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { AppThemeProvider } from '@/contexts/ThemeContext';
import { createQueryClient } from '@/libs/queryClient';
import type { Language } from '@/types/language';

/** Renderiza com os mesmos provedores do site, em português por padrão. */
export const renderApp = (ui: ReactElement, language: Language = 'pt') => {
  localStorage.setItem('@Portfolio:lang', language);

  return {
    user: userEvent.setup(),
    ...render(
      <QueryClientProvider client={createQueryClient()}>
        <LanguageProvider>
          <AppThemeProvider>
            <AccessibilityProvider>{ui}</AccessibilityProvider>
          </AppThemeProvider>
        </LanguageProvider>
      </QueryClientProvider>,
    ),
  };
};
