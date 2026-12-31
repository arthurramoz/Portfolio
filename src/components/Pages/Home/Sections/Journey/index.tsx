'use client';

import { useMemo, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLanguage } from '@/contexts/LanguageContext';
import { useStillScene } from '@/hooks/useStillScene';
import { getJourneyLength } from '@/libs/journey/path';
import { selectOldestFirst } from '@/services/content.service';
import { timelineQuery } from '@/services/queries';
import {
  Ball,
  Flood,
  Stage,
  Step,
  Steps,
  Title,
  TitleDot,
  Track,
} from './styles';
import { useJourney } from './useJourney';

const Journey = () => {
  const { t } = useLanguage();
  const still = useStillScene();
  const { data: entries = [] } = useQuery({
    ...timelineQuery,
    select: selectOldestFirst,
  });

  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const steps = useRef<HTMLOListElement>(null);
  const ball = useRef<HTMLDivElement>(null);
  const flood = useRef<HTMLDivElement>(null);
  const refs = useMemo(() => ({ track, stage, dot, steps, ball, flood }), []);
  useJourney(refs, !still && entries.length > 0);

  if (entries.length === 0) return null;

  return (
    <Track
      id="jornada"
      ref={track}
      $still={still}
      $length={getJourneyLength(entries.length)}
    >
      <Stage ref={stage} $still={still}>
        <Title $still={still}>
          {t('timeline.page.title')}
          <TitleDot ref={dot} aria-hidden="true" $still={still} />
        </Title>

        <Steps ref={steps} $still={still}>
          {entries.map(({ id, year, titleKey, descriptionKey }, index) => (
            <Step key={id} $still={still} $index={index}>
              <strong>{year}</strong>
              <h3>{t(titleKey)}</h3>
              <p>{t(descriptionKey)}</p>
            </Step>
          ))}
        </Steps>

        {!still && (
          <>
            <Ball ref={ball} />
            <Flood ref={flood} />
          </>
        )}
      </Stage>
    </Track>
  );
};

export default Journey;
