import type { ReactNode } from "react";

/** Small label with a short line before it, above section titles. */
export function Kicker({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3 text-sm font-bold md:text-base">
      <span className="w-7 border-t" aria-hidden="true" />
      {children}
    </div>
  );
}
