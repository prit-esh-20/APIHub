import type { Transition, Variants } from "framer-motion";

/**
 * APIHub Motion Language — grounded in the 10 Principles of Animation:
 * 1. Squash & Stretch   -> Subtle tactile button/chip press deformation (non-distorting)
 * 2. Anticipation       -> Brief preparatory compression before execution / reveal
 * 3. Staging the Focus  -> Choreographed reveal hierarchy guiding eye to primary subject
 * 4. Pose to Pose       -> Explicit initial / active / exit states for UI transitions
 * 5. Follow Through     -> Spring settle & trailing secondary element arrival
 * 6. Slow In, Slow Out  -> Bespoke cubic-bezier deceleration curves
 * 7. Moving in Arcs     -> Curved SVG packet paths & orbital hub geometry
 * 8. Secondary Action   -> Reinforcing micro-feedback (status pulse, beam, history log)
 * 9. Snappy Timing      -> Fast 120-180ms controls; 400-650ms hero staging
 * 10. Executed Feedback -> Intentional highlight on completion (200 OK, copied, active stage)
 */

export const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_SNAPPY: [number, number, number, number] = [0.2, 0.8, 0.2, 1];
export const EASE_ARC: [number, number, number, number] = [0.45, 0, 0.55, 1];

export const SPRING_FOLLOW_THROUGH: Transition = {
  type: "spring",
  stiffness: 380,
  damping: 30,
  mass: 0.9,
};

export const SPRING_TACTILE: Transition = {
  type: "spring",
  stiffness: 540,
  damping: 32,
  mass: 0.65,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.16,
} as const;

/** Principle 3 (Staging the Focus) & 6 (Slow In, Slow Out) */
export const stagedContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

/** Principle 4 (Pose to Pose) & 5 (Follow Through) */
export const poseRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.48,
      ease: EASE_OUT_EXPO,
    },
  },
};

/** Principle 8 (Secondary Action): Nested badge/icon trails parent card */
export const secondaryTrailVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      delay: 0.08,
      ease: EASE_OUT_EXPO,
    },
  },
};

/** Principle 1 (Squash & Stretch) + Principle 9 (Snappy Timing) */
export const tactileButtonMotion = {
  whileHover: {
    y: -1,
    scale: 1.015,
    transition: { duration: 0.14, ease: EASE_SNAPPY },
  },
  whileTap: {
    scaleX: 1.022,
    scaleY: 0.96,
    y: 0.5,
    transition: { duration: 0.09, ease: EASE_SNAPPY },
  },
};

/** Subtle card/chip tactile response */
export const tactileChipMotion = {
  whileHover: {
    scale: 1.02,
    transition: { duration: 0.13, ease: EASE_SNAPPY },
  },
  whileTap: {
    scaleX: 1.03,
    scaleY: 0.95,
    transition: { duration: 0.08, ease: EASE_SNAPPY },
  },
};
