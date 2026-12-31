'use client';

import { useQuery } from '@tanstack/react-query';
import { ALL_LINKS, CHANGELOG_PATH } from '@/config/navigation';
import { PROFESSIONAL_NAME, PROFILE_LINKS } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import { versionsQuery } from '@/services/queries';
import {
  Bio,
  BottomRow,
  Column,
  Columns,
  Container,
  FooterAnchor,
  FooterLink,
} from './styles';

const SOCIAL = [
  { href: PROFILE_LINKS.github, label: 'GitHub' },
  { href: PROFILE_LINKS.linkedin, label: 'LinkedIn' },
  { href: PROFILE_LINKS.instagram, label: 'Instagram' },
];

const Footer = () => {
  const { t } = useLanguage();
  const { data: versions = [] } = useQuery(versionsQuery);

  return (
    <Container>
      <Columns>
        <Bio>
          <h2>{PROFESSIONAL_NAME}</h2>
          <p>{t('footer.bio')}</p>
        </Bio>

        <Column>
          <h3>{t('footer.navigation')}</h3>
          {ALL_LINKS.map(({ href, labelKey }) => (
            <FooterLink key={href} href={href}>
              {t(labelKey)}
            </FooterLink>
          ))}
        </Column>

        <Column>
          <h3>{t('footer.contact')}</h3>
          <FooterAnchor href={`mailto:${PROFILE_LINKS.email}`}>
            {PROFILE_LINKS.email}
          </FooterAnchor>
          <FooterAnchor href={PROFILE_LINKS.phoneHref}>
            {PROFILE_LINKS.phone}
          </FooterAnchor>
          {SOCIAL.map(({ href, label }) => (
            <FooterAnchor
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {label}
            </FooterAnchor>
          ))}
        </Column>
      </Columns>

      <BottomRow>
        <span>
          © {new Date().getFullYear()} {PROFESSIONAL_NAME}.{' '}
          {t('footer.copyright')}
        </span>
        <FooterLink href={CHANGELOG_PATH}>
          {t('footer.versions')} {versions[0]?.version}
        </FooterLink>
      </BottomRow>
    </Container>
  );
};

export default Footer;
