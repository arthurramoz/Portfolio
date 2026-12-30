'use client';

import { useState } from 'react';
import { FiMenu } from 'react-icons/fi';
import BrandMark from '@/components/BrandMark';
import Flag from '@/components/Flag';
import { findLanguage } from '@/config/languages';
import { HOME_PATH } from '@/config/navigation';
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
  const { flag, label } = findLanguage(language);

  return (
    <>
      <NavbarContainer>
        <NavLogo href={HOME_PATH} aria-label={BRAND_NAME}>
          <BrandMark size={34} />
        </NavLogo>

        <DesktopNav />

        <Actions>
          <Flag src={flag} alt={label} width={20} />
          <SettingsMenu />
          <NavCta href="/contato">{t('nav.cta')}</NavCta>
          <HamburgerButton
            type="button"
            aria-label={t('nav.menu.open')}
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            onClick={() => setMenuOpen(true)}
          >
            <FiMenu size={20} aria-hidden="true" />
          </HamburgerButton>
        </Actions>
      </NavbarContainer>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
};

export default Navbar;
