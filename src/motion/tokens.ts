import type { Transition } from 'framer-motion';

/**
 * Emil Kowalski–inspired restrained, tactile motion curves.
 * Crisp expo-out entrances + damped mechanical springs for 3D flips & dock pills.
 */
export const MOTION_EASE_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const SPRING_TACTILE: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 32,
  mass: 0.9,
};

export const SPRING_CARD_FLIP: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 26,
  mass: 0.95,
};

export const SPRING_DOCK: Transition = {
  type: 'spring',
  stiffness: 420,
  damping: 34,
};

export const REVEAL_VIEWPORT = {
  once: true,
  amount: 0.2 as const,
};
