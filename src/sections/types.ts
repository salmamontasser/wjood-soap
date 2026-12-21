import type { MotionValue } from "motion/react";

/** What every chapter section needs to animate its layers. */
export type SectionProps = {
  /** Smoothed scroll position, 0 → 3. */
  progress: MotionValue<number>;
  /** Index of the chapter on screen. */
  chapter: number;
  /** The user prefers reduced motion. */
  reduced: boolean;
  isMobile: boolean;
};
