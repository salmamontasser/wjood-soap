import { useState } from "react";
import logo from "../assets/logo.png";
import { text } from "../content";

/**
 * The logo, painted in the current text colour (through a CSS mask) so it
 * switches colour with each chapter. Falls back to the brand name as text.
 */
export function Logo() {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <bdi className="font-wordmark text-2xl font-semibold">{text.brand}</bdi>;
  }

  return (
    <span className="relative block w-[108px] md:w-[148px]">
      <img
        src={logo}
        alt={text.brand}
        onError={() => setFailed(true)}
        className="block w-full opacity-0"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-current"
        style={{ mask: `url(${logo}) center / contain no-repeat` }}
      />
    </span>
  );
}
