'use client';

import { useEffect, useState } from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import BrandMark from '@/components/BrandMark';
import { HOME_PATH } from '@/config/navigation';
import { getDaysUntilLaunch } from '@/utils/launch';
import AboutTab from './AboutTab';
import {
  BackLink,
  TabBar,
  TabButton,
  TabContent,
  WipBadge,
  WipSubtitle,
  WipTitle,
  WipWrapper,
} from './styles';

const TABS = ['Portfolio', 'Sobre mim'] as const;

/** Primeira versão do portfólio, guardada como registro (só em português). */
const UnderDevelopment = () => {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>(TABS[0]);
  const [days, setDays] = useState<number | null>(null);

  useEffect(() => setDays(getDaysUntilLaunch(new Date())), []);

  return (
    <WipWrapper lang="pt">
      <BackLink href={HOME_PATH}>
        <FiArrowLeft size={16} aria-hidden="true" />
        Ir para Home
      </BackLink>

      <BrandMark size={72} label="Arthur Ramos" />

      <TabBar>
        {TABS.map(tab => (
          <TabButton
            key={tab}
            type="button"
            $active={activeTab === tab}
            aria-pressed={activeTab === tab}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </TabButton>
        ))}
      </TabBar>

      <TabContent>
        {activeTab === 'Portfolio' ? (
          <>
            <WipBadge>
              {days === null ? 'Calculando…' : `Faltam ${days} dias`}
            </WipBadge>
            <WipTitle>
              O portfolio
              <br />
              está chegando.
            </WipTitle>
            <WipSubtitle>
              Estou construindo meu portfólio com muito cuidado. Em breve você
              vai poder conhecer meus projetos e trajetória.
            </WipSubtitle>
          </>
        ) : (
          <AboutTab />
        )}
      </TabContent>
    </WipWrapper>
  );
};

export default UnderDevelopment;
