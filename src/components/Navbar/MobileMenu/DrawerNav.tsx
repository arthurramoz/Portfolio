'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import {
  HOME_PATH,
  HOME_SECTION_IDS,
  HOME_SECTIONS,
  MAIN_LINKS,
  PROFILE_MENU,
} from '@/config/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { useActiveSection } from '@/hooks/useActiveSection';
import DrawerGroup from './DrawerGroup';
import { DrawerLink, MobileNavLink, NavList } from './styles';
import { SubmenuLink } from './SubmenuLink';

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0 },
};

const CONTACT = { href: '/contato', labelKey: 'nav.cta' };

interface DrawerNavProps {
  onNavigate: () => void;
}

const DrawerNav = ({ onNavigate }: DrawerNavProps) => {
  const pathname = usePathname();
  const { t } = useLanguage();
  const isHome = pathname === HOME_PATH;
  const activeSection = useActiveSection(HOME_SECTION_IDS, isHome);

  const renderItem = (key: string, content: ReactNode) => (
    <motion.div key={key} variants={itemVariants}>
      {content}
    </motion.div>
  );

  const renderLink = ({ href, labelKey }: typeof CONTACT) => {
    const active = pathname.startsWith(href);
    return renderItem(
      href,
      <MobileNavLink>
        <DrawerLink
          href={href}
          $active={active}
          aria-current={active ? 'page' : undefined}
          onClick={onNavigate}
        >
          {t(labelKey)}
        </DrawerLink>
      </MobileNavLink>,
    );
  };

  return (
    <NavList variants={listVariants} initial="hidden" animate="visible">
      {renderItem(
        'home',
        <DrawerGroup label={t('nav.home')} active={isHome}>
          {HOME_SECTIONS.map(({ id, labelKey }) => (
            <SubmenuLink
              key={id}
              href={`${HOME_PATH}#${id}`}
              $active={isHome && activeSection === id}
              onClick={onNavigate}
            >
              {t(labelKey)}
            </SubmenuLink>
          ))}
        </DrawerGroup>,
      )}

      {MAIN_LINKS.map(renderLink)}

      {renderItem(
        'profile',
        <DrawerGroup
          label={t('nav.profile')}
          active={PROFILE_MENU.some(item => item.href === pathname)}
        >
          {PROFILE_MENU.map(({ href, labelKey, icon: Icon }) => (
            <SubmenuLink
              key={href}
              href={href}
              $active={pathname === href}
              onClick={onNavigate}
            >
              {Icon && <Icon size={16} aria-hidden="true" />}
              {t(labelKey)}
            </SubmenuLink>
          ))}
        </DrawerGroup>,
      )}

      {renderLink(CONTACT)}
    </NavList>
  );
};

export default DrawerNav;
