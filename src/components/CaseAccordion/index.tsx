'use client';

import { useId, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { SPRING_POP } from '@/styles/motion';
import type { CaseStudy } from '@/types/content';
import {
  Case,
  CaseButton,
  CaseHeading,
  Panel,
  Panels,
  PanelsClip,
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
}

const CaseAccordion = ({
  study,
  fromRight = false,
  defaultOpen = false,
}: CaseAccordionProps) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <Case
      initial={{ opacity: 0, x: fromRight ? 90 : -90 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={SPRING_POP}
    >
      <CaseHeading>
        <CaseButton
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(previous => !previous)}
        >
          {t(study.titleKey)}
          <Toggle $open={open} aria-hidden="true" />
        </CaseButton>
      </CaseHeading>

      <PanelsClip id={panelId} $open={open}>
        <Panels>
          {PARTS.map(({ labelKey, textKey }) => (
            <Panel key={labelKey}>
              <h4>{t(labelKey)}</h4>
              <p>{t(study[textKey])}</p>
            </Panel>
          ))}
        </Panels>
      </PanelsClip>
    </Case>
  );
};

export default CaseAccordion;
