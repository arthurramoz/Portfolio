'use client';

import PageHeader from '@/components/PageHeader';
import { PageWrapper } from '@/components/Pages/global';
import { PROFILE_LINKS } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import { SPRING_POP } from '@/styles/motion';
import ContactForm from './ContactForm';
import { Channel, Channels, Grid } from './styles';

const Contact = () => {
  const { t } = useLanguage();

  const channels = [
    {
      labelKey: 'contact.email',
      value: PROFILE_LINKS.email,
      href: `mailto:${PROFILE_LINKS.email}`,
    },
    {
      labelKey: 'contact.phone',
      value: PROFILE_LINKS.phone,
      href: PROFILE_LINKS.phoneHref,
    },
    {
      labelKey: 'contact.location',
      value: t('contact.location.value'),
      href: 'https://maps.google.com/?q=São+Paulo,+SP,+Brasil',
      external: true,
    },
  ];

  return (
    <PageWrapper>
      <PageHeader
        title={t('contact.title')}
        description={t('contact.subtitle')}
      />

      <Grid>
        <ContactForm />

        <Channels>
          {channels.map(({ labelKey, value, href, external }, index) => (
            <Channel
              key={labelKey}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, x: 90 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ ...SPRING_POP, delay: index * 0.06 }}
            >
              <span>{t(labelKey)}</span>
              <strong>{value}</strong>
            </Channel>
          ))}
        </Channels>
      </Grid>
    </PageWrapper>
  );
};

export default Contact;
