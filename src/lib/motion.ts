import type { Transition, Variants } from "framer-motion";

/**
 * 6. Slow In, Slow Out: Architectural cubic-bezier and damped heavy-timber springs.
 * Linear transitions are strictly prohibited across the interface.
 */
export const EASE_ARCHITECTURAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SPRING_HEAVY: Transition = {
  type: "spring",
  stiffness: 280,
  damping: 26,
  mass: 0.9,
};

/**
 * 9. Snappy Timing: Crisp 180ms–250ms micro-interaction physics for tabs, swatches, and wishlist toggles.
 */
export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 460,
  damping: 32,
  mass: 0.65,
};

export const TRANSITION_SNAPPY: Transition = {
  duration: 0.22,
  ease: EASE_ARCHITECTURAL,
};

/**
 * 1. Squash & Stretch: Tactile press deformation on primary CTAs and finish swatch pills.
 */
export const SQUASH_TAP = {
  scaleX: 1.03,
  scaleY: 0.96,
  transition: { duration: 0.09, ease: EASE_ARCHITECTURAL },
};

/**
 * 2. Anticipation / Wind-Up: Micro 80ms pull-back before launching drawers or mega-menus.
 */
export const DRAWER_ANTICIPATION: Variants = {
  hidden: {
    x: "100%",
    opacity: 0.96,
  },
  visible: {
    x: ["100%", "102%", "0%"],
    opacity: 1,
    transition: {
      duration: 0.48,
      times: [0, 0.16, 1],
      ease: EASE_ARCHITECTURAL,
    },
  },
  exit: {
    x: ["0%", "-1.5%", "100%"],
    opacity: 0.94,
    transition: {
      duration: 0.36,
      times: [0, 0.15, 1],
      ease: EASE_ARCHITECTURAL,
    },
  },
};

export const MEGAMENU_ANTICIPATION: Variants = {
  hidden: {
    opacity: 0,
    y: -10,
    scale: 0.98,
  },
  visible: {
    opacity: [0, 0.5, 1],
    y: [-8, -14, 0],
    scale: [0.985, 0.978, 1],
    transition: {
      duration: 0.38,
      times: [0, 0.21, 1],
      ease: EASE_ARCHITECTURAL,
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.985,
    transition: {
      duration: 0.22,
      ease: EASE_ARCHITECTURAL,
    },
  },
};

/**
 * 4. Pose-to-Pose: Sequenced entrance keyframes (mask reveal -> line draw -> photo settle).
 */
export const POSE_MASK_REVEAL: Variants = {
  hidden: { y: "108%", opacity: 0 },
  visible: (delay = 0) => ({
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.72,
      delay,
      ease: EASE_ARCHITECTURAL,
    },
  }),
};

export const POSE_HAIRLINE_DRAW: Variants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: (delay = 0.28) => ({
    scaleX: 1,
    transition: {
      duration: 0.64,
      delay,
      ease: EASE_ARCHITECTURAL,
    },
  }),
};

export const POSE_IMAGE_SETTLE: Variants = {
  hidden: { scale: 1.07, opacity: 0 },
  visible: (delay = 0.36) => ({
    scale: 1,
    opacity: 1,
    transition: {
      duration: 0.95,
      delay,
      ease: EASE_ARCHITECTURAL,
    },
  }),
};

/**
 * 5. Follow-Through: Secondary metadata staggers 40ms behind container / swatch changes.
 */
export const FOLLOW_THROUGH_CONTAINER: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.04,
    },
  },
};

export const FOLLOW_THROUGH_ITEM: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.28,
      ease: EASE_ARCHITECTURAL,
    },
  },
};

/**
 * 7. Moving in Arcs: Independent non-linear x and y curves create curved physical trajectories.
 */
export const ARC_FLOAT_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    x: 24,
    y: 34,
    scale: 0.92,
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    transition: {
      opacity: { duration: 0.22, ease: EASE_ARCHITECTURAL },
      x: { duration: 0.42, ease: [0.12, 0.92, 0.24, 1] },
      y: { type: "spring", stiffness: 290, damping: 24, mass: 0.85 },
      scale: { duration: 0.32, ease: EASE_ARCHITECTURAL },
    },
  },
  exit: {
    opacity: 0,
    x: 18,
    y: -14,
    scale: 0.95,
    transition: {
      opacity: { duration: 0.18, ease: EASE_ARCHITECTURAL },
      x: { duration: 0.26, ease: EASE_ARCHITECTURAL },
      y: { duration: 0.26, ease: [0.45, 0, 0.75, 0.5] },
    },
  },
};
