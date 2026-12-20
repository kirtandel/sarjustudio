import React from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Mail, Phone } from "lucide-react";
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
  const showCta = location.pathname !== "/contact" && !location.pathname.startsWith("/work");
  const toTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.3 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden">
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
        <div className="container-x relative z-10">
        <Reveal>
          <div className="mt-10 flex items-end justify-between gap-4 lg:grid lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-8">
              <h2 className="font-display text-[clamp(15px,4.6vw,24px)] font-bold uppercase leading-[0.95] tracking-tight lg:text-[clamp(26px,6vw,88px)]">
                <span className="block whitespace-nowrap">Have an idea?</span>
                <span className="mt-1 block whitespace-nowrap italic-accent grad-text lowercase font-normal">
                  Let&apos;s make it real.
                </span>
              </h2>
            </div>

            <div className="flex shrink-0 flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Magnetic strength={0.28}>
                <Link
                  to="/contact"
                  className="btn-cinema max-md:!gap-1 max-md:!px-3 max-md:!py-2 max-md:!text-[10px]"
                  data-cursor="START"
                >
                  Brief a project <ArrowUpRight size={16} />
                </Link>
              </Magnetic>
            </div>
          </div>
        </Reveal>
        </div>
      )}

      {/* Studio Info — logo, directory & contact in a single row */}
      <div className="container-x relative z-10 py-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#0d0d12] ring-1 ring-white/10">
              <img src="/slogo.png" alt="Sarju Studio" className="h-7 w-7 object-contain" />
            </span>
            <div>
              <div className="font-display text-xl font-bold tracking-tight">SARJU STUDIO</div>
              <div className="eyebrow text-white/45">Digital Services Studio</div>
            </div>
          </div>

          {/* Directory */}
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {navLinks.map((x) => (
              <Link
                key={x.to}
                to={x.to}
                className="font-grotesk text-sm text-white/75 transition-colors hover:text-brand-rec"
              >
                {x.label}
              </Link>
            ))}
          </nav>

          {/* Contact icons */}
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="grid h-10 w-10 place-items-center rounded-full bg-[#0d0d12] ring-1 ring-white/10 text-brand-rec transition-colors hover:ring-white/30"
            >
              <Mail size={17} />
            </a>
            <a
              href={`tel:${profile.whatsappFull}`}
              aria-label="Call"
              className="grid h-10 w-10 place-items-center rounded-full bg-[#0d0d12] ring-1 ring-white/10 text-brand-1 transition-colors hover:ring-white/30"
            >
              <Phone size={17} />
            </a>
            <a
              href={`https://wa.me/${profile.whatsappFull.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="grid h-10 w-10 place-items-center rounded-full bg-[#0d0d12] ring-1 ring-white/10 text-[#25D366] transition-colors hover:ring-white/30"
            >
              <svg viewBox="0 0 32 32" width="17" height="17" aria-hidden="true">
                <path fill="currentColor" d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.4-1.404.087-.288.087-.575.043-.865-.13-.36-2.135-1.063-2.464-1.063z" />
                <path fill="currentColor" d="M16.003 0C7.171 0 .017 7.154.017 15.987c0 2.778.717 5.487 2.07 7.873L0 32l8.357-2.04a15.913 15.913 0 0 0 7.646 1.94h.007c8.825 0 16.01-7.155 16.01-15.987 0-4.27-1.685-8.27-4.733-11.273A15.946 15.946 0 0 0 16.003 0zm0 29.292h-.007a13.302 13.302 0 0 1-6.78-1.86l-.487-.288-5.04 1.225 1.345-4.913-.318-.503a13.27 13.27 0 0 1-2.04-7.107C2.677 8.62 8.658 2.642 16.01 2.642c3.55 0 6.886 1.382 9.395 3.89a13.232 13.232 0 0 1 3.89 9.402c.005 7.354-5.973 13.358-13.292 13.358z" />
              </svg>
            </a>
          </div>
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

      <div className="container-x relative z-10 hidden flex-col items-center justify-between gap-3 border-t border-white/10 py-5 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/40 md:flex md:flex-row">
        <div>
          © {new Date().getFullYear()} {profile.name} — All rights reserved.
        </div>
        <div>Cinematography · Design · Motion · Web</div>
        <button
          type="button"
          onClick={toTop}
          className="inline-flex items-center gap-2 transition-colors hover:text-brand-rec"
        >
          <ArrowUp size={13} /> Back to top
        </button>
      </div>
    </footer>
  );
}
