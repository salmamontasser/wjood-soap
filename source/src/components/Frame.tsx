import { motion, useTransform, type MotionValue } from "motion/react";
import type { ReactNode } from "react";

type FrameProps = {
  /** Smoothed scroll position, from 0 (first chapter) to 3 (last chapter). */
  progress: MotionValue<number>;
  /** Which chapter this layer belongs to (0–3). */
  frame: number;
  /** Whether this chapter is the one on screen. */
  active: boolean;
  /** The user prefers reduced motion: just show/hide, no fade or slide. */
  reduced: boolean;
  children: ReactNode;
  className?: string;
  /** Small offset so layers of the same chapter enter one after another. */
  delay?: number;
};

/**
 * A fixed, full-screen layer that fades and slides in as you scroll
 * to its chapter, then fades and slides out as you leave it.
 */
export function Frame({ progress, frame, active, reduced, children, className = "", delay = 0 }: FrameProps) {
  const stops = [frame - 0.38 + delay, frame - 0.12 + delay, frame + 0.08 + delay, frame + 0.31 + delay];
  const opacity = useTransform(progress, stops, [0, 1, 1, 0]);
  const y = useTransform(progress, stops, [26, 0, 0, -22]);

  return (
    <motion.div
      inert={!active}
      className={`pointer-events-none fixed inset-0 ${className}`}
      style={{
        opacity: reduced ? Number(active) : opacity,
        y: reduced ? 0 : y,
        visibility: active ? "visible" : undefined,
      }}
    >
      {children}
    </motion.div>
  );
}
