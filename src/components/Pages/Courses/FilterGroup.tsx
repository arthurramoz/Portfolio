'use client';

import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { useLanguage } from '@/contexts/LanguageContext';
import { FilterChip, FilterLabel, FiltersRow, Group } from './styles';

interface FilterGroupProps {
  label: string;
  options: string[];
  selected: string[];
  /** `null` limpa a seleção. */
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

  const renderChip = (value: string | null, text: string, active: boolean) => (
    <FilterChip
      key={text}
      type="button"
      $active={active}
      aria-pressed={active}
      onClick={() => onToggle(value)}
    >
      {text}
    </FilterChip>
  );

  return (
    <Group>
      <FilterLabel
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(previous => !previous)}
      >
        {label}
        <FiChevronDown
          size={16}
          aria-hidden="true"
          style={{ transform: open ? 'rotate(180deg)' : undefined }}
        />
      </FilterLabel>

      {open && (
        <FiltersRow>
          {renderChip(null, t('courses.filter.all'), selected.length === 0)}
          {options.map(option =>
            renderChip(option, option, selected.includes(option)),
          )}
        </FiltersRow>
      )}
    </Group>
  );
};

export default FilterGroup;
