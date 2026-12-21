import type { CSSProperties, Dispatch, RefObject, SetStateAction } from "react";
import { buttonClass, buttonStyle, colors, formatPrice, headlineClass, PRICE, text, toArabicDigits } from "../content";
import { Icon } from "./Icon";

type CartDialogProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  quantity: number;
  setQuantity: Dispatch<SetStateAction<number>>;
  /** Called when the dialog closes, to put focus back where it was. */
  onClose: () => void;
};

/** Side drawer with the cart. Demo only: there is no checkout. */
export function CartDialog({ dialogRef, quantity, setQuantity, onClose }: CartDialogProps) {
  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-title"
      onClose={onClose}
      onClick={(e) => {
        // Click on the backdrop closes the drawer.
        if (e.target === e.currentTarget) close();
      }}
      className="fixed inset-y-0 start-auto end-0 m-0 h-full max-h-none w-[min(100%,420px)] max-w-none border-s border-current/25 p-5 backdrop:bg-[var(--cart-veil)] md:p-8"
      style={
        {
          backgroundColor: colors.lilac,
          color: colors.ink,
          "--cart-veil": `color-mix(in srgb, ${colors.forest} 55%, transparent)`,
        } as CSSProperties
      }
    >
      <div className="flex items-center justify-between border-b border-current/25 pb-4">
        <h2 id="cart-title" className={`${headlineClass} text-4xl`}>
          {text.cart}
        </h2>
        <button
          aria-label={text.close}
          className="grid size-11 place-items-center rounded-full border border-current/40"
          onClick={close}
        >
          <Icon name="close" />
        </button>
      </div>

      {quantity > 0 ? (
        <>
          <div className="flex items-center justify-between gap-4 border-b border-current/25 py-6">
            <div>
              <h3 className="font-bold">{text.soap}</h3>
              <p className="mt-1">{formatPrice(PRICE)}</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                className="grid size-11 place-items-center rounded-full border border-current/35"
                aria-label={text.increase}
                onClick={() => setQuantity((q) => q + 1)}
              >
                <Icon name="plus" className="size-4" />
              </button>
              <output className="min-w-5 text-center font-bold">{toArabicDigits(quantity)}</output>
              <button
                className="grid size-11 place-items-center rounded-full border border-current/35"
                aria-label={text.decrease}
                onClick={() => {
                  // The row disappears at 0, so move focus to the close button first.
                  if (quantity === 1) dialogRef.current?.querySelector("button")?.focus();
                  setQuantity((q) => Math.max(0, q - 1));
                }}
              >
                <Icon name="minus" className="size-4" />
              </button>
            </div>
          </div>
          <p className="flex justify-between py-5 text-lg font-bold">
            <span>{text.total}</span>
            <span>{formatPrice(quantity * PRICE)}</span>
          </p>
        </>
      ) : (
        <p className="py-6 text-lg">{text.empty}</p>
      )}

      <p className="mb-5 text-sm">{text.demo}</p>
      <button className={buttonClass} style={buttonStyle} onClick={close}>
        {text.continue}
        <Icon name="arrow" className="size-4" />
      </button>
    </dialog>
  );
}
