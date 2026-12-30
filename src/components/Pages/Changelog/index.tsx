'use client';

import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion } from 'motion/react';
import { FiClock } from 'react-icons/fi';
import ContentState from '@/components/ContentState';
import { PageDescription, PageHeading } from '@/components/Pages/global';
import { useLanguage } from '@/contexts/LanguageContext';
import { versionsQuery } from '@/services/queries';
import { fadeUpItem, staggerContainer } from '@/styles/motion';
import { formatDate, formatElapsed } from '@/utils/format';
import {
  DevTime,
  Entry,
  EntryBadge,
  EntryDate,
  EntryVersion,
  HighlightList,
  PageContainer,
  SidebarColumn,
  TimelineColumn,
} from './styles';

const PROJECT_START = new Date(2026, 0, 14);

const ChangelogPage = () => {
  const { language, t } = useLanguage();
  const query = useQuery(versionsQuery);
  // Depende do dia do visitante: calcula só no navegador
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);

  return (
    <PageContainer>
      <SidebarColumn>
        <PageHeading>{t('changelog.title')}</PageHeading>
        <PageDescription>{t('changelog.description')}</PageDescription>
      </SidebarColumn>

      <TimelineColumn>
        <DevTime>
          <FiClock size={18} aria-hidden="true" />
          {now &&
            t('changelog.devtime').replace(
              '{time}',
              formatElapsed(language, PROJECT_START, now),
            )}
        </DevTime>

        <ContentState query={query} empty={null}>
          {versions => (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
            >
              {versions.map(({ version, date, label, highlights }, index) => {
                const current = index === 0;
                return (
                  <Entry key={version} $current={current} variants={fadeUpItem}>
                    <EntryDate dateTime={date}>
                      {formatDate(language, date)}
                    </EntryDate>
                    <EntryVersion>{version}</EntryVersion>
                    <EntryBadge $active={current}>
                      {current ? t('changelog.current') : label}
                    </EntryBadge>
                    <HighlightList>
                      {(highlights[language] ?? highlights.pt).map(text => (
                        <li key={text}>{text}</li>
                      ))}
                    </HighlightList>
                  </Entry>
                );
              })}
            </motion.div>
          )}
        </ContentState>
      </TimelineColumn>
    </PageContainer>
  );
};

export default ChangelogPage;
