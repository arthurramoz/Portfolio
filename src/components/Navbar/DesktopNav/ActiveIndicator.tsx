import { ActiveNavIndicator } from './styles';

const ActiveIndicator = () => (
  <ActiveNavIndicator
    layoutId="navbar-indicator"
    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
  />
);

export default ActiveIndicator;
