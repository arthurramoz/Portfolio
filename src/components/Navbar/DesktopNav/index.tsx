'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { HOME_PATH, MAIN_LINKS } from '@/config/navigation';
import ActiveIndicator from './ActiveIndicator';
import ProfileMenu from './ProfileMenu';
import { LinkGroup, Nav, NavLink } from './styles';

interface NavEntryProps {
  href: string;
  active: boolean;
  children: ReactNode;
}

const NavEntry = ({ href, active, children }: NavEntryProps) => (
  <NavLink
    href={href}
    $active={active}
    aria-current={active ? 'page' : undefined}
  >
    {children}
    {active && <ActiveIndicator />}
  </NavLink>
);

const DesktopNav = () => {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <Nav>
      <LinkGroup>
        <NavEntry href={HOME_PATH} active={pathname === HOME_PATH}>
          {t('nav.home')}
        </NavEntry>
        {MAIN_LINKS.map(({ href, labelKey }) => (
          <NavEntry key={href} href={href} active={pathname.startsWith(href)}>
            {t(labelKey)}
          </NavEntry>
        ))}
        <ProfileMenu />
      </LinkGroup>
    </Nav>
  );
};

export default DesktopNav;
