'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { FiMenu } from 'react-icons/fi';
import { useTheme } from 'styled-components';
import BrandMark from '@/components/BrandMark';
import Flag from '@/components/Flag';
import { findLanguage } from '@/config/languages';
import { CONTACT_PATH, HOME_PATH } from '@/config/navigation';
import { BRAND_NAME } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import DesktopNav from './DesktopNav';
import MobileMenu from './MobileMenu';
import SettingsMenu from './SettingsMenu';
import {
  Actions,
  HamburgerButton,
  NavbarContainer,
  NavCta,
  NavLogo,
} from './styles';

const Navbar = () => {
  const { language, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { colors } = useTheme();
  const { flag, label } = findLanguage(language);

  return (
    <>
      <NavbarContainer>
        <NavLogo href={HOME_PATH} aria-label={BRAND_NAME}>
          <BrandMark size={28} ink={colors.white} dot={colors.primary1} />
        </NavLogo>

        <Actions>
          <DesktopNav />
          <Flag src={flag} alt={label} width={20} />
          <SettingsMenu />
          <NavCta
            href={CONTACT_PATH}
            aria-current={pathname === CONTACT_PATH ? 'page' : undefined}
          >
            {t('nav.cta')}
          </NavCta>
        </Actions>

        <HamburgerButton
          type="button"
          aria-label={t('nav.menu.open')}
          aria-expanded={menuOpen}
          aria-haspopup="dialog"
          onClick={() => setMenuOpen(true)}
        >
          <FiMenu size={22} aria-hidden="true" />
        </HamburgerButton>
      </NavbarContainer>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};

export default Navbar;
