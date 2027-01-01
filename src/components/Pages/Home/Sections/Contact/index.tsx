'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useQuery } from '@tanstack/react-query';
import { ButtonRow, LiquidAnchor } from '@/components/LiquidButton';
import { PROFILE_LINKS } from '@/config/profile';
import { useLanguage } from '@/contexts/LanguageContext';
import { useStillScene } from '@/hooks/useStillScene';
import { selectShowcaseProjects } from '@/services/projects.service';
import { projectsQuery } from '@/services/queries';
import { getProjectImage } from '@/utils/projects';
import { Actions, Heading, RingTile, Scene, Section } from './styles';
import { useContactRing } from './useContactRing';

const CHANNELS = [
  { label: 'WhatsApp', href: `https://wa.me/${PROFILE_LINKS.whatsapp}` },
  { label: 'Email', href: `mailto:${PROFILE_LINKS.email}` },
  { label: 'GitHub', href: PROFILE_LINKS.github },
  { label: 'LinkedIn', href: PROFILE_LINKS.linkedin },
];

const ContactScene = () => {
  const { t } = useLanguage();
  const still = useStillScene();
  const { data: projects = [] } = useQuery({
    ...projectsQuery,
    select: selectShowcaseProjects,
  });
  const section = useRef<HTMLElement>(null);
  useContactRing(section, !still && projects.length > 0);

  return (
    <Section id="contato" ref={section}>
      <Scene>
        <Heading>
          <p>{t('hero.status')}</p>
          <h2>{t('contact.title')}</h2>
        </Heading>
        {projects.map(project => (
          <RingTile key={project.title} aria-hidden="true" $still={still}>
            <Image
              src={getProjectImage(project) ?? ''}
              alt=""
              fill
              sizes="(max-width: 900px) 40vw, 330px"
              draggable={false}
            />
          </RingTile>
        ))}
      </Scene>

      <Actions>
        <ButtonRow>
          {CHANNELS.map(({ label, href }) => (
            <LiquidAnchor
              key={label}
              href={href}
              target={href.startsWith('https') ? '_blank' : undefined}
              rel="noopener noreferrer"
            >
              {label}
            </LiquidAnchor>
          ))}
        </ButtonRow>
      </Actions>
    </Section>
  );
};

export default ContactScene;
