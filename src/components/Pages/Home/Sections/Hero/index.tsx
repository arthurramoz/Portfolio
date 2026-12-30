'use client';

import { useState } from 'react';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import ResumeModal from '@/components/ResumeModal';
import { PROFESSIONAL_NAME } from '@/config/profile';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  Actions,
  PrimaryButton,
  ResumeButton,
  SecondaryButton,
} from './actions.styles';
import HeroFacts from './HeroFacts';
import InteractiveOrb from './InteractiveOrb';
import {
  Availability,
  Content,
  Description,
  Greeting,
  InfoBlock,
  Name,
  Section,
  StatusDot,
  TextBlock,
} from './styles';

const Hero = () => {
  const { t } = useLanguage();
  const { motionReduced } = useAccessibility();
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <Section id="home">
      {!motionReduced && <InteractiveOrb />}
      <Content>
        <TextBlock>
          <Greeting>{t('hero.greeting')}</Greeting>
          <Name>{PROFESSIONAL_NAME}</Name>

          <InfoBlock>
            <Description>{t('hero.description')}</Description>

            <Availability>
              <StatusDot aria-hidden="true" />
              {t('hero.status')}
            </Availability>

            <Actions>
              <PrimaryButton href="/contato">
                {t('hero.btn.primary')}
                <FiArrowRight size={18} aria-hidden="true" />
              </PrimaryButton>

              <SecondaryButton href="/cases">
                {t('hero.btn.secondary')}
              </SecondaryButton>

              <ResumeButton
                type="button"
                aria-haspopup="dialog"
                aria-expanded={resumeOpen}
                onClick={() => setResumeOpen(true)}
              >
                <FiDownload size={16} aria-hidden="true" />
                {t('hero.btn.resume')}
              </ResumeButton>
            </Actions>

            <HeroFacts />
          </InfoBlock>
        </TextBlock>
      </Content>

      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </Section>
  );
};

export default Hero;
