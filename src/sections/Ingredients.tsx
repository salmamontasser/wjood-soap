import type { CSSProperties } from "react";
import { Frame } from "../components/Frame";
import { Icon } from "../components/Icon";
import { Kicker } from "../components/Kicker";
import { colors, headlineClass, sectionIds, text } from "../content";
import type { SectionProps } from "./types";

/** Chapter 2: the three ingredients, with lines pointing at the soap. */
export function Ingredients({ progress, chapter, reduced, isMobile }: SectionProps) {
  const layer = { progress, frame: 1, active: chapter === 1, reduced };

  return (
    <section id={sectionIds[1]} aria-label={text.chapters[1]} className="h-svh">
      {/* Lines from the soap to the list (desktop only). */}
      <Frame {...layer} className="z-10">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 300"
          preserveAspectRatio="none"
          className="absolute top-[40%] left-[41%] h-[34%] w-[27%] text-[var(--frame-light)] max-md:hidden"
          style={{ "--frame-light": colors.lilac } as CSSProperties}
          fill="none"
          stroke="currentColor"
        >
          <path d="M390 140H268L225 37H0M390 150H0M390 160H268L225 260H0" opacity=".45" />
          {[37, 150, 260].map((cy) => (
            <circle key={cy} cx="3" cy={cy} r="3" fill="currentColor" stroke="none" />
          ))}
        </svg>
      </Frame>

      <Frame {...layer} className="z-30">
        <div style={{ color: colors.lilac }}>
          <div className="absolute inset-s-[7vw] top-[13%] md:inset-s-auto md:inset-e-[16vw] md:top-[20%] md:w-[25vw]">
            <Kicker>{text.ingredientsKicker}</Kicker>
            <h2 className={`${headlineClass} mt-1 text-[clamp(2.35rem,4.8vw,5.5rem)] md:mt-3`}>
              {text.ingredientsTitle}
            </h2>
          </div>
        </div>
      </Frame>

      {text.ingredients.map(({ icon, title, detail }, i) => (
        <Frame key={icon} {...layer} delay={(i + 1) * 0.022} className="z-30">
          <div
            className="absolute inset-s-[7vw] inset-e-[7vw] flex min-h-[48px] items-center gap-3 border-b border-current/25 pb-0.5 md:inset-s-auto md:inset-e-[16vw] md:w-[25vw] md:min-h-[72px] md:gap-5"
            style={{
              color: colors.lilac,
              top: isMobile ? `${26 + i * 7.25}%` : `${39 + i * 13}%`,
            }}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-current/50 md:size-12">
              <Icon name={icon} className="size-5 md:size-6" />
            </span>
            <div>
              <h3 className="text-base font-bold leading-tight md:text-2xl">{title}</h3>
              <p className="text-sm leading-tight md:mt-1 md:text-base">{detail}</p>
            </div>
          </div>
        </Frame>
      ))}
    </section>
  );
}
