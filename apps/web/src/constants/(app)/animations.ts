/**
 * Static animation variants - all entry animations disabled for instant rendering.
 * Content mounts immediately with full opacity and final position.
 */

type SpringTransition = {
  type: 'spring' | 'tween';
  stiffness: number;
  mass: number;
  damping: number;
  duration?: number;
  ease?: string;
};

type FadeInVariant = {
  hidden: { opacity: number; y: number };
  visible: {
    opacity: number;
    y: number;
    transition: SpringTransition;
  };
};

type CardEntranceVariant = {
  hidden: { opacity: number; y: number; scale: number };
  visible: {
    opacity: number;
    y: number;
    scale: number;
    transition: SpringTransition;
  };
};

type StaggerContainerVariant = {
  hidden: Record<string, never>;
  visible: {
    transition: {
      staggerChildren: number;
      delayChildren?: number;
    };
  };
};

type StaggerItemsVariant = {
  hidden: { opacity: number };
  visible: {
    opacity: number;
    transition: {
      staggerChildren: number;
      delayChildren?: number;
    };
  };
};

type SimpleVariant = {
  initial: Record<string, unknown>;
  animate: Record<string, unknown>;
};

type VariantMap = {
  fadeInUp: (distance?: number) => FadeInVariant;
  cardEntrance: CardEntranceVariant;
  staggerContainer: StaggerContainerVariant;
  staggerItems: (delayFactor?: number) => StaggerItemsVariant;
  pulse: SimpleVariant;
  shimmer: SimpleVariant;
};

// Static transition with no animation duration
const staticTransition: SpringTransition = {
  type: 'tween',
  stiffness: 0,
  mass: 1,
  damping: 1,
  duration: 0,
  ease: 'linear',
};

// All variants now render content instantly at final state
export const variants: VariantMap = {
  fadeInUp: () => ({
    hidden: { opacity: 1, y: 0 },
    visible: {
      opacity: 1,
      y: 0,
      transition: staticTransition,
    },
  }),
  cardEntrance: {
    hidden: { opacity: 1, y: 0, scale: 1 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: staticTransition,
    },
  },
  staggerContainer: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0,
        delayChildren: 0,
      },
    },
  },
  staggerItems: () => ({
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0,
        delayChildren: 0,
      },
    },
  }),
  pulse: {
    initial: { scale: 1 },
    animate: { scale: 1 },
  },
  shimmer: {
    initial: { backgroundPosition: '0% 50%' },
    animate: { backgroundPosition: '0% 50%' },
  },
};

// Hook returns static variants (no motion regardless of user preference)
export const useAccessibleVariants = (): VariantMap => {
  return variants;
};

export default variants;