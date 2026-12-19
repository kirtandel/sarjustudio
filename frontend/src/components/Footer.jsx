import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Mail, Phone, MapPin } from "lucide-react";
import { profile } from "../data/mock";
import Marquee from "./motion/Marquee";
import Magnetic from "./motion/Magnetic";
import { Reveal } from "./motion/Reveal";
import FloatingLines from "./backgrounds/FloatingLines";
import FluxLines from "./backgrounds/FluxLines";
import useIsLightMode from "../hooks/useIsLightMode";

const navLinks = [
  { to: "/", label: "Index" },
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "Studio" },
  { to: "/contact", label: "Contact" },
];

export default function Footer() {
  const isLight = useIsLightMode();
  const location = useLocation();
  const showCta = location.pathname !== "/contact";
  const toTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.3 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-base-2">
      {/* Subtle interactive FloatingLines wave behind footer finale */}
      <div className="pointer-events-none absolute inset-0">
        <FloatingLines
          linesGradient={["#FF3B1D", "#7C5CFF", "#C084FC"]}
          enabledWaves={["middle", "bottom"]}
          lineCount={[6, 5]}
          lineDistance={[6, 6]}
          lineWidth={1.4}
          glow={1.45}
          brightness={1.25}
          middleWavePosition={{ x: 3, y: 0, rotate: 0.12 }}
          bottomWavePosition={{ x: 1.5, y: -0.35, rotate: -0.22 }}
          bendStrength={-0.4}
          lightMode={isLight}
          mixBlendMode="normal"
          opacity={isLight ? 0.26 : 0.55}
          interactive
          clickSwirl
        />
      </div>

      {/* Giant Final Call-To-Action Strip (hidden on the Contact page) */}
      {showCta && (
        <div className="container-x relative z-10 pt-20 pb-14 md:pt-28 md:pb-20">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <span className="eyebrow flex items-center gap-2.5 text-white/55">
              <span className="h-2 w-2 rounded-full bg-brand-rec animate-pulse" />
              {profile.availability}
            </span>
            <span className="eyebrow text-white/45">{profile.location}</span>
          </div>

          <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="font-display text-[clamp(42px,8vw,122px)] font-bold uppercase leading-[0.88] tracking-tight">
                Have an idea?
                <span className="block italic-accent grad-text lowercase font-normal mt-1">
                  Let&apos;s make it real.
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Magnetic strength={0.28}>
                <Link to="/contact" className="btn-cinema" data-cursor="START">
                  Brief a project <ArrowUpRight size={16} />
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveal>
        </div>
      )}

      {/* Studio Info Grid */}
      <div className="container-x relative z-10 border-t border-white/10 py-14">
        {/* Logo row */}
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#0d0d12] ring-1 ring-white/10">
              <img src="/slogo.png" alt="Sarju Studio" className="h-7 w-7 object-contain" />
            </span>
            <div>
              <div className="font-display text-xl font-bold tracking-tight">SARJU STUDIO</div>
              <div className="eyebrow text-white/45">Digital Creation Studio</div>
            </div>
          </div>
          <button
            type="button"
            onClick={toTop}
            className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-white/55 transition-colors hover:text-brand-rec"
          >
            <ArrowUp size={14} /> Back to top
          </button>
        </div>

        {/* Directory — single horizontal row */}
        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/10 pt-6">
          <span className="eyebrow text-white/40">Directory</span>
          {navLinks.map((x) => (
            <Link
              key={x.to}
              to={x.to}
              className="font-grotesk text-sm text-white/75 transition-colors hover:text-brand-rec"
            >
              {x.label}
            </Link>
          ))}
        </div>

        {/* Direct Contact — single horizontal row */}
        <div className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-3">
          <span className="eyebrow text-white/40">Direct Contact</span>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white"
          >
            <Mail size={15} className="text-brand-rec" /> {profile.email}
          </a>
          <a
            href={`tel:${profile.whatsappFull}`}
            className="inline-flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-white"
          >
            <Phone size={15} className="text-brand-1" /> {profile.phone}
          </a>
          <span className="inline-flex items-center gap-2 text-sm text-white/75">
            <MapPin size={15} className="text-[#25D366]" /> {profile.location}
          </span>
        </div>
      </div>

      {/* Kinetic Wordmark Marquee — with motion background */}
      <div className="relative z-10 overflow-hidden border-t border-white/10">
        <div className="pointer-events-none absolute inset-0">
          <FluxLines
            colors={["#FF3B1D", "#7C5CFF", "#C084FC"]}
            speed={0.42}
            scale={1.55}
            glow={1.7}
            rimWidth={0.2}
            lineWidth={1}
            flowDirection="right"
            lightMode={isLight}
            mixBlendMode={isLight ? "normal" : "screen"}
            opacity={isLight ? 0.22 : 0.4}
            mouseInteraction
            clickSwirl
          />
        </div>
        <Marquee speed={36} className="relative z-10 py-5 mask-fade-x">
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="mx-6 flex items-center gap-6 font-display text-5xl font-bold uppercase tracking-tight md:text-7xl"
            >
              <span className="text-white/90">Sarju Studio</span>
              <span className="text-brand-rec">●</span>
              <span className="outline-text">Frames That Move People</span>
              <span className="text-brand-1">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <div className="container-x relative z-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-5 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/40 md:flex-row">
        <div>
          © {new Date().getFullYear()} {profile.name} — All rights reserved.
        </div>
        <div>Cinematography · Design · Motion · Web</div>
      </div>
    </footer>
  );
}
