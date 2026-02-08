/**
 * Framer Motion variant library – Pixion-style premium cinematic motion
 * Layered depth, glass reveals, organic spring-based movement
 */

export const ease = [0.22, 1, 0.36, 1]; // easeOutExpo
export const smoothSpring = { type: 'spring', stiffness: 100, damping: 20, mass: 0.8 };

export const fadeUp = {
  hidden: { opacity: 0, y: 40, filter: 'blur(4px)' },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, delay: i * 0.1, ease },
  }),
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: (i = 0) => ({
    opacity: 1,
    transition: { duration: 0.6, delay: i * 0.1, ease },
  }),
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.88, filter: 'blur(6px)' },
  visible: (i = 0) => ({
    opacity: 1,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.7, delay: i * 0.1, ease },
  }),
};

export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

export const slideFromLeft = {
  hidden: { opacity: 0, x: -60, filter: 'blur(4px)' },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, delay: i * 0.1, ease },
  }),
};

export const slideFromRight = {
  hidden: { opacity: 0, x: 60, filter: 'blur(4px)' },
  visible: (i = 0) => ({
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.8, delay: i * 0.1, ease },
  }),
};

export const glowReveal = {
  hidden: { opacity: 0, filter: 'blur(12px)', scale: 0.95 },
  visible: (i = 0) => ({
    opacity: 1,
    filter: 'blur(0px)',
    scale: 1,
    transition: { duration: 0.9, delay: i * 0.12, ease },
  }),
};

export const depthPush = {
  hidden: { opacity: 0, z: -100, scale: 0.9, filter: 'blur(6px)' },
  visible: (i = 0) => ({
    opacity: 1,
    z: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.8, delay: i * 0.1, ease },
  }),
};

export const cardHover = {
  rest: { scale: 1, y: 0 },
  hover: { scale: 1.02, y: -4, transition: smoothSpring },
};
