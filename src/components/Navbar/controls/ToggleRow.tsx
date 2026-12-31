'use client';

import Switch from '@/components/Switch';
import { Row } from './styles';

interface ToggleRowProps {
  label: string;
  active: boolean;
  onToggle: () => void;
}

const ToggleRow = ({ label, active, onToggle }: ToggleRowProps) => (
  <Row type="button" role="switch" aria-checked={active} onClick={onToggle}>
    {label}
    <Switch active={active} />
  </Row>
);

export default ToggleRow;
