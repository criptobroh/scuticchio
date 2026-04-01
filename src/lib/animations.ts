import { Variants, Transition } from "framer-motion";

// Base transition settings
export const transition = {
  default: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] } as Transition,
  fast: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] } as Transition,
  slow: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] } as Transition,
  spring: { type: "spring", stiffness: 300, damping: 30 } as Transition,
};

// Fade variants
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: transition.default,
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transition.default,
  },
};

export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transition.default,
  },
};

// Scale variants
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: transition.default,
  },
};

export const scaleUp: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: transition.slow,
  },
};

// Slide variants
export const slideFromLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: transition.default,
  },
};

export const slideFromRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: transition.default,
  },
};

// Stagger container
export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

export const staggerContainerSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

// Stagger item
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transition.default,
  },
};

// Hero animations
export const heroTitle: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
};

export const heroSubtitle: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] },
  },
};

// Card hover effect
export const cardHover = {
  rest: {
    scale: 1,
    boxShadow: "0 0 0 rgba(168, 85, 247, 0)",
  },
  hover: {
    scale: 1.02,
    boxShadow: "0 20px 40px rgba(168, 85, 247, 0.2)",
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

// Image zoom on hover
export const imageZoom = {
  rest: { scale: 1 },
  hover: {
    scale: 1.05,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

// Button press effect
export const buttonPress = {
  rest: { scale: 1 },
  pressed: { scale: 0.97 },
  hover: { scale: 1.03 },
};

// Play button pulse
export const playButtonPulse: Variants = {
  animate: {
    scale: [1, 1.1, 1],
    opacity: [1, 0.8, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      repeatType: "loop",
    },
  },
};

// Glow effect
export const glowPulse: Variants = {
  animate: {
    filter: [
      "drop-shadow(0 0 20px rgba(168, 85, 247, 0.3))",
      "drop-shadow(0 0 40px rgba(168, 85, 247, 0.6))",
      "drop-shadow(0 0 20px rgba(168, 85, 247, 0.3))",
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      repeatType: "loop",
    },
  },
};

// Page transition
export const pageTransition: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.3, ease: "easeIn" },
  },
};

// Viewport settings for scroll animations
export const viewportSettings = {
  once: true,
  amount: 0.2,
  margin: "-100px",
};

// Reduced motion alternatives
export const reducedMotionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.01 } },
};
