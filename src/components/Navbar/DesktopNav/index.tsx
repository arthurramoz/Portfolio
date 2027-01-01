'use client';

import { usePathname } from 'next/navigation';
import { MAIN_LINKS } from '@/config/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { ActiveNavIndicator, Nav, NavLink } from './styles';

const DesktopNav = () => {
  const pathname = usePathname();
  const { t } = useLanguage();

  return (
    <Nav aria-label={t('nav.menu')}>
      {MAIN_LINKS.map(({ href, labelKey }) => {
        const active = pathname.startsWith(href);
        return (
          <NavLink
            key={href}
            href={href}
            $active={active}
            aria-current={active ? 'page' : undefined}
          >
            {t(labelKey)}
            {active && (
              <ActiveNavIndicator
                layoutId="navbar-indicator"
                transition={{ type: 'spring', stiffness: 350, damping: 26 }}
              />
            )}
          </NavLink>
        );
      })}
    </Nav>
  );
};

export default DesktopNav;
