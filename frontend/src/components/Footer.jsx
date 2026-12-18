import React from "react";
import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { profile, socials } from "../data/mock";
import Marquee from "./motion/Marquee";
import Magnetic from "./motion/Magnetic";
import { Reveal } from "./motion/Reveal";
import FloatingLines from "./backgrounds/FloatingLines";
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
  const toTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.3 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const waHref = `https://wa.me/${profile.whatsappFull.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hi Sarju Studio! I'd love to discuss a project with you."
  )}`;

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

      {/* Giant Final Call-To-Action Strip */}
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
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost btn-ghost-whatsapp"
                data-cursor="CHAT"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Studio Info Grid */}
      <div className="container-x relative z-10 border-t border-white/10 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img src="/slogo.png" alt="Sarju Studio" className="h-10 w-10 object-contain" />
              <div>
                <div className="font-display text-xl font-bold tracking-tight">SARJU STUDIO</div>
                <div className="eyebrow text-white/45">Digital Creation Studio</div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">{profile.intro}</p>
            <button
              type="button"
              onClick={toTop}
              className="mt-6 inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-white/55 transition-colors hover:text-brand-rec"
            >
              <ArrowUp size={14} /> Back to top
            </button>
          </div>

          <div className="md:col-span-3">
            <div className="eyebrow text-white/40">Directory</div>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((x) => (
                <li key={x.to}>
                  <Link
                    to={x.to}
                    className="font-grotesk text-sm text-white/75 transition-colors hover:text-brand-rec"
                  >
                    {x.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="eyebrow text-white/40">Direct Contact</div>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li className="flex items-center gap-3">
                <Mail size={15} className="shrink-0 text-brand-rec" />
                <a href={`mailto:${profile.email}`} className="break-all transition-colors hover:text-white">
                  {profile.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="shrink-0 text-brand-1" />
                <a href={`tel:${profile.whatsappFull}`} className="transition-colors hover:text-white">
                  {profile.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={15} className="shrink-0 text-[#25D366]" />
                <span>{profile.location}</span>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {socials.slice(0, 3).map((s) => (
                <a
                  key={s.handle}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/10 px-3 py-1 font-mono-tech text-[10px] text-white/60 transition-colors hover:border-brand-rec hover:text-white"
                >
                  {s.handle}
                </a>
              ))}
              <a
                href={waHref}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="inline-flex items-center gap-1 rounded-full border border-[#25D366]/40 px-3 py-1 font-mono-tech text-[10px] text-[#25D366] transition-colors hover:bg-[#25D366]/10"
              >
                <MessageCircle size={11} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic Wordmark Marquee */}
      <div className="relative z-10 border-t border-white/10">
        <Marquee speed={36} className="py-5 mask-fade-x">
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
