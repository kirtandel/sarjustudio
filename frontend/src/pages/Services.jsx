import React from "react";
import { Link } from "react-router-dom";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { services } from "../data/mock";
import Marquee from "../components/motion/Marquee";
import ServicesIndex from "../components/ServicesIndex";
import ServicesGallery from "../components/ServicesGallery";
import { Reveal, CharReveal } from "../components/motion/Reveal";
import FluxLines from "../components/backgrounds/FluxLines";
import useIsLightMode from "../hooks/useIsLightMode";

export default function Services() {
  const isLight = useIsLightMode();

  return (
    <main className="relative overflow-x-clip pt-20 md:pt-24">
      {/* ============================================================
          HERO
      ============================================================ */}
      <section className="relative flex min-h-[42svh] flex-col justify-center overflow-hidden pb-12 pt-4 md:min-h-[48svh] md:pb-16 md:pt-8">
        <div className="pointer-events-none absolute inset-0">
          <FluxLines
            colors={["#FF3B1D", "#7C5CFF", "#C084FC"]}
            speed={0.42}
            scale={1.5}
            glow={1.85}
            rimWidth={0.22}
            lineWidth={1.1}
            flowDirection="down"
            lightMode={isLight}
            mixBlendMode={isLight ? "normal" : "screen"}
            opacity={isLight ? 0.28 : 0.45}
            mouseInteraction
            clickSwirl
          />
        </div>
        <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 relative z-10">
          <div className="eyebrow flex items-center gap-2.5 text-brand-rec">
            <Sparkles size={13} /> Studio Services // {services.length} Services
          </div>

          <h1 className="mt-5 font-display text-[clamp(36px,10vw,124px)] font-extrabold uppercase leading-[0.88] tracking-tight">
            <CharReveal text="CRAFTED" delay={0.05} immediate />{" "}
            <span className="italic-accent grad-text lowercase font-normal">
              <CharReveal text="for every" delay={0.2} immediate />
            </span>
            <span className="block">
              <CharReveal text="STORY." delay={0.34} immediate />
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-sm leading-relaxed text-white/65 md:text-base">
            A full-service digital creation studio offering end-to-end visual production — from
            concept and shooting to color grading, motion graphics, and custom web deployment.
          </p>
        </div>
      </section>

      {/* ============================================================
          MARQUEE BAND
      ============================================================ */}
      <div className="border-y border-white/10 bg-base-2 py-4">
        <Marquee speed={32} className="mask-fade-x">
          {services.map((s) => (
            <span
              key={s.title}
              className="mx-7 flex items-center gap-7 font-display text-2xl font-bold uppercase tracking-tight text-white/70 md:text-4xl"
            >
              {s.title}
              <span className="text-brand-rec">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* ============================================================
          SERVICE SHOWCASE — CLOUDINARY (ss_services.json)
      ============================================================ */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <div>
          <div className="eyebrow flex items-center gap-2.5 text-brand-rec">
            Visual Anthology // Services
          </div>
          <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-[0.92] tracking-tight md:text-6xl">
            Our <span className="italic-accent grad-text lowercase font-normal">services.</span>
          </h2>
        </div>

        <ServicesGallery
          className="mt-14"
          gridClassName="grid-cols-2 lg:grid-cols-5"
        />
      </section>

      {/* ============================================================
          FULL DISCIPLINE INDEX — COMPACT LIST
      ============================================================ */}
      <section className="mx-auto max-w-[1440px] px-5 pb-20 md:px-10 md:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="eyebrow text-brand-rec">
              Full Offering // {String(services.length).padStart(2, "0")} Services
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
              Every <span className="italic-accent grad-text lowercase font-normal">discipline.</span>
            </h2>
          </div>
          <Link to="/contact" className="btn-ghost" data-cursor="BRIEF">
            Start a brief <ArrowUpRight size={15} />
          </Link>
        </div>

        <ServicesIndex className="mt-10" />
      </section>

      {/* ============================================================
          CTA
      ============================================================ */}
      <section className="mx-auto max-w-[1440px] px-5 pb-24 md:px-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 card-featured p-8 md:p-14">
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
            <div className="relative z-10 grid items-end gap-8 md:grid-cols-2">
              <div>
                <div className="eyebrow text-brand-rec">Custom Packages</div>
                <h3 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-5xl">
                  Need a custom monthly retainer or shoot?
                </h3>
              </div>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <Link to="/contact" className="btn-cinema">
                  Start a brief <ArrowUpRight size={15} />
                </Link>
                <Link to="/work" className="btn-ghost">
                  Explore archive
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
