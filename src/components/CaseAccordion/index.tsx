'use client';

import { useId, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { SPRING_POP } from '@/styles/motion';
import type { CaseStudy } from '@/types/content';
import {
  Body,
  Case,
  CaseButton,
  CaseHeading,
  Clip,
  Domain,
  Metrics,
  Panel,
  Panels,
  Summary,
  Technologies,
  Toggle,
} from './styles';

const PARTS = [
  { labelKey: 'cases.section.problem', textKey: 'problemKey' },
  { labelKey: 'cases.section.approach', textKey: 'approachKey' },
  { labelKey: 'cases.section.result', textKey: 'resultKey' },
] as const;

interface CaseAccordionProps {
  study: CaseStudy;
  fromRight?: boolean;
  defaultOpen?: boolean;
  detailed?: boolean;
}

const CaseAccordion = ({
  study,
  fromRight = false,
  defaultOpen = false,
  detailed = false,
}: CaseAccordionProps) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();
  const PartTitle = detailed ? 'h3' : 'h4';

  return (
    <Case
      initial={{ opacity: 0, x: fromRight ? 90 : -90 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={SPRING_POP}
    >
      <CaseHeading as={detailed ? 'h2' : 'h3'}>
        <CaseButton
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(previous => !previous)}
        >
          <span>
            {detailed && <Domain>{t(study.domainKey)}</Domain>}
            {t(study.titleKey)}
          </span>
          <Toggle $open={open} aria-hidden="true" />
        </CaseButton>
      </CaseHeading>

      <Clip id={panelId} $open={open}>
        <Body>
          {detailed && (
            <Summary>
              <p>{t(study.summaryKey)}</p>
              <Metrics>
                {study.metrics.map(({ labelKey, valueKey }) => (
                  <div key={labelKey}>
                    <dt>{t(labelKey)}</dt>
                    <dd>{t(valueKey)}</dd>
                  </div>
                ))}
              </Metrics>
            </Summary>
          )}
          <Panels>
            {PARTS.map(({ labelKey, textKey }) => (
              <Panel key={labelKey}>
                <PartTitle>{t(labelKey)}</PartTitle>
                <p>{t(study[textKey])}</p>
              </Panel>
            ))}
          </Panels>
          {detailed && (
            <Technologies>
              {study.tags.map(tag => (
                <li key={tag}>{tag}</li>
              ))}
            </Technologies>
          )}
        </Body>
      </Clip>
    </Case>
  );
};

export default CaseAccordion;
