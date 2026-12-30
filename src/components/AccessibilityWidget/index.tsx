'use client';

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import type { IconType } from 'react-icons';
import { FiPauseCircle, FiType } from 'react-icons/fi';
import { MdAccessibilityNew } from 'react-icons/md';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useDismiss } from '@/hooks/useDismiss';
import { EASE_SMOOTH } from '@/styles/motion';
import {
  Fab,
  OptionDesc,
  OptionIcon,
  OptionLabel,
  OptionRow,
  OptionText,
  Panel,
  PanelTitle,
} from './styles';

interface OptionProps {
  icon: IconType;
  label: string;
  description: string;
  active: boolean;
  onToggle: () => void;
}

const Option = ({
  icon: Icon,
  label,
  description,
  active,
  onToggle,
}: OptionProps) => (
  <OptionRow
    type="button"
    role="switch"
    aria-checked={active}
    $active={active}
    onClick={onToggle}
  >
    <OptionIcon $active={active}>
      <Icon size={18} aria-hidden="true" />
    </OptionIcon>
    <OptionText>
      <OptionLabel>{label}</OptionLabel>
      <OptionDesc>{description}</OptionDesc>
    </OptionText>
  </OptionRow>
);

const AccessibilityWidget = () => {
  const [open, setOpen] = useState(false);
  const accessibility = useAccessibility();
  const { t } = useLanguage();
  const ref = useDismiss<HTMLDivElement>(open, () => setOpen(false));

  return (
    <div ref={ref}>
      <Fab
        id="a11y-widget-trigger"
        type="button"
        aria-label={t('a11y.title')}
        aria-expanded={open}
        onClick={() => setOpen(previous => !previous)}
      >
        <MdAccessibilityNew size={22} aria-hidden="true" />
      </Fab>

      <AnimatePresence>
        {open && (
          <Panel
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: EASE_SMOOTH }}
          >
            <PanelTitle>{t('a11y.title')}</PanelTitle>
            <Option
              icon={FiType}
              label={t('a11y.largeText')}
              description={t('a11y.largeText.desc')}
              active={accessibility.largeText}
              onToggle={accessibility.toggleLargeText}
            />
            <Option
              icon={FiPauseCircle}
              label={t('a11y.reduceMotion')}
              description={t('a11y.reduceMotion.desc')}
              active={accessibility.reduceAnimations}
              onToggle={accessibility.toggleReduceAnimations}
            />
          </Panel>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AccessibilityWidget;
