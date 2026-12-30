'use client';

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { FiX } from 'react-icons/fi';
import BrandMark from '@/components/BrandMark';
import VersionBadge from '@/components/VersionBadge';
import { BRAND_NAME } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCurrentVersion } from '@/hooks/useCurrentVersion';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollLock } from '@/hooks/useScrollLock';
import DrawerControls from './DrawerControls';
import DrawerNav from './DrawerNav';
import LanguageDialog from './LanguageDialog';
import {
  MobileDrawer,
  MobileDrawerClose,
  MobileDrawerContent,
  MobileDrawerDivider,
  MobileDrawerHeader,
  MobileOverlay,
  MobileVersionWrapper,
} from './styles';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const MobileMenu = ({ open, onClose }: MobileMenuProps) => {
  const { t } = useLanguage();
  const version = useCurrentVersion();
  const [languageOpen, setLanguageOpen] = useState(false);
  const drawerRef = useFocusTrap<HTMLDivElement>(
    open && !languageOpen,
    onClose,
  );
  useScrollLock(open);

  return (
    <AnimatePresence>
      {open && (
        <>
          <MobileOverlay
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />
          <MobileDrawer
            key="drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.menu')}
            tabIndex={-1}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          >
            <MobileDrawerContent>
              <MobileDrawerHeader>
                <BrandMark size={34} label={BRAND_NAME} />
                <MobileDrawerClose
                  type="button"
                  aria-label={t('nav.menu.close')}
                  onClick={onClose}
                >
                  <FiX size={20} aria-hidden="true" />
                </MobileDrawerClose>
              </MobileDrawerHeader>

              <DrawerNav onNavigate={onClose} />
              <MobileDrawerDivider />
              <DrawerControls
                onOpenLanguages={() => setLanguageOpen(true)}
                onNavigate={onClose}
              />
              <LanguageDialog
                open={languageOpen}
                onClose={() => setLanguageOpen(false)}
              />
            </MobileDrawerContent>

            {version && (
              <MobileVersionWrapper>
                <span>{version.version}</span>
                <VersionBadge>{version.label}</VersionBadge>
              </MobileVersionWrapper>
            )}
          </MobileDrawer>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
