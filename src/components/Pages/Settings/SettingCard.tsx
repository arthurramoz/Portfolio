'use client';

import type { IconType } from 'react-icons';
import { FiArrowRight } from 'react-icons/fi';
import Switch from '@/components/Switch';
import {
  CardAnchor,
  CardButton,
  CardDescription,
  CardIcon,
  CardText,
  CardTitle,
} from './styles';

interface SettingInfoProps {
  icon: IconType;
  title: string;
  description: string;
}

export const SettingInfo = ({
  icon: Icon,
  title,
  description,
}: SettingInfoProps) => (
  <>
    <CardIcon>
      <Icon size={20} aria-hidden="true" />
    </CardIcon>
    <CardText>
      <CardTitle>{title}</CardTitle>
      <CardDescription>{description}</CardDescription>
    </CardText>
  </>
);

interface ToggleCardProps extends SettingInfoProps {
  active: boolean;
  onToggle: () => void;
}

export const ToggleCard = ({ active, onToggle, ...info }: ToggleCardProps) => (
  <CardButton
    type="button"
    role="switch"
    aria-checked={active}
    aria-label={info.title}
    onClick={onToggle}
  >
    <SettingInfo {...info} />
    <Switch active={active} />
  </CardButton>
);

interface LinkCardProps extends SettingInfoProps {
  href: string;
}

export const LinkCard = ({ href, ...info }: LinkCardProps) => (
  <CardAnchor href={href}>
    <SettingInfo {...info} />
    <FiArrowRight size={18} aria-hidden="true" />
  </CardAnchor>
);
