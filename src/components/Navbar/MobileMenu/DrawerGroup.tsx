'use client';

import { useState, type ReactNode } from 'react';
import { AnimatePresence } from 'motion/react';
import { FiChevronDown } from 'react-icons/fi';
import { DrawerToggle, MobileNavLink, MobileSubmenuContainer } from './styles';

interface DrawerGroupProps {
  label: string;
  active: boolean;
  children: ReactNode;
}

/** Item do menu que abre uma lista de links. */
const DrawerGroup = ({ label, active, children }: DrawerGroupProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <MobileNavLink>
        <DrawerToggle
          type="button"
          $active={active}
          aria-expanded={open}
          onClick={() => setOpen(previous => !previous)}
        >
          {label}
          <FiChevronDown
            size={20}
            aria-hidden="true"
            style={{ transform: open ? 'rotate(180deg)' : undefined }}
          />
        </DrawerToggle>
      </MobileNavLink>

      <AnimatePresence>
        {open && (
          <MobileSubmenuContainer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {children}
          </MobileSubmenuContainer>
        )}
      </AnimatePresence>
    </>
  );
};

export default DrawerGroup;
