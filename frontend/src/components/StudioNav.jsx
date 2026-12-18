import React, { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X, Instagram, Mail, Phone } from "lucide-react";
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

  const previewFor = (item) => {
    if (!item) return undefined;
    const match = menuImages.find(
      (m) =>
        String(m.publicId || "")
          .replace(/_[a-z0-9]+$/i, "")
          .toUpperCase() === item.key
    );
    return match ? match.thumbUrl || match.url : undefined;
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
        </div>
      </header>

      {/* CENTER-RIGHT RADIAL MENU — hover slides a semicircle out of the right edge */}
      <div
        className="fixed right-0 top-1/2 z-50 -translate-y-1/2"
        onMouseEnter={() => !open && setHoverMenu(true)}
        onMouseLeave={() => setHoverMenu(false)}
      >
        <div className="relative flex items-center">
          <AnimatePresence>
            {hoverMenu && !open && (
              <motion.nav
                key="semicircle-menu"
                initial={{ opacity: 0, x: 70, scale: 0.92 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 70, scale: 0.92 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                aria-label="Primary navigation"
                className="absolute inset-y-0 right-0 my-auto flex h-[min(460px,78vh)] w-[250px] flex-col justify-center gap-0.5 overflow-hidden rounded-l-full border border-white/12 bg-[var(--nav-bg)] py-10 pl-9 pr-5 text-[var(--fg)] shadow-[0_30px_80px_rgba(0,0,0,0.3)] backdrop-blur-2xl"
              >
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setHoverMenu(false)}
                    className="group flex items-center justify-between gap-2 rounded-full px-2 py-1.5 transition-colors hover:bg-white/10"
                  >
                    <span className="flex items-center gap-2">
                      <span className="font-mono-tech text-[9px] tracking-[0.2em] text-white/40">
                        {item.code}
                      </span>
                      <span
                        className="font-display text-sm font-bold tracking-tight"
                        style={{ color: item.color }}
                      >
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={13}
                      className="text-white/40 transition-transform duration-300 group-hover:rotate-45"
                    />
                  </Link>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            data-cursor={open ? "CLOSE" : "MENU"}
            className="relative z-10 grid h-14 w-9 shrink-0 place-items-center rounded-l-full border border-white/15 bg-[var(--nav-bg)] text-[var(--fg)] backdrop-blur-xl transition-colors hover:border-brand-rec"
          >
            {open ? (
              <X size={15} />
            ) : (
              <span className="flex flex-col gap-[3px]">
                <span className="h-[1.5px] w-3.5 bg-current" />
                <span className="h-[1.5px] w-2 self-end bg-brand-rec" />
              </span>
            )}
          </button>
        </div>
      </div>

      {/* FULLSCREEN INTERACTIVE CINEMA OVERLAY */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="cinema-menu"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-40 flex h-[100dvh] flex-col justify-between overflow-hidden bg-[var(--nav-bg)] px-5 pb-5 pt-16 text-[var(--fg)] backdrop-blur-2xl md:px-14 md:pb-10 md:pt-24"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#FF3B1D]/12 blur-[140px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#7C5CFF]/15 blur-[140px]"
            />

            <div className="relative mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-10 lg:grid-cols-12">
              {/* Oversized Interactive Navigation Links */}
              <nav className="lg:col-span-7" aria-label="Primary navigation">
                <div className="mb-4 flex items-center justify-between sm:hidden">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-white/50">
                    Appearance
                  </span>
                  <ThemeToggle />
                </div>

                <ul className="divide-y divide-white/10 border-y border-white/10">
                  {navItems.map((item, idx) => (
                    <motion.li
                      key={item.to}
                      initial={{ opacity: 0, y: 26 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12 + idx * 0.055, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      onMouseEnter={() => setHoveredIdx(idx)}
                    >
                      <NavLink
                        to={item.to}
                        end={item.to === "/"}
                        onClick={() => setOpen(false)}
                        className={({ isActive }) =>
                          `group flex items-baseline justify-between gap-4 py-3 transition-colors md:py-5 ${
                            isActive ? "text-[#FF3B1D]" : "text-white hover:text-[#FF3B1D]"
                          }`
                        }
                      >
                        <div className="flex items-baseline gap-3.5 md:gap-7">
                          <span className="font-mono-tech text-[11px] tracking-[0.22em] text-white/40">
                            {item.code}
                          </span>
                          <span
                            className="font-display text-2xl font-bold tracking-tight transition-transform duration-300 group-hover:translate-x-3 sm:text-5xl lg:text-6xl"
                            style={{ color: item.color }}
                          >
                            {item.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="hidden font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/45 sm:inline">
                            {item.sub}
                          </span>
                          <ArrowUpRight
                            size={20}
                            className="shrink-0 transition-transform duration-300 group-hover:rotate-45"
                          />
                        </div>
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              {/* Hover-Reactive Preview Plate & Studio Info */}
              <div className="hidden flex-col justify-between gap-6 lg:col-span-5 lg:flex">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-black/25 backdrop-blur-xl">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={previewSrc}
                      src={previewSrc}
                      alt={navItems[hoveredIdx]?.label}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#F3F1EC]/85">
                    <span>{navItems[hoveredIdx]?.label}</span>
                    <span>{navItems[hoveredIdx]?.sub}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/[0.05] p-5 text-xs backdrop-blur-xl">
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/40">
                      Direct Line
                    </div>
                    <a
                      href={`tel:${profile.whatsappFull}`}
                      className="mt-2 flex items-center gap-2 text-white/80 hover:text-[#FF3B1D]"
                    >
                      <Phone size={13} /> {profile.phone}
                    </a>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-1.5 flex items-center gap-2 break-all text-white/80 hover:text-[#FF3B1D]"
                    >
                      <Mail size={13} /> {profile.email}
                    </a>
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/40">
                      Studio Reach
                    </div>
                    <p className="mt-2 text-white/75">{profile.location}</p>
                    <p className="mt-1 text-[#25D366]">{profile.availability}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Strip with Client IG Channels */}
            <div className="relative mx-auto mt-4 flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 md:mt-8 md:pt-5">
              <div className="hidden flex-wrap items-center gap-3 sm:flex">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-white/40">
                  Managed Channels:
                </span>
                {socials.slice(0, 4).map((s) => (
                  <a
                    key={s.handle}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-[11px] text-white/70 transition-colors hover:border-[#FF3B1D] hover:text-white"
                  >
                    <Instagram size={11} /> {s.handle}
                  </a>
                ))}
              </div>
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/40">
                © {new Date().getFullYear()} {profile.name}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
