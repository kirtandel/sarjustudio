import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";

const getInitialTheme = () => {
  if (typeof window === "undefined") return "dark";
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch (e) {
    /* ignore */
  }
  return "dark";
};

export default function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);
  const isLight = theme === "light";

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("light", isLight);
    root.classList.toggle("dark", !isLight);
    root.style.colorScheme = isLight ? "light" : "dark";
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      /* ignore */
    }
  }, [theme, isLight]);

  return (
    <button
      type="button"
      onClick={() => setTheme(isLight ? "dark" : "light")}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className="relative inline-flex h-7 w-[50px] items-center rounded-full border border-white/15 bg-white/[0.06] p-0.5 transition-colors duration-300 hover:border-brand-rec/50"
    >
      {/* faint target icons on the empty side */}
      <span className="pointer-events-none absolute left-1.5 grid place-items-center">
        <Moon
          size={11}
          className={`transition-opacity duration-300 ${isLight ? "opacity-40" : "opacity-0"}`}
        />
      </span>
      <span className="pointer-events-none absolute right-1.5 grid place-items-center">
        <Sun
          size={11}
          className={`transition-opacity duration-300 ${isLight ? "opacity-0" : "opacity-40"}`}
        />
      </span>

      {/* sliding knob */}
      <motion.span
        initial={false}
        animate={{ x: isLight ? 22 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className={`relative z-10 grid h-5 w-5 place-items-center rounded-full shadow-lg ${
          isLight
            ? "bg-gradient-to-br from-[#FFB347] to-[#FF8A3D] shadow-[#FF8A3D]/40"
            : "bg-gradient-to-br from-[#7C5CFF] to-[#C084FC] shadow-[#7C5CFF]/40"
        }`}
      >
        {/* glow */}
        <span
          className={`absolute inset-0 rounded-full blur-md opacity-60 ${
            isLight ? "bg-[#FF8A3D]" : "bg-[#7C5CFF]"
          }`}
        />
        <AnimatePresence mode="wait" initial={false}>
          {isLight ? (
            <motion.span
              key="sun"
              initial={{ rotate: -90, scale: 0, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative"
            >
              <Sun size={11} className="text-white" />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={{ rotate: 90, scale: 0, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -90, scale: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative"
            >
              <Moon size={11} className="text-white" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.span>
    </button>
  );
}
