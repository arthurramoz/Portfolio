'use client';

import { AnimatePresence } from 'motion/react';
import Flag from '@/components/Flag';
import { LANGUAGES } from '@/config/languages';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import {
  MobileLanguageModal,
  MobileLanguageModalOverlay,
  MobileLanguageModalTitle,
} from './controls.styles';
import { SubmenuButton } from './SubmenuLink';

interface LanguageDialogProps {
  open: boolean;
  onClose: () => void;
}

const CENTER = { x: '-50%', y: '-50%' };

const LanguageDialog = ({ open, onClose }: LanguageDialogProps) => {
  const { language, setLanguage, t } = useLanguage();
  const ref = useFocusTrap<HTMLDivElement>(open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <>
          <MobileLanguageModalOverlay
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <MobileLanguageModal
            key="dialog"
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={t('settings.language')}
            tabIndex={-1}
            initial={{ opacity: 0, ...CENTER }}
            animate={{ opacity: 1, ...CENTER }}
            exit={{ opacity: 0, ...CENTER }}
            transition={{ duration: 0.2 }}
          >
            <MobileLanguageModalTitle>
              {t('settings.language')}
            </MobileLanguageModalTitle>
            {LANGUAGES.map(({ code, label, flag }) => (
              <SubmenuButton
                key={code}
                type="button"
                lang={code}
                $active={language === code}
                aria-pressed={language === code}
                onClick={() => {
                  setLanguage(code);
                  onClose();
                }}
              >
                <Flag src={flag} />
                {label}
              </SubmenuButton>
            ))}
          </MobileLanguageModal>
        </>
      )}
    </AnimatePresence>
  );
};

export default LanguageDialog;
