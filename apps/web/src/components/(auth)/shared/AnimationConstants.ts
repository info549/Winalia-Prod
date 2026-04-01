// Consistent animation timing and easing functions for signup flow
export const ANIMATION_DURATION = {
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
} as const;

export const ANIMATION_EASING = {
  default: [0.4, 0, 0.2, 1],
  spring: { type: 'spring', stiffness: 300, damping: 30 },
  bounce: { type: 'spring', stiffness: 400, damping: 10 },
} as const;

export const TRANSITION_CONFIG = {
  fast: { duration: ANIMATION_DURATION.fast, ease: ANIMATION_EASING.default },
  normal: { duration: ANIMATION_DURATION.normal, ease: ANIMATION_EASING.default },
  slow: { duration: ANIMATION_DURATION.slow, ease: ANIMATION_EASING.default },
  spring: ANIMATION_EASING.spring,
  bounce: ANIMATION_EASING.bounce,
} as const;

export const STEP_VARIANTS = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    transition: TRANSITION_CONFIG.normal,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: TRANSITION_CONFIG.normal,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
    transition: TRANSITION_CONFIG.fast,
  }),
} as const;

export const FADE_UP_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      ...TRANSITION_CONFIG.normal,
      delay,
    },
  }),
} as const;

export const SCALE_VARIANTS = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: TRANSITION_CONFIG.spring,
  },
  exit: {
    opacity: 0,
    scale: 0.8,
    transition: TRANSITION_CONFIG.fast,
  },
} as const;
