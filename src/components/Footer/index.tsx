'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  FiGithub,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiPhone,
} from 'react-icons/fi';
import { LuCopyright } from 'react-icons/lu';
import {
  HOME_PATH,
  MAIN_LINKS,
  PROFILE_MENU,
  type NavItem,
} from '@/config/navigation';
import { PROFESSIONAL_NAME, PROFILE_LINKS } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import { versionsQuery } from '@/services/queries';
import { formatDate } from '@/utils/format';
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
  FooterToggle,
  SocialLink,
  SocialRow,
  VersionDate,
  VersionItem,
  VersionList,
  VersionTag,
} from './styles';

const SOCIAL = [
  { href: PROFILE_LINKS.github, label: 'GitHub', icon: FiGithub },
  { href: PROFILE_LINKS.linkedin, label: 'LinkedIn', icon: FiLinkedin },
  { href: PROFILE_LINKS.instagram, label: 'Instagram', icon: FiInstagram },
];

const RECENT_VERSIONS = 4;

const Footer = () => {
  const { language, t } = useLanguage();
  const { data: versions = [] } = useQuery(versionsQuery);
  const [profileOpen, setProfileOpen] = useState(false);

  const renderLink = ({ href, labelKey }: NavItem) => (
    <FooterLink key={href} href={href}>
      {t(labelKey)}
    </FooterLink>
  );

  return (
    <FooterContainer>
      <FooterContent>
        <FooterBrand>
          <BrandName>{PROFESSIONAL_NAME}</BrandName>
          <BrandDescription>{t('footer.bio')}</BrandDescription>
          <SocialRow>
            {SOCIAL.map(({ href, label, icon: Icon }) => (
              <SocialLink
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                <Icon size={18} aria-hidden="true" />
              </SocialLink>
            ))}
          </SocialRow>
        </FooterBrand>

        <FooterColumn>
          <ColumnTitle>{t('footer.navigation')}</ColumnTitle>
          {renderLink({ href: HOME_PATH, labelKey: 'nav.home' })}
          {MAIN_LINKS.map(renderLink)}
          <FooterToggle
            type="button"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen(previous => !previous)}
          >
            {t('nav.profile')} {profileOpen ? '−' : '+'}
          </FooterToggle>
          {profileOpen && PROFILE_MENU.map(renderLink)}
          {renderLink({ href: '/contato', labelKey: 'nav.cta' })}
        </FooterColumn>

        <FooterColumn>
          <ColumnTitle>{t('footer.contact')}</ColumnTitle>
          <ContactItem href={`mailto:${PROFILE_LINKS.email}`}>
            <FiMail size={15} aria-hidden="true" />
            {PROFILE_LINKS.email}
          </ContactItem>
          <ContactItem href={PROFILE_LINKS.phoneHref}>
            <FiPhone size={15} aria-hidden="true" />
            {PROFILE_LINKS.phone}
          </ContactItem>
        </FooterColumn>

        <FooterColumn>
          <ColumnTitle>{t('footer.versions')}</ColumnTitle>
          <VersionList>
            {versions.slice(0, RECENT_VERSIONS).map((entry, index) => (
              <VersionItem key={entry.version}>
                <span>{entry.version}</span>
                <VersionTag $active={index === 0}>{entry.label}</VersionTag>
                <VersionDate>{formatDate(language, entry.date)}</VersionDate>
              </VersionItem>
            ))}
          </VersionList>
          {renderLink({
            href: '/changelog',
            labelKey: 'footer.changelog.viewAll',
          })}
        </FooterColumn>
      </FooterContent>

      <Divider />

      <BottomRow>
        <LuCopyright size={14} aria-hidden="true" />
        <span>
          {new Date().getFullYear()} {PROFESSIONAL_NAME}.{' '}
          {t('footer.copyright')}
        </span>
      </BottomRow>
    </FooterContainer>
  );
};

export default Footer;
