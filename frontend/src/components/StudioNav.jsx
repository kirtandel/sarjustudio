import React, { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Instagram, Aperture } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { profile, socials } from "../data/mock";
import { fetchMenuImages } from "../services/cloudinary";

const navItems = [
  { to: "/", code: "01", label: "Index", sub: "Studio Showcase & Reel", key: "INDEX", color: "#7C5CFF" },
  { to: "/work", code: "02", label: "Work", sub: "Visual Archives", key: "WORK", color: "#FF3B1D" },
  { to: "/services", code: "03", label: "Services", sub: "12 Creative Services", key: "SERVICES", color: "#3B82F6" },
  { to: "/about", code: "04", label: "The Studio", sub: "2020 — 2025 Story", key: "ABOUT", color: "#FFC53D" },
  { to: "/contact", code: "05", label: "Contact", sub: "Start a Project", key: "CONTACT", color: "#25D366" },
];

export default function StudioNav() {
  const [open, setOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [menuImages, setMenuImages] = useState([]);
  const [hoverMenu, setHoverMenu] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let active = true;
    fetchMenuImages().then((imgs) => {
      if (active) setMenuImages(imgs);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    menuImages.forEach((m) => {
      const src = m.url || m.thumbUrl;
      if (src) {
        const img = new Image();
        img.src = src;
      }
    });
  }, [menuImages]);

  const previewFor = (item) => {
    if (!item) return undefined;
    const match = menuImages.find(
      (m) =>
        String(m.publicId || "")
          .replace(/_[a-z0-9]+$/i, "")
          .toUpperCase() === item.key
    );
    return match ? match.url || match.thumbUrl : undefined;
  };

  useEffect(() => {
    if (!open) return;

    const scrollY = window.scrollY;
    const html = document.documentElement;
    const body = document.body;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyWidth = body.style.width;
    const prevTouchAction = body.style.touchAction;

    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    body.style.touchAction = "none";
    window.__lenis?.stop?.();

    return () => {
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.width = prevBodyWidth;
      body.style.touchAction = prevTouchAction;
      window.scrollTo(0, scrollY);
      window.__lenis?.scrollTo?.(scrollY, { immediate: true });
      window.__lenis?.start?.();
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const previewSrc = previewFor(navItems[hoveredIdx]);

  return (
    <>
      {/* TOP FLOATING CORNERS — Ultra-compact minimal nav */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-3 py-2.5 md:px-6 md:py-3.5">
        {/* Top-Left Studio Anchor */}
        <Link
          to="/"
          className="pointer-events-auto group flex items-center gap-2 rounded-full border border-white/10 bg-[var(--nav-bg)] px-2.5 py-1.5 backdrop-blur-xl transition-colors hover:border-brand-rec/50"
          data-cursor="HOME"
        >
          <img src="/slogo.png" alt="Sarju Studio" className="h-5 w-5 object-contain" />
          <span className="font-display text-xs font-bold tracking-tight">SARJU STUDIO</span>
          <span
            title={profile.availability}
            className="h-1.5 w-1.5 rounded-full bg-[#25D366] animate-pulse"
          />
        </Link>

        {/* Top-Right Utility Controls */}
        <div className="pointer-events-auto flex items-center gap-2">
          <div className="hidden sm:block">
            <ThemeToggle />
          </div>

          {/* Unique aperture menu trigger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="group relative flex items-center gap-2 overflow-hidden rounded-full border border-white/12 bg-[var(--nav-bg)] py-1.5 pl-1.5 pr-3.5 text-[var(--fg)] backdrop-blur-xl transition-colors duration-300 hover:border-brand-rec/60"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -inset-px rounded-full bg-gradient-to-r from-[#7C5CFF]/45 via-transparent to-[#FF3B1D]/45 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100"
            />
            <span className="relative grid h-7 w-7 place-items-center rounded-full border border-white/12">
              <Aperture
                size={15}
                className="transition-transform duration-700 ease-out group-hover:rotate-180"
              />
            </span>
            <span className="relative font-mono-tech text-[10px] uppercase tracking-[0.26em]">
              {open ? "Close" : "Menu"}
            </span>
          </button>
        </div>
      </header>

      {/* CENTER-RIGHT RADIAL MENU — hover slides a semicircle out of the right edge */}
      <div
        className="fixed right-0 top-1/2 z-50 -translate-y-1/2"
        onMouseEnter={() => !open && setHoverMenu(true)}
        onMouseLeave={() => setHoverMenu(false)}
      >
        <div className="group relative flex items-center">
          <AnimatePresence>
            {hoverMenu && !open && (
              <motion.nav
                key="semicircle-menu"
                initial={{ opacity: 0, x: 120 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 120 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                aria-label="Primary navigation"
                className="absolute inset-y-0 right-0 my-auto flex h-[min(430px,78vh)] w-[252px] flex-col justify-center overflow-hidden rounded-l-full border border-r-0 border-white/12 bg-[var(--nav-bg)] py-12 pl-14 pr-8 text-[var(--fg)] shadow-[-40px_0_110px_rgba(0,0,0,0.55)] backdrop-blur-2xl"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -left-16 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full bg-[#7C5CFF]/22 blur-[80px]"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-6 right-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent"
                />

                <span className="relative mb-4 pl-1 font-mono-tech text-[9px] uppercase tracking-[0.34em] text-white/35">
                  Navigation
                </span>

                <div className="relative flex flex-col gap-0.5">
                  {navItems.map((item, idx) => (
                    <motion.div
                      key={item.to}
                      initial={{ opacity: 0, x: 26 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + idx * 0.055, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        to={item.to}
                        onClick={() => setHoverMenu(false)}
                        className="group relative flex items-center gap-2.5 rounded-full px-3 py-2.5 transition-colors duration-300 hover:bg-white/[0.07]"
                      >
                        <span
                          aria-hidden
                          className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 scale-y-0 rounded-full transition-transform duration-300 group-hover:scale-y-100"
                          style={{ background: item.color }}
                        />
                        <span className="font-mono-tech text-[9px] tracking-[0.18em] text-white/30 transition-colors duration-300 group-hover:text-white/55">
                          {item.code}
                        </span>
                        <span
                          className="font-display text-[15px] font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-0.5"
                          style={{ color: item.color }}
                        >
                          {item.label}
                        </span>
                        <ArrowUpRight
                          size={13}
                          className="ml-auto -translate-x-1.5 text-white/0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-white/50"
                        />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>

          <div
            aria-hidden
            className={`relative z-10 flex h-20 w-11 shrink-0 items-center justify-center rounded-l-full border border-r-0 border-white/15 bg-[var(--nav-bg)] text-[var(--fg)] shadow-[-12px_0_44px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-all duration-300 hover:border-brand-rec/60 ${
              open ? "pointer-events-none -translate-y-0 opacity-0" : "opacity-100"
            }`}
          >
            <span className="flex flex-col items-end gap-[3.5px]">
              <span className="h-[1.5px] w-4 rounded-full bg-current transition-all duration-300 group-hover:w-5" />
              <span className="h-[1.5px] w-2.5 rounded-full bg-brand-rec transition-all duration-300 group-hover:w-4" />
              <span className="h-[1.5px] w-4 rounded-full bg-current transition-all duration-300 group-hover:w-5" />
            </span>
          </div>
        </div>
      </div>

      {/* FULLSCREEN MENU — full-bleed reactive image + centered list */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="cinema-menu"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-40 flex h-[100dvh] flex-col overflow-hidden text-white"
          >
            {/* Full-bleed reactive image */}
            <div className="absolute inset-0 bg-[#070709]">
              <AnimatePresence>
                <motion.img
                  key={previewSrc}
                  src={previewSrc}
                  alt={navItems[hoveredIdx]?.label}
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-black/55" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/30 to-black/85" />
            </div>

            {/* Top strip */}
            <div className="relative z-10 flex items-center justify-between px-5 pt-16 md:px-14 md:pt-24">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.34em] text-white/55">
                Menu — Quick Index
              </span>
              <div className="hidden items-center gap-3 sm:flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#25D366] animate-pulse" />
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.28em] text-white/55">
                  {profile.availability}
                </span>
              </div>
            </div>

            {/* Centered list */}
            <nav
              aria-label="Primary navigation"
              className="relative z-10 flex flex-1 flex-col items-center justify-center gap-1 px-6 text-center"
            >
              {navItems.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + idx * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full"
                >
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setOpen(false)}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    className="inline-flex items-baseline justify-center gap-3 py-1 md:gap-5"
                  >
                    <span
                      className="font-mono-tech text-[10px] tracking-[0.24em] transition-colors duration-300 md:text-xs"
                      style={{ color: hoveredIdx === idx ? item.color : "rgba(255,255,255,0.35)" }}
                    >
                      {item.code}
                    </span>
                    <span
                      className="font-display text-4xl font-bold leading-[1.06] tracking-tight transition-all duration-500 md:text-6xl lg:text-7xl"
                      style={{
                        color: hoveredIdx === idx ? item.color : "rgba(255,255,255,0.6)",
                        transform: hoveredIdx === idx ? "scale(1.05)" : "scale(1)",
                        textShadow: "0 6px 40px rgba(0,0,0,0.55)",
                      }}
                    >
                      {item.label}
                    </span>
                  </NavLink>
                </motion.div>
              ))}

              <div className="mt-6 flex items-center gap-3 sm:hidden">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-white/50">
                  Appearance
                </span>
                <ThemeToggle />
              </div>
            </nav>

            {/* Bottom strip */}
            <div className="relative z-10 border-t border-white/12">
              <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 py-4 md:px-14">
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-white/45">
                    Now viewing
                  </span>
                  <span
                    className="font-display text-sm font-semibold"
                    style={{ color: navItems[hoveredIdx]?.color }}
                  >
                    {navItems[hoveredIdx]?.label}
                  </span>
                  <span className="hidden font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/40 sm:inline">
                    {navItems[hoveredIdx]?.sub}
                  </span>
                </div>
                <div className="hidden flex-wrap items-center gap-2 sm:flex">
                  {socials.slice(0, 4).map((s) => (
                    <a
                      key={s.handle}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1 text-[11px] text-white/75 transition-colors hover:border-white/60 hover:text-white"
                    >
                      <Instagram size={11} /> {s.handle}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
