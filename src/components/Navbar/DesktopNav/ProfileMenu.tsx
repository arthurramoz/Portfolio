'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence } from 'motion/react';
import { FiChevronDown } from 'react-icons/fi';
import { useLanguage } from '@/contexts/LanguageContext';
import { PROFILE_MENU } from '@/config/navigation';
import { useDismiss } from '@/hooks/useDismiss';
import { EASE_SMOOTH } from '@/styles/motion';
import ActiveIndicator from './ActiveIndicator';
import {
  Menu,
  MenuAnchor,
  MenuArrow,
  MenuIcon,
  MenuItem,
  MenuName,
  NavToggle,
} from './styles';

const ProfileMenu = () => {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));
  const active = PROFILE_MENU.some(item => item.href === pathname);

  return (
    <MenuAnchor ref={ref}>
      <NavToggle
        type="button"
        $active={active}
        aria-expanded={open}
        onClick={() => setOpen(previous => !previous)}
      >
        {t('nav.profile')}
        <FiChevronDown
          size={14}
          aria-hidden="true"
          style={{ transform: open ? 'rotate(180deg)' : undefined }}
        />
        {active && <ActiveIndicator />}
      </NavToggle>

      <AnimatePresence>
        {open && (
          <Menu
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.18, ease: EASE_SMOOTH }}
          >
            <MenuArrow />
            {PROFILE_MENU.map(({ href, labelKey, icon: Icon }) => {
              const current = pathname === href;
              return (
                <MenuItem
                  key={href}
                  href={href}
                  $active={current}
                  aria-current={current ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  <MenuIcon $active={current}>
                    {Icon && <Icon size={18} aria-hidden="true" />}
                  </MenuIcon>
                  <MenuName>{t(labelKey)}</MenuName>
                </MenuItem>
              );
            })}
          </Menu>
        )}
      </AnimatePresence>
    </MenuAnchor>
  );
};

export default ProfileMenu;
