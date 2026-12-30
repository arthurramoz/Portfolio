'use client';

import { buttonRoleProps } from '@/utils/a11y';

import Link from 'next/link';
import { useState } from 'react';
import { PROFESSIONAL_NAME } from '@/config/profile';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  FiGithub,
  FiLinkedin,
  FiInstagram,
  FiMail,
  FiPhone,
} from 'react-icons/fi';
import { LuCopyright } from 'react-icons/lu';
import { useLanguage } from '@/contexts/LanguageContext';
import { VERSION_HISTORY, CURRENT_VERSION } from '@/config/versions';
import {
  BottomRow,
  BrandDescription,
  BrandName,
  ColumnTitle,
  ContactItem,
  Divider,
  FooterBrand,
  FooterColumn,
  FooterContainer,
  FooterContent,
  FooterLink,
  FooterSubLabel,
  SocialLink,
  SocialRow,
  VersionDate,
  VersionItem,
  VersionList,
  VersionTag,
} from './styles';

const Footer = () => {
  const router = useRouter();
  const { t } = useLanguage();
  const [aboutOpen, setAboutOpen] = useState(false);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      router.push('/home');
    }
  };

  return (
    <FooterContainer>
      <FooterContent>
        <FooterBrand>
          <BrandName>{PROFESSIONAL_NAME}</BrandName>
          <BrandDescription>{t('footer.bio')}</BrandDescription>
          <SocialRow>
            <SocialLink
              href="https://github.com/arthurramoz"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FiGithub size={18} aria-hidden="true" />
            </SocialLink>
            <SocialLink
              href="https://www.linkedin.com/in/arthur-moreira-ramos/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={18} aria-hidden="true" />
            </SocialLink>
            <SocialLink
              href="https://www.instagram.com/arthurmoreira.7/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FiInstagram size={18} aria-hidden="true" />
            </SocialLink>
          </SocialRow>
        </FooterBrand>

        <FooterColumn>
          <ColumnTitle>{t('footer.navigation')}</ColumnTitle>
          <FooterLink type="button" onClick={() => handleScrollTo('home')}>
            {t('nav.home')}
          </FooterLink>

          <FooterLink as={Link} href="/projetos">
            {t('nav.projects')}
          </FooterLink>

          <FooterLink as={Link} href="/jornada">
            {t('nav.timeline' as Parameters<typeof t>[0])}
          </FooterLink>

          <FooterLink as={Link} href="/cases">
            {t('nav.cases' as Parameters<typeof t>[0])}
          </FooterLink>

          <FooterSubLabel
            {...buttonRoleProps(() => setAboutOpen(prev => !prev))}
            aria-expanded={aboutOpen}
            style={{ cursor: 'pointer' }}
          >
            {t('nav.profile' as Parameters<typeof t>[0])} {aboutOpen ? '−' : '+'}
          </FooterSubLabel>

          <AnimatePresence>
            {aboutOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                style={{
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '16px',
                }}
              >
                <FooterLink as={Link} href="/skills">
                  {t('nav.skills' as Parameters<typeof t>[0])}
                </FooterLink>
                <FooterLink as={Link} href="/cursos">
                  {t('nav.courses')}
                </FooterLink>
              </motion.div>
            )}
          </AnimatePresence>

          <FooterLink as={Link} href="/contato">
            {t('nav.cta')}
          </FooterLink>
        </FooterColumn>

        <FooterColumn>
          <ColumnTitle>{t('footer.contact')}</ColumnTitle>
          <ContactItem>
            <FiMail size={15} aria-hidden="true" />
            arthurmoreiraramosdev@gmail.com
          </ContactItem>
          <ContactItem>
            <FiPhone size={15} aria-hidden="true" />
            (11) 94100-6962
          </ContactItem>
        </FooterColumn>

        <FooterColumn>
          <ColumnTitle>{t('footer.versions')}</ColumnTitle>
          <VersionList>
            {VERSION_HISTORY.slice(0, 4).map(entry => (
              <VersionItem key={entry.version}>
                <span>{entry.version}</span>
                <VersionTag $active={entry.version === CURRENT_VERSION}>
                  {entry.label}
                </VersionTag>
                <VersionDate>{entry.date}</VersionDate>
              </VersionItem>
            ))}
          </VersionList>
          <FooterLink as={Link} href="/changelog">
            {t('footer.changelog.viewAll')}
          </FooterLink>
        </FooterColumn>
      </FooterContent>

      <Divider />

      <BottomRow>
        <LuCopyright size={14} />
        <span>
          {new Date().getFullYear()} {PROFESSIONAL_NAME}. {t('footer.copyright')}
        </span>
      </BottomRow>
    </FooterContainer>
  );
};

export default Footer;
