export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_SMOOTH = [0.25, 0.1, 0.25, 1] as const;

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export const fadeUpItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_SMOOTH },
  },
};

export const SPRING_POP = {
  type: 'spring',
  bounce: 0.42,
  duration: 0.8,
} as const;

export const CSS_SPRING = 'cubic-bezier(0.34, 1.56, 0.64, 1)';
export const CSS_OUT = 'cubic-bezier(0.16, 1, 0.3, 1)';
