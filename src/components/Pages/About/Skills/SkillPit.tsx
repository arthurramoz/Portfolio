'use client';

import { useMemo, useRef } from 'react';
import { SKILL_ICONS } from '@/config/icons';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { useBallPit } from '@/hooks/useBallPit';
import type { SkillRow } from '@/types/content';
import { Ball, GROUP_TONES, Pit } from './styles';

const SkillPit = ({ rows }: { rows: SkillRow[] }) => {
  const { motionReduced } = useAccessibility();
  const pit = useRef<HTMLDivElement>(null);
  const skills = useMemo(
    () =>
      rows.flatMap((row, index) =>
        row.skills.map(skill => ({ ...skill, tone: GROUP_TONES[index] })),
      ),
    [rows],
  );
  useBallPit(
    pit,
    skills.map(({ level }) => level),
    !motionReduced,
  );

  return (
    <Pit ref={pit} aria-hidden="true" $still={motionReduced}>
      {skills.map(({ name, icon, level, tone }) => {
        const Icon = SKILL_ICONS[icon];
        return (
          <Ball
            key={name}
            data-pit-ball=""
            $tone={tone}
            $level={level}
            $still={motionReduced}
          >
            {Icon && <Icon />}
            <span>{name}</span>
          </Ball>
        );
      })}
    </Pit>
  );
};

export default SkillPit;
