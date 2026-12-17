import type { Transition, Variants } from 'motion/react';

export const SOVEREIGN_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const sovereignTransition: Transition = {
  duration: 0.42,
  ease: SOVEREIGN_EASE,
};

export const fastTransition: Transition = {
  duration: 0.22,
  ease: SOVEREIGN_EASE,
};

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: SOVEREIGN_EASE },
  },
};

export const drawerVariants: Variants = {
  closed: { opacity: 0, x: '100%' },
  open: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.36, ease: SOVEREIGN_EASE },
  },
};

export const modalBackdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.24 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

export const modalPanelVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 12 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.34, ease: SOVEREIGN_EASE },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    y: 8,
    transition: { duration: 0.2 },
  },
};
