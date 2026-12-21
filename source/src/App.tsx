import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef, useState } from "react";
import { CartDialog } from "./components/CartDialog";
import { FloatingSoap } from "./components/FloatingSoap";
import { Icon } from "./components/Icon";
import { Logo } from "./components/Logo";
import {
  chapterBackgrounds,
  chapterForegrounds,
  colors,
  sectionIds,
  text,
  toArabicDigits,
} from "./content";
import { useIsMobile } from "./hooks/useIsMobile";
import { Benefits } from "./sections/Benefits";
import { Hero } from "./sections/Hero";
import { Ingredients } from "./sections/Ingredients";
import { Shop } from "./sections/Shop";

const CHAPTERS = [0, 1, 2, 3];
const clampChapter = (n: number) => Math.min(3, Math.max(0, Math.round(n)));

export default function App() {
  const reduced = !!useReducedMotion();
  const isMobile = useIsMobile();

  // Scroll position mapped to 0 → 3 (one unit per chapter), then smoothed with a spring.
  const { scrollYProgress } = useScroll();
  const rawProgress = useTransform(scrollYProgress, [0, 1], [0, 3]);
  const progress = useSpring(rawProgress, { stiffness: 110, damping: 27, mass: 0.62, restDelta: 0.0005 });

  const [chapter, setChapter] = useState(0);
  const [quantity, setQuantity] = useState(0);

  const cartRef = useRef<HTMLDialogElement>(null);
  const cartButtonRef = useRef<HTMLButtonElement>(null);
  /** The button that opened the cart, to give focus back when it closes. */
  const openerRef = useRef<HTMLElement | null>(null);

  useMotionValueEvent(progress, "change", (v) => {
    if (!reduced) setChapter(clampChapter(v));
  });
  useMotionValueEvent(rawProgress, "change", (v) => {
    if (reduced) setChapter(Math.round(v));
  });

  const background = useTransform(progress, CHAPTERS, chapterBackgrounds);
  const progressBar = useTransform(progress, [0, 3], [0.08, 1]);
  const foreground = chapterForegrounds[chapter];

  function openCart(opener: HTMLElement) {
    openerRef.current = opener;
    cartRef.current?.showModal();
  }

  function restoreFocus() {
    // If the opener is now hidden (its chapter scrolled away), use the header's cart button.
    const opener = openerRef.current;
    (opener?.closest("[inert]") ? cartButtonRef.current : opener)?.focus();
  }

  const sectionProps = { progress, chapter, reduced, isMobile };

  return (
    <div lang="ar" dir="rtl" className="text-start" style={{ backgroundColor: colors.lilac, color: colors.ink }}>
      {/* Page background, fading from colour to colour between chapters. */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0"
        style={{ backgroundColor: reduced ? chapterBackgrounds[chapter] : background }}
      />

      <header className="fixed inset-x-0 top-0 z-40 mx-auto px-[5vw]" style={{ color: foreground }}>
        <div className="flex h-[68px] items-center justify-between gap-2 border-b border-current/25 md:h-[clamp(68px,11svh,97px)]">
          <a href="#home" className="flex min-h-11 shrink-0 items-center">
            <Logo />
          </a>
          <nav aria-label={text.navLabel} className="flex items-center gap-1 sm:gap-3 md:gap-7">
            {text.chapters.map(
              (name, i) =>
                i > 0 && (
                  <a
                    key={name}
                    href={`#${sectionIds[i]}`}
                    aria-current={chapter === i ? "location" : undefined}
                    className="relative flex min-h-11 items-center px-1.5 text-sm font-bold md:px-2 md:text-base"
                  >
                    {name}
                    {chapter === i && <span className="absolute inset-x-2 bottom-1.5 border-t" />}
                  </a>
                ),
            )}
            <button
              ref={cartButtonRef}
              className="relative ms-1 grid size-11 shrink-0 place-items-center rounded-full border border-current/40 transition-transform hover:scale-105 md:ms-3"
              aria-label={`${text.cart}، ${toArabicDigits(quantity)}`}
              aria-haspopup="dialog"
              onClick={(e) => openCart(e.currentTarget)}
            >
              <Icon name="bag" />
              {quantity > 0 && (
                <span
                  className="absolute -end-1 -top-1 grid min-h-5 min-w-5 place-items-center rounded-full border px-1 text-xs font-bold"
                  style={{ backgroundColor: chapterBackgrounds[chapter], color: foreground }}
                >
                  {toArabicDigits(quantity)}
                </span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Chapter progress on the side: "1 / 4" and a filling line. */}
      <aside
        aria-label={text.progress}
        className="pointer-events-none fixed end-[2.3vw] top-1/2 z-40 flex -translate-y-1/2 flex-col items-center gap-3 max-md:end-2"
        style={{ color: foreground }}
      >
        <span dir="ltr" className="text-xs font-bold">
          {toArabicDigits(chapter + 1)} / {toArabicDigits(4)}
        </span>
        <span className="relative h-18 w-px bg-current/25 md:h-26" aria-hidden="true">
          <motion.span
            className="absolute inset-0 origin-top bg-current"
            style={{ scaleY: reduced ? (chapter + 1) / 4 : progressBar }}
          />
          {CHAPTERS.map((i) => (
            <span
              key={i}
              className="absolute start-1/2 size-[3px] -translate-x-1/2 rounded-full bg-current"
              style={{ top: `${(i / 3) * 100}%` }}
            />
          ))}
        </span>
      </aside>

      <FloatingSoap {...sectionProps} />

      <main>
        <Hero {...sectionProps} />
        <Ingredients {...sectionProps} />
        <Benefits {...sectionProps} />
        <Shop
          {...sectionProps}
          onAddToCart={(e) => {
            setQuantity((q) => q + 1);
            openCart(e.currentTarget);
          }}
        />
      </main>

      <CartDialog dialogRef={cartRef} quantity={quantity} setQuantity={setQuantity} onClose={restoreFocus} />
    </div>
  );
}
