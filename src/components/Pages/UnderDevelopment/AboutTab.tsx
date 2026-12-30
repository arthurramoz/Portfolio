'use client';

import Image from 'next/image';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { PROFESSIONAL_NAME, PROFILE_LINKS } from '@/config/profile';
import {
  AboutName,
  AboutPhoto,
  SocialLink,
  SocialLinks,
  WipSubtitle,
} from './styles';

const SOCIALS = [
  { label: 'LinkedIn', href: PROFILE_LINKS.linkedin, icon: FaLinkedin },
  { label: 'GitHub', href: PROFILE_LINKS.github, icon: FaGithub },
];

const AboutTab = () => (
  <>
    <AboutPhoto>
      <Image src="/me/6.jpg" alt="" width={180} height={180} />
    </AboutPhoto>
    <AboutName>{PROFESSIONAL_NAME}</AboutName>
    <WipSubtitle>
      Desenvolvedor Front-End, com atuação Full Stack. Em breve mais detalhes
      sobre minha trajetória e projetos.
    </WipSubtitle>
    <SocialLinks>
      {SOCIALS.map(({ label, href, icon: Icon }) => (
        <SocialLink
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
        >
          <Icon size={24} aria-hidden="true" />
        </SocialLink>
      ))}
    </SocialLinks>
  </>
);

export default AboutTab;
