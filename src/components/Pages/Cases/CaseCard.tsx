'use client';

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { FiChevronDown } from 'react-icons/fi';
import { CONTENT_ICONS } from '@/config/icons';
import { useLanguage } from '@/contexts/LanguageContext';
import { EASE_OUT } from '@/styles/motion';
import type { CaseStudy } from '@/types/content';
import CaseStory from './CaseStory';
import {
  Card,
  CaseBody,
  CaseDomain,
  CaseHeader,
  CaseHeaderText,
  CaseIconWrap,
  CaseSubtitle,
  CaseTag,
  CaseTags,
  CaseTitle,
  ExpandButton,
  MetricItem,
  MetricLabel,
  MetricRow,
  MetricValue,
} from './styles';

const MAX_TAGS = 5;

interface CaseCardProps {
  study: CaseStudy;
}

const CaseCard = ({ study }: CaseCardProps) => {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const Icon = CONTENT_ICONS[study.icon];
  const extraTags = study.tags.length - MAX_TAGS;
  const bodyId = `case-${study.id}`;

  return (
    <Card>
      <CaseHeader>
        <CaseIconWrap $accent={study.accentColor}>
          {Icon && <Icon size={22} aria-hidden="true" />}
        </CaseIconWrap>
        <CaseHeaderText>
          <CaseDomain>{t(study.domainKey)}</CaseDomain>
          <CaseTitle>{t(study.titleKey)}</CaseTitle>
          <CaseSubtitle>{t(study.summaryKey)}</CaseSubtitle>
          <CaseTags>
            {study.tags.slice(0, MAX_TAGS).map(tag => (
              <CaseTag key={tag}>{tag}</CaseTag>
            ))}
            {extraTags > 0 && <CaseTag>+{extraTags}</CaseTag>}
          </CaseTags>
        </CaseHeaderText>
      </CaseHeader>

      <MetricRow>
        {study.metrics.map(({ labelKey, valueKey }) => (
          <MetricItem key={labelKey}>
            <MetricLabel>{t(labelKey)}</MetricLabel>
            <MetricValue>{t(valueKey)}</MetricValue>
          </MetricItem>
        ))}
      </MetricRow>

      <AnimatePresence initial={false}>
        {expanded && (
          <CaseBody
            id={bodyId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
          >
            <CaseStory study={study} />
          </CaseBody>
        )}
      </AnimatePresence>

      <ExpandButton
        type="button"
        aria-expanded={expanded}
        aria-controls={expanded ? bodyId : undefined}
        onClick={() => setExpanded(previous => !previous)}
      >
        {t(expanded ? 'cases.btn.collapse' : 'cases.btn.expand')}
        <FiChevronDown
          size={18}
          aria-hidden="true"
          style={{ transform: expanded ? 'rotate(180deg)' : undefined }}
        />
      </ExpandButton>
    </Card>
  );
};

export default CaseCard;
