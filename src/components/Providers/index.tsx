'use client';

import { useEffect, useState, type PropsWithChildren } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { MotionConfig } from 'motion/react';

import { createQueryClient } from '@/libs/queryClient';
import StyledComponentsRegistry from '@/libs/registry';
import { GlobalStyle } from '@/styles/global';
import { AppThemeProvider } from '@/contexts/ThemeContext';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { CursorProvider, useCursor } from '@/contexts/CursorContext';
import {
  AccessibilityProvider,
  useAccessibility,
} from '@/contexts/AccessibilityContext';
import CursorGlow from '@/components/CursorGlow';
import CustomCursor from '@/components/CustomCursor';
import AccessibilityWidget from '@/components/AccessibilityWidget';
import CookieConsent from '@/components/CookieConsent';
import LanguageLoading from '@/components/LanguageLoading';

const InnerLayout = ({ children }: PropsWithChildren) => {
  const { reduceAnimations, motionReduced } = useAccessibility();
  const { cursorMode } = useCursor();

  useEffect(() => {
    if (motionReduced) {
      document.documentElement.classList.remove('modern-cursor');
    } else if (cursorMode === 'modern') {
      document.documentElement.classList.add('modern-cursor');
    }
  }, [motionReduced, cursorMode]);

  return (
    <MotionConfig reducedMotion={reduceAnimations ? 'always' : 'user'}>
      <GlobalStyle />
      {!motionReduced && <CustomCursor />}
      <div style={{ position: 'relative', minHeight: '100vh' }}>
        {!motionReduced && <CursorGlow />}
        {children}
      </div>
      <AccessibilityWidget />
      <CookieConsent />
      <LanguageLoading />
    </MotionConfig>
  );
};

const Providers = ({ children }: PropsWithChildren) => {
  const [queryClient] = useState(createQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      <StyledComponentsRegistry>
        <LanguageProvider>
          <AppThemeProvider>
            <CursorProvider>
              <AccessibilityProvider>
                <InnerLayout>{children}</InnerLayout>
              </AccessibilityProvider>
            </CursorProvider>
          </AppThemeProvider>
        </LanguageProvider>
      </StyledComponentsRegistry>
    </QueryClientProvider>
  );
};

export default Providers;
