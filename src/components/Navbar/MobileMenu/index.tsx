'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence } from 'motion/react';
import { FiX } from 'react-icons/fi';
import { ALL_LINKS } from '@/config/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAppTheme } from '@/contexts/ThemeContext';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { useScrollLock } from '@/hooks/useScrollLock';
import { SPRING_POP } from '@/styles/motion';
import LanguageOptions from '../controls/LanguageOptions';
import ToggleRow from '../controls/ToggleRow';
import { CloseButton, Controls, Drawer, DrawerLink, Links } from './styles';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const HIDDEN = 'circle(0px at calc(100% - 46px) 38px)';
const SHOWN = 'circle(150% at calc(100% - 46px) 38px)';

const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } },
};

const linkVariants = {
  hidden: { opacity: 0, x: 120 },
  visible: { opacity: 1, x: 0, transition: SPRING_POP },
};

const MobileMenu = ({ open, onClose }: MobileMenuProps) => {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { themeMode, toggleTheme } = useAppTheme();
  const drawer = useFocusTrap<HTMLDivElement>(open, onClose);
  useScrollLock(open);

  return (
    <AnimatePresence>
      {open && (
        <Drawer
          ref={drawer}
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.menu')}
          tabIndex={-1}
          initial={{ clipPath: HIDDEN }}
          animate={{ clipPath: SHOWN }}
          exit={{ clipPath: HIDDEN }}
          transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
        >
          <CloseButton
            type="button"
            aria-label={t('nav.menu.close')}
            onClick={onClose}
          >
            <FiX size={24} aria-hidden="true" />
          </CloseButton>

          <Links variants={listVariants} initial="hidden" animate="visible">
            {ALL_LINKS.map(({ href, labelKey }) => {
              const active = pathname.startsWith(href);
              return (
                <DrawerLink key={href} variants={linkVariants} $active={active}>
                  <Link
                    href={href}
                    aria-current={active ? 'page' : undefined}
                    onClick={onClose}
                  >
                    {t(labelKey)}
                  </Link>
                </DrawerLink>
              );
            })}
          </Links>

          <Controls>
            <ToggleRow
              label={t('settings.theme.dark')}
              active={themeMode === 'dark'}
              onToggle={toggleTheme}
            />
            <LanguageOptions />
          </Controls>
        </Drawer>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
