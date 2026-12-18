import React from "react";

/**
 * Infinite marquee. Renders two identical copies and slides them -50%
 * for a seamless loop. Pauses nicely on reduced-motion (handled by CSS).
 */
export default function Marquee({
  children,
  reverse = false,
  speed = 32,
  className = "",
  pauseOnHover = true,
}) {
  return (
    <div className={`group relative flex overflow-hidden ${className}`}>
      <div
        className={`flex w-max ${reverse ? "animate-marquee-rev" : "animate-marquee"} ${
          pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""
        }`}
        style={{ animationDuration: `${speed}s` }}
      >
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
