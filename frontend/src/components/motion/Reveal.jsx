import React from "react";
import { motion } from "framer-motion";

export const EASE = [0.16, 1, 0.3, 1];

/** Fade + slide in when scrolled into view. */
export function Reveal({ children, delay = 0, y = 28, x = 0, className = "", once = true, duration = 0.75 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, margin: "-60px" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Clip-path curtain image reveal for cinematic media entrances. */
export function ImageMaskReveal({ children, delay = 0, className = "", direction = "up" }) {
  const initialClip =
    direction === "left"
      ? "inset(0 100% 0 0)"
      : direction === "right"
        ? "inset(0 0 0 100%)"
        : "inset(100% 0 0 0)";

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: initialClip, opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.95, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Container that staggers its <StaggerItem> children. */
export function Stagger({ children, className = "", delay = 0, gap = 0.07, once = true }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-60px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: gap, delayChildren: delay } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "", y = 24 }) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Word mask slide-up for editorial headlines.
 */
export function Word({ children, className = "", delay = 0, duration = 0.85 }) {
  return (
    <span className="inline-block overflow-hidden align-bottom pb-[0.1em] leading-[1.02]">
      <motion.span
        className={`inline-block ${className}`}
        initial={{ y: "115%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Character-by-character masked kinetic typography reveal.
 * Wraps per word so long headlines wrap naturally on mobile without horizontal overflow.
 */
export function CharReveal({ text, className = "", delay = 0, stagger = 0.022, immediate = false }) {
  const words = String(text).split(" ");
  let charIndex = 0;

  return (
    <span className={`inline ${className}`} aria-label={text}>
      {words.map((word, wIdx) => (
        <React.Fragment key={wIdx}>
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char, cIdx) => {
              const currentDelay = delay + charIndex * stagger;
              charIndex += 1;
              return (
                <span key={cIdx} className="inline-block overflow-hidden align-bottom pb-[0.06em]">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "115%", opacity: 0 }}
                    {...(immediate
                      ? { animate: { y: 0, opacity: 1 } }
                      : {
                          whileInView: { y: 0, opacity: 1 },
                          viewport: { once: true, margin: "-40px" },
                        })}
                    transition={{
                      duration: 0.72,
                      delay: currentDelay,
                      ease: EASE,
                    }}
                  >
                    {char}
                  </motion.span>
                </span>
              );
            })}
          </span>
          {wIdx < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );
}

/** Convenience: split a plain string into animated words. */
export function SplitText({ text, className = "", delay = 0, stagger = 0.05, wordClassName = "" }) {
  const words = String(text).split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <Word delay={delay + i * stagger} className={wordClassName}>
            {w}
          </Word>
          {i < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );
}
