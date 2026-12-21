import { motion, useTransform, type MotionValue } from "motion/react";
import { useState, type CSSProperties } from "react";
import soap from "../assets/soap.png";
import { colors, text } from "../content";

// Where the soap sits in each chapter (0–3).
const desktop = { x: [0, 23, -22, 0], y: [5, 4, 5, 2], scale: [1, 0.8, 1.1, 0.9] };
const mobile = { x: [0, 0, 0, 0], y: [0, 12, 11, 0], scale: [0.92, 0.78, 0.88, 0.78] };
const rotations = [-10, 0, 12, 0];
const shadowSizes = [26, 17, 30, 21];

// The soap holds still for a moment at each chapter, then travels to the next.
const STOPS = [0, 0.07, 0.93, 1.07, 1.93, 2.07, 2.93, 3];
const hold = <T,>(values: T[]) => values.flatMap((v) => [v, v]);

type Props = {
  progress: MotionValue<number>;
  chapter: number;
  reduced: boolean;
  isMobile: boolean;
};

/** The soap bar that stays on screen and moves between chapters as you scroll. */
export function FloatingSoap({ progress, chapter, reduced, isMobile }: Props) {
  const [failed, setFailed] = useState(false);
  const place = isMobile ? mobile : desktop;

  const x = useTransform(progress, STOPS, hold(place.x).map((v) => `${v}vw`));
  const y = useTransform(progress, STOPS, hold(place.y).map((v) => `${v}svh`));
  const scale = useTransform(progress, STOPS, hold(place.scale));
  const rotate = useTransform(progress, STOPS, hold(rotations));
  const filter = useTransform(
    progress,
    [0, 1, 2, 3],
    shadowSizes.map((s) => `drop-shadow(0px ${s}px ${s + 9}px color-mix(in srgb, ${colors.ink} 30%, transparent))`),
  );
  // The soap only starts bobbing up and down near the last chapter.
  const floatHeight = useTransform(progress, [2.75, 3], [0, 1]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20">
      <motion.div
        className="absolute inset-0 grid place-items-center"
        style={{
          x: reduced ? `${place.x[chapter]}vw` : x,
          y: reduced ? `${place.y[chapter]}svh` : y,
        }}
      >
        <motion.div
          className="w-[min(46vw,33svh)] md:w-[min(28vw,41svh)]"
          style={{
            scale: reduced ? place.scale[chapter] : scale,
            rotate: reduced ? rotations[chapter] : rotate,
            filter: reduced ? undefined : filter,
          }}
        >
          <motion.div
            style={{ "--float-height": reduced ? 0 : floatHeight } as unknown as CSSProperties}
            className="motion-safe:animate-[soap-float_5.5s_ease-in-out_infinite]"
          >
            {failed ? (
              <div
                className="grid aspect-[.93] place-items-center rounded-[14%] border bg-[var(--soap-fallback)] p-5 text-center font-bold"
                style={{ "--soap-fallback": colors.lilac } as CSSProperties}
              >
                {text.soap}
              </div>
            ) : (
              <img
                src={soap}
                alt=""
                onError={() => setFailed(true)}
                className="block h-auto w-full select-none"
                draggable={false}
                fetchPriority="high"
              />
            )}
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
