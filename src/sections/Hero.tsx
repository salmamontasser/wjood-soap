import { Frame } from "../components/Frame";
import { Icon } from "../components/Icon";
import { buttonClass, buttonStyle, headlineClass, sectionIds, text, toArabicDigits } from "../content";
import type { SectionProps } from "./types";

/** Chapter 1: the big brand name, tagline and "shop now". */
export function Hero({ progress, chapter, reduced }: SectionProps) {
  const layer = { progress, frame: 0, active: chapter === 0, reduced };

  return (
    <section id={sectionIds[0]} aria-label={text.chapters[0]} className="h-svh">
      {/* Behind the soap: wordmark and decorative orbit lines. */}
      <Frame {...layer} className="z-10">
        <div className="absolute inset-x-6 top-[15%] flex flex-col items-center md:top-[16%]">
          <span className="flex items-center gap-3 text-sm font-bold md:text-base">
            <Icon name="spark" className="size-3.5" />
            {text.heroKicker}
            <Icon name="spark" className="size-3.5" />
          </span>
          <h1
            dir="ltr"
            className="mt-1 whitespace-nowrap font-wordmark text-[clamp(3.4rem,17vw,15rem)] font-medium leading-[.94] tracking-[-.065em] md:mt-0"
          >
            {text.brand}
          </h1>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 600 420"
          className="absolute top-[50%] left-1/2 w-[min(82vw,63svh)] -translate-x-1/2 -translate-y-1/2 overflow-visible md:top-[55%] md:w-[min(52vw,73svh)]"
          fill="none"
          stroke="currentColor"
        >
          <ellipse cx="300" cy="211" rx="255" ry="135" transform="rotate(-20 300 211)" opacity=".26" />
          <ellipse cx="300" cy="211" rx="270" ry="154" transform="rotate(-20 300 211)" opacity=".16" />
          <path d="M492 76q0 14 14 14-14 0-14 14 0-14-14-14 14 0 14-14ZM107 299q0 11 11 11-11 0-11 11 0-11-11-11 11 0 11-11Z" />
          <circle cx="87" cy="268" r="2" fill="currentColor" stroke="none" />
          <circle cx="519" cy="118" r="2" fill="currentColor" stroke="none" />
        </svg>
      </Frame>

      {/* In front of the soap: tagline, button and footer line. */}
      <Frame {...layer} delay={0.035} className="z-30">
        <div className="absolute inset-s-[6vw] inset-e-[9vw] top-[69%] flex items-end justify-between gap-3 md:inset-s-[10vw] md:inset-e-[11vw] md:top-[52%] md:items-center">
          <div className="min-w-0 max-w-[235px]">
            <h2 className={`${headlineClass} text-[clamp(1.44rem,3.3vw,3.6rem)]`}>{text.tagline}</h2>
            <p className="mt-1 text-sm leading-snug md:mt-4 md:text-lg md:leading-relaxed">{text.intro}</p>
          </div>
          <a href="#shop" className={`${buttonClass} shrink-0 gap-2 max-[360px]:px-3`} style={buttonStyle}>
            {text.shop}
            <Icon name="arrow" className="size-[17px]" />
          </a>
        </div>

        <div className="absolute inset-x-[5vw] bottom-[2%] flex min-h-12 items-center justify-between border-t border-current/25 md:bottom-[3.5%]">
          <span className="hidden items-center gap-2 text-sm font-bold md:flex">
            <Icon name="spark" className="size-3.5" />
            {text.heroFooter}
          </span>
          <a
            href="#ingredients"
            className="pointer-events-auto mx-auto flex min-h-11 items-center gap-2 px-3 text-sm font-bold md:absolute md:start-1/2 md:translate-x-1/2"
          >
            {text.scroll}
            <Icon name="down" className="size-4" />
          </a>
          <span className="hidden text-sm font-bold md:block">
            {toArabicDigits(1)} — {text.chapters[0]}
          </span>
        </div>
      </Frame>
    </section>
  );
}
