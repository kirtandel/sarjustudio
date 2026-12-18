import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "../data/mock";

/**
 * Fast, cinema-inspired custom preloader (~950ms on first session load).
 * Displays live percentage counter, studio mark, and split-curtain reveal.
 * Automatically skipped for reduced-motion or repeat session visits.
 */
export default function Preloader({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    try {
      return !sessionStorage.getItem("sarju_intro_seen");
    } catch {
      return true;
    }
  });
  const [progress, setProgress] = useState(0);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    let raf;
    const duration = 900;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      // Fast easeOutExpo curve so 0->100 feels snappy
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setClosing(true);
        try {
          sessionStorage.setItem("sarju_intro_seen", "1");
        } catch {
          /* ignore */
        }
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 560);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, onComplete]);

  const skip = () => {
    setClosing(true);
    try {
      sessionStorage.setItem("sarju_intro_seen", "1");
    } catch {
      /* ignore */
    }
    setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 320);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          onClick={skip}
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          animate={
            closing
              ? { clipPath: "inset(0% 0% 100% 0%)" }
              : { clipPath: "inset(0% 0% 0% 0%)" }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
          className="keep-dark fixed inset-0 z-[120] flex cursor-pointer flex-col justify-between bg-[#050507] p-6 text-[#F3F1EC] md:p-12"
          aria-label="Loading Sarju Studio"
        >
          {/* Top studio telemetry */}
          <div className="flex items-center justify-between text-[11px] font-mono-tech uppercase tracking-[0.28em] text-[#F3F1EC]/50">
            <span className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#FF3B1D] animate-pulse" />
              REC ● ATELIER
            </span>
            <span>{profile.location}</span>
          </div>

          {/* Center mark + title */}
          <div className="flex flex-col items-center text-center">
            <motion.div
              initial={{ scale: 0.84, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-4"
            >
              <img
                src="/slogo.png"
                alt="Sarju Studio"
                className="h-12 w-12 object-contain md:h-16 md:w-16"
              />
              <div className="text-left">
                <div className="font-display text-2xl font-bold tracking-tight md:text-4xl">
                  SARJU STUDIO
                </div>
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-[#F3F1EC]/45">
                  Digital Creation Studio
                </div>
              </div>
            </motion.div>
          </div>

          {/* Bottom percentage + progress bar */}
          <div>
            <div className="flex items-end justify-between gap-4">
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.25em] text-[#F3F1EC]/40">
                Click anywhere to skip
              </div>
              <div className="font-display text-6xl font-bold tabular-nums leading-none tracking-tighter md:text-8xl">
                {String(progress).padStart(3, "0")}
                <span className="text-2xl text-[#FF3B1D] md:text-4xl">%</span>
              </div>
            </div>
            <div className="mt-4 h-[2px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#FF3B1D] via-[#7C5CFF] to-[#C084FC] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
