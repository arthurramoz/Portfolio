'use client';

import { useRef } from 'react';
import { AnimatePresence, useScroll, useSpring } from 'motion/react';
import { FiChevronDown } from 'react-icons/fi';
import type { TimelineEntry } from '@/types/content';
import { SpineBeam, SpineRail, SpineTop, TimelineWrapper } from './styles';
import TimelineItem from './TimelineItem';

interface TimelineTrackProps {
  entries: TimelineEntry[];
}

/** Linha vertical que se preenche conforme a página rola. */
const TimelineTrack = ({ entries }: TimelineTrackProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 60%', 'end 60%'],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <TimelineWrapper ref={ref}>
      <SpineTop>
        <FiChevronDown size={18} aria-hidden="true" />
      </SpineTop>
      <SpineRail />
      <SpineBeam style={{ scaleY: progress }} />

      <AnimatePresence mode="popLayout" initial={false}>
        {entries.map((entry, index) => (
          <TimelineItem
            key={entry.id}
            entry={entry}
            cardLeft={index % 2 === 1}
          />
        ))}
      </AnimatePresence>
    </TimelineWrapper>
  );
};

export default TimelineTrack;
