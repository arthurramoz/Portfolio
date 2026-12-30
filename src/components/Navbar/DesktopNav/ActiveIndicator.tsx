import { ActiveNavIndicator } from './styles';

/** Fundo do item atual; desliza de um item para o outro ao navegar. */
const ActiveIndicator = () => (
  <ActiveNavIndicator
    layoutId="navbar-indicator"
    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
  />
);

export default ActiveIndicator;
