'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  hasAnsweredConsent,
  saveConsent,
  type ConsentStatus,
} from '@/services/consent.service';
import { EASE_SMOOTH } from '@/styles/motion';
import {
  AcceptButton,
  Actions,
  ConsentBanner,
  Content,
  DeclineButton,
  Description,
  Title,
} from './styles';

const SHOW_DELAY = 1500;

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    if (hasAnsweredConsent()) return undefined;

    const timer = setTimeout(() => setVisible(true), SHOW_DELAY);
    return () => clearTimeout(timer);
  }, []);

  const answer = (status: ConsentStatus) => {
    saveConsent(status);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <ConsentBanner
          role="region"
          aria-label={t('cookie.title')}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 0.35, ease: EASE_SMOOTH }}
        >
          <Content>
            <Title>{t('cookie.title')}</Title>
            <Description>{t('cookie.desc')}</Description>
          </Content>
          <Actions>
            <DeclineButton type="button" onClick={() => answer('denied')}>
              {t('cookie.btn.decline')}
            </DeclineButton>
            <AcceptButton type="button" onClick={() => answer('granted')}>
              {t('cookie.btn.accept')}
            </AcceptButton>
          </Actions>
        </ConsentBanner>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
