'use client';

import { useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import ContentState from '@/components/ContentState';
import SceneSection from '@/components/SceneSection';
import SceneTitle from '@/components/SceneTitle';
import { COMPANIES } from '@/config/timeline';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTrail } from '@/hooks/useTrail';
import { selectOldestFirst } from '@/services/content.service';
import { timelineQuery } from '@/services/queries';
import type { TimelineEntry } from '@/types/content';
import { formatMonthYear } from '@/utils/format';
import { SectionLead } from '../styles';
import {
  Ball,
  Description,
  Entry,
  Meta,
  Rail,
  Stop,
  Trail,
  Year,
} from './styles';

const CareerEntry = ({ entry }: { entry: TimelineEntry }) => {
  const { language, t } = useLanguage();
  const { category, company, year, month, titleKey, descriptionKey } = entry;

  return (
    <Entry>
      <Year>{year}</Year>
      <Rail aria-hidden="true">
        <Stop data-trail-stop="" />
      </Rail>
      <Description>
        <Meta>
          {company && <img src={COMPANIES[company].logo} alt="" height={22} />}
          <span>{t(`timeline.cat.${category}`)}</span>
          {month && <span>{formatMonthYear(language, year, month)}</span>}
        </Meta>
        <h3>{t(titleKey)}</h3>
        <p>{t(descriptionKey)}</p>
      </Description>
    </Entry>
  );
};

const CareerTrail = ({ entries }: { entries: TimelineEntry[] }) => {
  const { motionReduced } = useAccessibility();
  const list = useRef<HTMLOListElement>(null);
  const ball = useRef<HTMLDivElement>(null);
  useTrail(list, ball, !motionReduced);

  return (
    <Trail>
      <ol ref={list}>
        {entries.map(entry => (
          <CareerEntry key={entry.id} entry={entry} />
        ))}
      </ol>
      {!motionReduced && <Ball ref={ball} aria-hidden="true" />}
    </Trail>
  );
};

const Career = () => {
  const { t } = useLanguage();
  const query = useQuery({ ...timelineQuery, select: selectOldestFirst });

  return (
    <SceneSection id="jornada">
      <SceneTitle>{t('timeline.page.title')}</SceneTitle>
      <SectionLead>{t('timeline.page.subtitle')}</SectionLead>
      <ContentState query={query} empty={null}>
        {entries => <CareerTrail entries={entries} />}
      </ContentState>
    </SceneSection>
  );
};

export default Career;
