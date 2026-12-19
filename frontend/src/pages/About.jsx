import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  Sparkles,
  Scissors,
  ArrowUpRight,
  Award,
  Globe2,
  Headphones,
  Clapperboard,
  Camera,
  Video,
  Palette,
  Instagram,
  Monitor,
  Package,
  Wand2,
  Image,
} from "lucide-react";
import { profile, tools, journey } from "../data/mock";
import Marquee from "../components/motion/Marquee";
import Magnetic from "../components/motion/Magnetic";
import { Reveal, CharReveal, EASE } from "../components/motion/Reveal";
import FluxLines from "../components/backgrounds/FluxLines";
import FloatingLines from "../components/backgrounds/FloatingLines";
import useIsLightMode from "../hooks/useIsLightMode";

const skills = [
  {
    icon: Monitor,
    title: "Website Designing",
    desc: "Modern, responsive website design and development. Beautiful UI/UX that represents your brand and converts visitors.",
  },
  {
    icon: Package,
    title: "Product Shoots",
    desc: "Professional product photography and videography for e-commerce, brands and marketing campaigns.",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    desc: "Posters, thumbnails, brand kits and motion graphics built in Photoshop, Lightroom and After Effects.",
  },
  {
    icon: Video,
    title: "Video Editing",
    desc: "Colour grading, sound design, motion graphics and full post-production for films, reels and ad films.",
  },
  {
    icon: Image,
    title: "Photo Editing",
    desc: "Retouching, colour correction and background removal — turning raw shots into polished, print-ready visuals.",
  },
  {
    icon: Wand2,
    title: "AI Contents",
    desc: "AI-generated images and AI-enhanced designs for modern creative projects and fast campaign turnarounds.",
  },
  {
    icon: Instagram,
    title: "Instagram Management",
    desc: "End-to-end content creation, scheduling and editing for multiple Instagram pages. Reels, posts, stories — done right.",
  },
  {
    icon: Camera,
    title: "Commercial Content",
    desc: "Brand reels, product launches and ad films designed to convert. Punchy cuts, bold typography, modern motion design.",
  },
  {
    icon: Scissors,
    title: "Reels Editing",
    desc: "Scroll-stopping short-form edits — trendy transitions, music sync and punchy effects built for Instagram Reels.",
  },
];

const statCards = [
  { icon: Award, label: "Experience", value: `${profile.experienceYears}+ years` },
  { icon: Clapperboard, label: "Projects", value: `${profile.projectsDelivered}+ delivered` },
  { icon: Globe2, label: "Reach", value: "Global clients" },
  { icon: Headphones, label: "Mode", value: "Full-time freelance" },
];

export default function About() {
  const isLight = useIsLightMode();
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  return (
    <main className="relative overflow-x-clip pt-20 md:pt-24">
      {/* ============================================================
          HERO
      ============================================================ */}
      <section className="relative overflow-hidden pb-14">
        <div className="pointer-events-none absolute inset-0">
          <FluxLines
            colors={["#FF3B1D", "#7C5CFF", "#C084FC"]}
            speed={0.4}
            scale={1.55}
            glow={1.7}
            rimWidth={0.22}
            lineWidth={1}
            flowDirection="down"
            lightMode={isLight}
            mixBlendMode={isLight ? "normal" : "screen"}
            opacity={isLight ? 0.24 : 0.42}
            mouseInteraction
            clickSwirl
          />
        </div>
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 relative z-10">
          <div className="eyebrow flex items-center gap-2.5 text-brand-rec">
            <Sparkles size={13} /> About // The Studio
          </div>
          <h1 className="mt-5 font-display text-[clamp(40px,8.2vw,134px)] font-extrabold uppercase leading-[0.88] tracking-tight">
            <CharReveal text="THE CREATOR" delay={0.05} immediate />
            <span className="block">
              <CharReveal text="BEHIND THE" delay={0.22} immediate />{" "}
              <span className="italic-accent grad-text lowercase font-normal">
                <CharReveal text="cuts." delay={0.38} immediate />
              </span>
            </span>
          </h1>
        </div>
      </section>

      {/* ============================================================
          EDITORIAL INTRO + ASYMMETRIC METRICS
      ============================================================ */}
      <section className="mx-auto max-w-[1440px] px-5 pb-20 md:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="font-display text-xl font-semibold leading-[1.35] tracking-tight md:text-3xl">
              {profile.longIntro}
            </p>
            <p className="mt-6 text-sm leading-relaxed text-white/65 md:text-base">
              I take on projects across{" "}
              <span className="text-white font-medium">
                commercial content, government projects, event shoots, Instagram management, graphic
                design, AI visuals, product shoots and website development
              </span>
              . I manage content for multiple Instagram pages and serve both government and private
              commercial clients worldwide.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Magnetic strength={0.25}>
                <Link to="/work" className="btn-cinema">
                  Explore Archive <ArrowUpRight size={16} />
                </Link>
              </Magnetic>
              <Link to="/contact" className="btn-ghost">
                Get in touch
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-5 space-y-5">
            <div className="grid grid-cols-2 gap-3">
              {statCards.map((s) => (
                <div key={s.label} className="card-surface p-5">
                  <s.icon size={18} className="text-brand-rec" />
                  <div className="eyebrow mt-3 text-white/45">{s.label}</div>
                  <div className="mt-1 font-display text-xl font-bold tracking-tight">{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          ARSENAL MARQUEE
      ============================================================ */}
      <section className="border-y border-white/10 bg-base-2 py-7">
        <div className="mx-auto mb-5 max-w-[1440px] px-5 md:px-10">
          <span className="eyebrow text-white/45">My Arsenal // Tools &amp; Software</span>
        </div>
        <Marquee speed={32} className="mask-fade-x">
          {tools.map((t) => (
            <span
              key={t.name}
              className="mx-3 inline-flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-panel px-5 py-2.5 font-grotesk text-base font-medium"
            >
              <span className="font-mono-tech text-[10px] font-semibold text-brand-rec">{t.code}</span>
              {t.name}
            </span>
          ))}
        </Marquee>
      </section>

      {/* ============================================================
          SKILLS & EXPERTISE
      ============================================================ */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10 md:py-28">
        <Reveal>
          <div className="eyebrow text-brand-rec">Capabilities</div>
          <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-5xl">
            What I <span className="italic-accent grad-text lowercase font-normal">bring</span> to the table.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((s, idx) => (
            <div key={s.title} className="group bg-base p-7 transition-colors hover:bg-base-2">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 text-brand-rec transition-colors group-hover:border-brand-rec group-hover:bg-brand-rec group-hover:text-white">
                  <s.icon size={19} />
                </span>
                <span className="font-mono-tech text-[10px] text-white/35">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          TIMELINE (2023 — 2026)
      ============================================================ */}
      <section className="relative overflow-hidden border-y border-white/10 bg-base-2 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0">
          <FloatingLines
            linesGradient={["#FF3B1D", "#7C5CFF", "#C084FC"]}
            enabledWaves={["top", "middle", "bottom"]}
            lineCount={[6, 8, 6]}
            lineDistance={[6, 5, 6]}
            lineWidth={1.45}
            glow={1.55}
            brightness={1.3}
            topWavePosition={{ x: 6, y: 0.35, rotate: -0.18 }}
            middleWavePosition={{ x: 3, y: 0, rotate: 0.12 }}
            bottomWavePosition={{ x: 1.5, y: -0.35, rotate: -0.22 }}
            bendStrength={-0.45}
            lightMode={isLight}
            mixBlendMode="normal"
            opacity={isLight ? 0.3 : 0.68}
            interactive
            clickSwirl
          />
        </div>
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10">
          <Reveal>
            <div className="eyebrow text-brand-rec">The Journey // 2023 — 2026</div>
            <h2 className="mt-3 font-display text-3xl font-bold uppercase tracking-tight md:text-5xl">
              From creator to{" "}
              <span className="italic-accent grad-text lowercase font-normal">digital studio.</span>
            </h2>
          </Reveal>

          <div ref={timelineRef} className="relative mt-16 pl-9 md:pl-0">
            <div className="absolute left-3 top-0 h-full w-px bg-white/10 md:left-1/2" />
            <motion.div
              style={{ scaleY: lineScale }}
              className="absolute left-3 top-0 h-full w-px origin-top bg-gradient-to-b from-brand-rec via-brand-1 to-brand-2 md:left-1/2"
            />

            <div className="space-y-12">
              {journey.map((j, i) => (
                <motion.div
                  key={j.year}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-70px" }}
                  transition={{ duration: 0.6, ease: EASE }}
                  className="relative md:grid md:grid-cols-2 md:gap-14"
                >
                  <span className="absolute -left-[30px] top-2 grid h-5 w-5 place-items-center rounded-full border border-white/20 bg-base md:left-1/2 md:-translate-x-1/2">
                    <span className="h-2 w-2 rounded-full bg-brand-rec" />
                  </span>

                  <div className={i % 2 ? "md:order-2 md:pl-14" : "md:pr-14 md:text-right"}>
                    <div className="font-display text-5xl font-bold leading-none grad-text md:text-6xl">
                      {j.year}
                    </div>
                    <div className="mt-2 font-grotesk text-lg font-semibold tracking-tight">
                      {j.title}
                    </div>
                  </div>

                  <div className={`mt-3 md:mt-0 ${i % 2 ? "md:pr-14 md:text-right" : "md:pl-14"}`}>
                    <div className="card-surface inline-block p-6 text-left">
                      <p className="text-sm leading-relaxed text-white/70 md:text-base">{j.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          COMMUNITY VOLUNTEERING
      ============================================================ */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-10">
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
            <div className="relative z-10">
              <div className="eyebrow text-brand-rec">Community Work</div>
              <h3 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight md:text-5xl">
                Beyond editing, I give back.
              </h3>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
                I am also an audio-visual volunteer at{" "}
                <a
                  href="https://www.baps.org/home.aspx"
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-brand-rec underline decoration-brand-rec/40 underline-offset-4 hover:text-white"
                >
                  BAPS Swaminarayan Sanstha
                </a>
                , contributing to community projects and cultural events through my digital skills.
              </p>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
