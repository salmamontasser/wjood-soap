import type { MouseEvent } from "react";
import { Frame } from "../components/Frame";
import { Icon } from "../components/Icon";
import { Kicker } from "../components/Kicker";
import { buttonClass, buttonStyle, formatPrice, headlineClass, PRICE, sectionIds, text } from "../content";
import type { SectionProps } from "./types";

/** Chapter 4: price, "add to cart" and trust badges. */
export function Shop({
  progress,
  chapter,
  reduced,
  onAddToCart,
}: SectionProps & { onAddToCart: (e: MouseEvent<HTMLButtonElement>) => void }) {
  const layer = { progress, frame: 3, active: chapter === 3, reduced };

  return (
    <section id={sectionIds[3]} aria-label={text.chapters[3]} className="h-svh">
      <Frame {...layer} className="z-10">
        <div className="absolute inset-x-6 top-[15%] flex flex-col items-center text-center md:top-[16%]">
          <Kicker>{text.shopKicker}</Kicker>
          <h2 className={`${headlineClass} mt-2 text-[clamp(2.5rem,7.1vw,7.5rem)]`}>{text.shopTitle}</h2>
        </div>
        <div
          aria-hidden="true"
          className="absolute top-[52%] left-1/2 h-[32svh] w-[min(76vw,62svh)] -translate-x-1/2 -translate-y-1/2 -rotate-17 rounded-[50%] border border-current/25 md:h-[37svh]"
        />
      </Frame>

      <Frame {...layer} delay={0.045} className="z-30">
        <div className="absolute inset-x-5 bottom-[5%] flex flex-col items-center gap-2 md:bottom-[4.5%] md:gap-3">
          <p className="font-headline text-3xl font-bold leading-tight md:text-4xl">{formatPrice(PRICE)}</p>
          <button className={`${buttonClass} min-w-[200px]`} style={buttonStyle} onClick={onAddToCart}>
            <Icon name="bag" />
            {text.add}
          </button>
          <ul className="mt-1 flex flex-wrap justify-center gap-x-3 gap-y-1 border-t border-current/25 pt-3 md:mt-2 md:gap-x-7">
            {text.trust.map(({ icon, label }) => (
              <li key={icon} className="flex items-center gap-1.5 text-sm font-bold md:text-base">
                <Icon name={icon} className="size-4" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </Frame>
    </section>
  );
}
