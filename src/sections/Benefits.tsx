import { Frame } from "../components/Frame";
import { Kicker } from "../components/Kicker";
import { colors, headlineClass, sectionIds, text } from "../content";
import type { SectionProps } from "./types";

/** Floating bubbles: [inline-start %, top %, size px]. */
const bubbles = [
  [12, 30, 22],
  [25, 12, 12],
  [76, 15, 36],
  [88, 38, 15],
  [8, 67, 31],
  [79, 79, 23],
  [62, 87, 11],
  [28, 91, 7],
];

/** Desktop position of each stat around the soap. */
const statPositions = [
  { insetInlineEnd: "12%", top: "25%" },
  { insetInlineEnd: "7%", top: "66%" },
  { insetInlineEnd: "45%", top: "76%" },
];

/** Chapter 3: benefits text, bubbles and three stats. */
export function Benefits({ progress, chapter, reduced, isMobile }: SectionProps) {
  const layer = { progress, frame: 2, active: chapter === 2, reduced };

  return (
    <section id={sectionIds[2]} aria-label={text.chapters[2]} className="h-svh">
      <Frame {...layer} className="z-10">
        <div
          aria-hidden="true"
          className="absolute top-[61%] left-1/2 h-[43svh] w-[64vw] -translate-x-1/2 -translate-y-1/2 md:top-[53%] md:left-[28%] md:h-[57svh] md:w-[37vw]"
          style={{ color: colors.lilac }}
        >
          <span className="absolute inset-[12%] -rotate-18 rounded-[50%] border border-current/20" />
          {bubbles.map(([start, top, size], i) => (
            <span
              key={start}
              className="absolute animate-float rounded-full border border-current/25 bg-current/10"
              style={{
                insetInlineStart: `${start}%`,
                top: `${top}%`,
                width: size,
                height: size,
                animationDelay: `${-i * 0.7}s`,
              }}
            />
          ))}
        </div>
      </Frame>

      <Frame {...layer} className="z-30">
        <div
          className="absolute inset-s-[7vw] inset-e-[10vw] top-[14%] md:inset-s-[10vw] md:inset-e-auto md:top-[33%] md:w-[32vw]"
          style={{ color: colors.lilac }}
        >
          <Kicker>{text.benefitsKicker}</Kicker>
          <h2 className={`${headlineClass} mt-2 text-[clamp(2.5rem,6.3vw,6.7rem)] md:mt-5`}>{text.benefitsTitle}</h2>
          <p className="mt-1.5 max-w-[340px] text-base leading-relaxed md:mt-4 md:text-xl">{text.benefitsDetail}</p>
        </div>
      </Frame>

      <Frame {...layer} delay={0.057} className="z-30">
        <div
          className="absolute inset-x-[7vw] bottom-[6%] grid grid-cols-3 gap-2 md:inset-x-0 md:bottom-0 md:contents"
          style={{ color: colors.lilac }}
        >
          {text.stats.map(({ value, label }, i) => (
            <div
              key={label}
              className="border-t border-current/40 pt-1.5 md:absolute md:min-w-[85px] md:pt-2"
              style={isMobile ? {} : statPositions[i]}
            >
              <div className="font-headline text-2xl font-bold leading-tight md:text-4xl">{value}</div>
              <div className="text-sm font-bold md:text-base">{label}</div>
            </div>
          ))}
        </div>
      </Frame>
    </section>
  );
}
