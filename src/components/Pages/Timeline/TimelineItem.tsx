'use client';

import { forwardRef } from 'react';
import { CONTENT_ICONS } from '@/config/icons';
import { COMPANIES } from '@/config/timeline';
import { useLanguage } from '@/contexts/LanguageContext';
import { fadeUpItem } from '@/styles/motion';
import type { TimelineEntry } from '@/types/content';
import { formatMonthYear } from '@/utils/format';
import { splitTitle } from '@/utils/timeline';
import {
  Card,
  CardCell,
  CardDescription,
  CardTitle,
  CategoryTag,
  CompanyAccent,
  CompanyTitleLogo,
} from './card.styles';
import { DateCell, DatePill, NodeCell, NodeDot, TimelineRow } from './styles';

interface TimelineItemProps {
  entry: TimelineEntry;
  cardLeft: boolean;
}

/** O ref é usado pela animação de saída do AnimatePresence. */
const TimelineItem = forwardRef<HTMLDivElement, TimelineItemProps>(
  ({ entry, cardLeft }, ref) => {
    const { language, t } = useLanguage();
    const Icon = entry.icon ? CONTENT_ICONS[entry.icon] : undefined;
    const company = entry.company && COMPANIES[entry.company];
    const { main, accent } = splitTitle(t(entry.titleKey));

    return (
      <TimelineRow
        ref={ref}
        layout
        $cardLeft={cardLeft}
        variants={fadeUpItem}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        exit={{ opacity: 0, transition: { duration: 0.2 } }}
      >
        <DateCell $cardLeft={cardLeft}>
          <DatePill>
            {formatMonthYear(language, entry.year, entry.month)}
          </DatePill>
        </DateCell>

        <NodeCell>
          <NodeDot />
        </NodeCell>

        <CardCell $cardLeft={cardLeft}>
          <Card>
            <CategoryTag>
              {Icon && <Icon size={14} aria-hidden="true" />}
              {t(`timeline.cat.${entry.category}`)}
            </CategoryTag>
            <CardTitle>
              {main}
              {accent && (
                <CompanyAccent $company={entry.company}>
                  {company && (
                    <CompanyTitleLogo src={company.logo} alt="" height={18} />
                  )}
                  {accent}
                </CompanyAccent>
              )}
            </CardTitle>
            <CardDescription>{t(entry.descriptionKey)}</CardDescription>
          </Card>
        </CardCell>
      </TimelineRow>
    );
  },
);

TimelineItem.displayName = 'TimelineItem';

export default TimelineItem;
