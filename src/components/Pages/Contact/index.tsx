'use client';

import type { IconType } from 'react-icons';
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { PageDescription, PageHeading } from '@/components/Pages/global';
import { PROFILE_LINKS } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import ContactForm from './ContactForm';
import {
  ContactGrid,
  ContactInfo,
  ContactPage,
  ContactWatermark,
  InfoCard,
  InfoCardContent,
  InfoCardIcon,
  InfoCardLabel,
  InfoCardsWrapper,
  InfoCardValue,
} from './styles';

interface ContactChannel {
  icon: IconType;
  labelKey: string;
  value: string;
  href: string;
  external?: boolean;
}

const Contact = () => {
  const { t } = useLanguage();

  const channels: ContactChannel[] = [
    {
      icon: FiMail,
      labelKey: 'contact.email',
      value: PROFILE_LINKS.email,
      href: `mailto:${PROFILE_LINKS.email}`,
    },
    {
      icon: FiPhone,
      labelKey: 'contact.phone',
      value: PROFILE_LINKS.phone,
      href: PROFILE_LINKS.phoneHref,
    },
    {
      icon: FiMapPin,
      labelKey: 'contact.location',
      value: t('contact.location.value'),
      href: 'https://maps.google.com/?q=São+Paulo,+SP,+Brasil',
      external: true,
    },
  ];

  return (
    <ContactPage>
      <ContactWatermark aria-hidden="true">
        {t('contact.watermark')}
      </ContactWatermark>

      <ContactGrid>
        <ContactInfo>
          <PageHeading>{t('contact.title')}</PageHeading>
          <PageDescription>{t('contact.subtitle')}</PageDescription>

          <InfoCardsWrapper>
            {channels.map(({ icon: Icon, labelKey, value, href, external }) => (
              <InfoCard
                key={labelKey}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
              >
                <InfoCardIcon>
                  <Icon size={22} aria-hidden="true" />
                </InfoCardIcon>
                <InfoCardContent>
                  <InfoCardLabel>{t(labelKey)}</InfoCardLabel>
                  <InfoCardValue>{value}</InfoCardValue>
                </InfoCardContent>
                <FiArrowUpRight size={18} aria-hidden="true" />
              </InfoCard>
            ))}
          </InfoCardsWrapper>
        </ContactInfo>

        <ContactForm />
      </ContactGrid>
    </ContactPage>
  );
};

export default Contact;
