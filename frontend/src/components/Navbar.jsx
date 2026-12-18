import React, { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import Magnetic from "./motion/Magnetic";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="container-x">
          <div
            className={`mt-3 flex items-center justify-between gap-3 rounded-full border px-2.5 py-2 transition-all duration-500 ${
              scrolled
                ? "glass border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.25)]"
                : "border-transparent"
            }`}
          >
            <Link to="/" className="group flex items-center gap-2.5 pl-1">
              <img src="/slogo.png" alt="Sarju Studio" className="h-9 w-9 object-contain" />
              <span className="hidden leading-none sm:block">
                <span className="block font-display text-lg font-semibold tracking-tight">
                  Sarju Studio
                </span>
                <span className="eyebrow block text-white/45">Digital Creation</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-0.5 md:flex">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  end={l.to === "/"}
                  className={({ isActive }) =>
                    `relative rounded-full px-4 py-2 text-sm font-grotesk font-medium tracking-wide transition-colors ${
                      isActive ? "text-white" : "text-white/55 hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.07]"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                      <span className="relative z-10">{l.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Magnetic strength={0.25} className="hidden lg:block">
                <Link to="/contact" className="btn-neon !px-5 !py-2.5 !text-xs">
                  Start a project
                  <ArrowUpRight size={15} />
                </Link>
              </Magnetic>
              <ThemeToggle />
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label="Toggle menu"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-white md:hidden"
              >
                {open ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-base md:hidden"
          >
            <div className="absolute inset-0 dot-bg opacity-60" />
            <div className="absolute inset-0 radial-glow opacity-70" />
            <nav className="container-x relative flex h-full flex-col justify-center gap-1 pt-20">
              {links.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: 28 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <NavLink
                    to={l.to}
                    end={l.to === "/"}
                    className={({ isActive }) =>
                      `block border-b border-white/8 py-4 font-display text-5xl font-semibold tracking-tight ${
                        isActive ? "grad-text" : "text-white"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.5 }}
                className="mt-8"
              >
                <Link to="/contact" className="btn-neon w-full justify-center">
                  Start a project <ArrowUpRight size={16} />
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
