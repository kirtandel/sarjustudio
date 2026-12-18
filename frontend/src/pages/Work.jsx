import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Instagram, Lock, Clapperboard } from "lucide-react";
import { projects, socials } from "../data/mock";
import Marquee from "../components/motion/Marquee";
import Magnetic from "../components/motion/Magnetic";
import ServicesGallery from "../components/ServicesGallery";
import { Reveal, CharReveal } from "../components/motion/Reveal";
import FluxLines from "../components/backgrounds/FluxLines";
import FloatingLines from "../components/backgrounds/FloatingLines";
import useIsLightMode from "../hooks/useIsLightMode";

export default function Work() {
  const isLight = useIsLightMode();

  return (
    <main className="relative overflow-x-clip pt-20 md:pt-24">
      {/* ============================================================
          HERO
      ============================================================ */}
      <section className="relative overflow-hidden pb-12">
        <div className="pointer-events-none absolute inset-0">
          <FluxLines
            colors={["#FF3B1D", "#7C5CFF", "#C084FC"]}
            speed={0.42}
            scale={1.55}
            glow={1.7}
            rimWidth={0.22}
            lineWidth={1}
            flowDirection="down"
            lightMode={isLight}
            mixBlendMode={isLight ? "normal" : "screen"}
            opacity={isLight ? 0.25 : 0.42}
            mouseInteraction
            clickSwirl
          />
        </div>
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 relative z-10">
          <div className="eyebrow flex items-center gap-2.5 text-brand-rec">
            <Clapperboard size={13} /> Selected Archive // Cloudinary
          </div>

          <h1 className="mt-5 font-display text-[clamp(44px,8.5vw,136px)] font-extrabold uppercase leading-[0.88] tracking-tight">
            <CharReveal text="RECENT" delay={0.05} immediate />{" "}
            <span className="italic-accent grad-text lowercase font-normal">
              <CharReveal text="cuts." delay={0.22} immediate />
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-white/65 md:text-base">
            The work speaks first — a curated anthology of pre-wedding films, commercial shoots,
            aerial cinematography, graphic design, product photography, and web design. Each frame is
            streamed live from our Cloudinary archive.
          </p>
        </div>
      </section>

      {/* ============================================================
          MARQUEE STRIP
      ============================================================ */}
      <div className="border-y border-white/10 bg-base-2 py-4">
        <Marquee speed={32} className="mask-fade-x">
          {projects.map((p) => (
            <span
              key={p.id}
              className="mx-7 flex items-center gap-7 font-display text-2xl font-bold uppercase tracking-tight text-white/70 md:text-4xl"
            >
              {p.category}
              <span className="text-brand-rec">●</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* ============================================================
          ASYMMETRIC EDITORIAL ARCHIVE GRID
      ============================================================ */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <ServicesGallery />
      </section>

      {/* ============================================================
          CONFIDENTIALITY / NDA & CLIENT CHANNELS
      ============================================================ */}
      <section className="mx-auto max-w-[1440px] px-5 pb-24 md:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 card-featured p-8 md:p-14">
            <div className="pointer-events-none absolute inset-0">
              <FloatingLines
                linesGradient={["#FF3B1D", "#7C5CFF", "#C084FC"]}
                enabledWaves={["top", "middle", "bottom"]}
                lineCount={[5, 7, 5]}
                lineDistance={[6, 5, 6]}
                lineWidth={1.4}
                glow={1.5}
                brightness={1.3}
                topWavePosition={{ x: 6, y: 0.35, rotate: -0.18 }}
                middleWavePosition={{ x: 3, y: 0, rotate: 0.12 }}
                bottomWavePosition={{ x: 1.5, y: -0.35, rotate: -0.22 }}
                bendStrength={-0.45}
                lightMode={isLight}
                mixBlendMode="normal"
                opacity={isLight ? 0.3 : 0.65}
                interactive
                clickSwirl
              />
            </div>
            <div className="relative z-10">
              <div className="eyebrow flex items-center gap-2.5 text-white/60">
                <Lock size={13} className="text-brand-rec" /> A Note on Confidentiality
              </div>
              <h3 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-[0.98] tracking-tight md:text-5xl">
                Some of the best work never makes it to a public reel.
              </h3>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-white/65 md:text-base">
                I regularly work on government projects, hospital shoots, and private commercial
                content that I can&apos;t showcase publicly due to NDAs and client policies. Happy to
                walk you through similar projects on a private call.
              </p>

              <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {socials.map((s) => (
                  <a
                    key={s.handle}
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-brand-rec/60"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 font-grotesk text-sm font-semibold">
                        <Instagram size={14} className="shrink-0 text-brand-rec" />
                        <span className="truncate">{s.label}</span>
                      </div>
                      <div className="mt-0.5 truncate font-mono-tech text-[11px] text-white/45">
                        {s.handle}
                      </div>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-white/35 transition-transform duration-300 group-hover:rotate-45 group-hover:text-brand-rec"
                    />
                  </a>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <p className="text-xs italic text-white/50">…and many more private projects.</p>
                <Magnetic strength={0.25}>
                  <Link to="/contact" className="btn-cinema">
                    Request private reel <ArrowUpRight size={15} />
                  </Link>
                </Magnetic>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
