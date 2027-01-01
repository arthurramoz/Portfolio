'use client';

import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import Pill, { PillRow } from '@/components/Pill';
import { useLanguage } from '@/contexts/LanguageContext';
import { FilterToggle, Group } from './styles';

interface FilterGroupProps {
  label: string;
  options: string[];
  selected: string[];
  onToggle: (value: string | null) => void;
}

const FilterGroup = ({
  label,
  options,
  selected,
  onToggle,
}: FilterGroupProps) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  const renderPill = (value: string | null, text: string, active: boolean) => (
    <Pill
      key={text}
      type="button"
      $active={active}
      aria-pressed={active}
      onClick={() => onToggle(value)}
    >
      {text}
    </Pill>
  );

  return (
    <Group>
      <FilterToggle
        type="button"
        $open={open}
        aria-expanded={open}
        onClick={() => setOpen(previous => !previous)}
      >
        {label}
        <FiChevronDown size={20} aria-hidden="true" />
      </FilterToggle>

      {open && (
        <PillRow>
          {renderPill(null, t('courses.filter.all'), selected.length === 0)}
          {options.map(option =>
            renderPill(option, option, selected.includes(option)),
          )}
        </PillRow>
      )}
    </Group>
  );
};

export default FilterGroup;
