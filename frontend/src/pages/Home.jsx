import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Play,
  Quote,
  ArrowLeft,
  ArrowRight,
  Lock,
  Instagram,
  Sparkles,
  Globe,
  Palette,
  Wand2,
  Package,
  Film,
} from "lucide-react";
import { profile, tools, testimonials, socials } from "../data/mock";
import { fetchServicesGallery } from "../services/cloudinary";
import Marquee from "../components/motion/Marquee";
import Magnetic from "../components/motion/Magnetic";
import { serviceLabel } from "../components/ServicesGallery";
import CountUp from "../components/motion/CountUp";
import { Reveal, CharReveal, EASE } from "../components/motion/Reveal";
import FluxLines from "../components/backgrounds/FluxLines";
import FloatingLines from "../components/backgrounds/FloatingLines";
import useIsLightMode from "../hooks/useIsLightMode";

gsap.registerPlugin(ScrollTrigger);

/* The six studio disciplines — the "Visual anthology" teaser on the home page. */
const HOME_DISCIPLINES = [
  {
    label: "Website Development",
    slug: "website-development",
    discipline: "Web",
    color: "#22D3EE",
    blurb: "Live client sites, built and shipped end to end.",
    icon: Globe,
  },
  {
    label: "AI Images",
    slug: "ai",
    discipline: "AI Content",
    color: "#C084FC",
    blurb: "Concept-driven synthetic frames, refined by hand.",
    icon: Sparkles,
  },
  {
    label: "Graphic Design",
    slug: "graphics",
    discipline: "Design",
    color: "#FF7A1A",
    blurb: "Posters, thumbnails and brand visuals.",
    icon: Palette,
  },
  {
    label: "Photo Edit",
    slug: "photo-edit",
    discipline: "Retouching",
    color: "#F59E0B",
    blurb: "Cinematic retouching and colour grading.",
    icon: Wand2,
  },
  {
    label: "Product Shoot",
    slug: "product-shoot",
    discipline: "Studio",
    color: "#EF4444",
    blurb: "Studio-lit product photography and 360° visuals.",
    icon: Package,
  },
  {
    label: "Video Editing",
    slug: "video",
    discipline: "Post",
    color: "#7C5CFF",
    blurb: "Story-first cuts, colour and sound.",
    icon: Film,
  },
];

export default function Home() {
  const isLight = useIsLightMode();
  const manifestoRef = useRef(null);
  const [heroImages, setHeroImages] = useState([]);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [activeQuoteIdx, setActiveQuoteIdx] = useState(0);
  const [timecode, setTimecode] = useState("00:00:00:00");

  // Subtle SMPTE-like running timecode in hero header
  useEffect(() => {
    let frame = 0;
    const id = setInterval(() => {
      frame = (frame + 1) % (24 * 60 * 60);
      const ff = String(frame % 24).padStart(2, "0");
      const ss = String(Math.floor(frame / 24) % 60).padStart(2, "0");
      const mm = String(Math.floor(frame / (24 * 60)) % 60).padStart(2, "0");
      setTimecode(`01:${mm}:${ss}:${ff}`);
    }, 125);
    return () => clearInterval(id);
  }, []);

  // Load hero viewfinder images from the Cloudinary ss_services manifest
  useEffect(() => {
    let active = true;
    fetchServicesGallery().then((imgs) => {
      if (active) setHeroImages(imgs);
    });
    return () => {
      active = false;
    };
  }, []);

  // Plain index swap for the hero preview (no transition / motion)
  useEffect(() => {
    if (heroImages.length < 2) return;
    const id = setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % heroImages.length);
    }, 4200);
    return () => clearInterval(id);
  }, [heroImages.length]);

  // GSAP ScrollTrigger Choreography (Manifesto Scrub + Pinned Horizontal Gallery)
  useEffect(() => {
    const mm = gsap.matchMedia();

    // 1. Word-by-word manifesto illumination
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (manifestoRef.current) {
        const words = manifestoRef.current.querySelectorAll(".manifesto-word");
        if (words.length) {
          gsap.fromTo(
            words,
            { opacity: 0.18 },
            {
              opacity: 1,
              stagger: 0.04,
              ease: "none",
              scrollTrigger: {
                trigger: manifestoRef.current,
                start: "top 78%",
                end: "bottom 55%",
                scrub: 0.6,
              },
            }
          );
        }
      }
    });

    return () => mm.revert();
  }, []);

  const manifestoWords = profile.longIntro.split(" ");
  const heroImage = heroImages.length ? heroImages[activeSlideIdx % heroImages.length] : null;

  return (
    <main className="relative overflow-x-clip">
      {/* ============================================================
          ACT I — ART-DIRECTED CINEMA HERO
      ============================================================ */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pb-10 pt-16 md:px-10 md:pb-12 md:pt-20">
        {/* Interactive WebGL FluxLines background */}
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

        {/* Top Telemetry Bar */}
        <div className="relative mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4 font-mono-tech text-[10px] uppercase tracking-[0.26em] text-white/50">
          <span className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-brand-rec animate-pulse" />
            REC ● {timecode}
          </span>
          <span className="hidden sm:inline">{profile.role} — {profile.location}</span>
        </div>

        {/* Main Asymmetric Composition */}
        <div className="relative mx-auto my-auto grid w-full max-w-[1440px] items-center gap-10 py-8 lg:grid-cols-12 lg:gap-8">
          {/* Oversized Kinetic Typography */}
          <div className="lg:col-span-8">
            <div className="mb-4 flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.26em] text-brand-rec">
              <span>00 / Director&apos;s Cut</span>
              <span className="h-px w-10 bg-brand-rec/60" />
            </div>

            <h1 className="font-display text-[clamp(44px,8.2vw,136px)] font-extrabold uppercase leading-[0.87] tracking-tight">
              <span className="block">
                <CharReveal text="WE CUT" delay={0.08} stagger={0.025} immediate />
              </span>
              <span className="block">
                <CharReveal text="FRAMES" delay={0.22} stagger={0.025} immediate />
              </span>
              <span className="mt-1 flex flex-wrap items-baseline gap-x-4 md:gap-x-6">
                <CharReveal text="THAT MOVE" delay={0.36} stagger={0.022} immediate />
                <span className="italic-accent grad-text text-[1.12em] font-normal lowercase tracking-normal">
                  <CharReveal text="people." delay={0.54} stagger={0.025} immediate />
                </span>
              </span>
            </h1>

            <div className="mt-8 grid items-end gap-6 sm:grid-cols-12">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.72, duration: 0.7, ease: EASE }}
                className="max-w-lg text-sm leading-relaxed text-white/65 sm:col-span-7 md:text-base"
              >
                {profile.intro}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.84, duration: 0.7, ease: EASE }}
                className="flex flex-wrap items-center gap-3 sm:col-span-5 sm:justify-end lg:justify-start"
              >
                <Magnetic strength={0.28}>
                  <Link to="/work" className="btn-cinema" data-cursor="EXPLORE">
                    <Play size={14} fill="currentColor" /> Enter Archive
                  </Link>
                </Magnetic>
                <Magnetic strength={0.25}>
                  <Link to="/contact" className="btn-ghost" data-cursor="BRIEF">
                    Book Studio <ArrowUpRight size={15} />
                  </Link>
                </Magnetic>
              </motion.div>
            </div>
          </div>

          {/* Interactive Cinema Viewfinder Composition */}
          <div className="hidden md:block lg:col-span-4">
            <div className="relative mx-auto max-w-[360px] lg:ml-auto lg:mr-0">
              <div className="relative block aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 bg-panel shadow-[0_30px_90px_rgba(0,0,0,0.45)]">
                {/* Featured still preview — plain swap, no transition */}
                {heroImage && (
                  <img
                    src={heroImage.thumbUrl || heroImage.url}
                    alt={serviceLabel(heroImage)}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                )}

                {/* Viewfinder HUD Overlay */}
                <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between bg-gradient-to-t from-black/80 via-transparent to-black/35 p-4 text-white keep-dark">
                  <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.22em]">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/50 px-2.5 py-1 backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-rec animate-pulse" />
                      {heroImage ? serviceLabel(heroImage) : "Sarju Studio"}
                    </span>
                    <span className="text-white/70">9:16 // 4K</span>
                  </div>

                  {/* Subtle viewfinder corner brackets */}
                  <div className="pointer-events-none absolute inset-3">
                    <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-white/40" />
                    <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-white/40" />
                    <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white/40" />
                    <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-white/40" />
                  </div>

                </div>
              </div>

              {/* Rotating Studio Stamp */}
              <div className="pointer-events-none absolute -bottom-8 -left-8 hidden h-28 w-28 sm:block">
                <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow">
                  <defs>
                    <path
                      id="stampCircle"
                      d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                    />
                  </defs>
                  <text className="fill-white/55 text-[6.8px] font-mono-tech uppercase tracking-[0.23em]">
                    <textPath href="#stampCircle">
                      • SARJU STUDIO • FILMS • DESIGN • WEB •
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue + Quick Discipline Ticker */}
        <div className="relative mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 pt-4">
          <div className="flex items-center gap-3 font-mono-tech text-[10px] uppercase tracking-[0.26em] text-white/45">
            <span className="inline-block h-8 w-px bg-gradient-to-b from-brand-rec to-transparent" />
            Scroll to direct
          </div>
          <div className="hidden items-center gap-6 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/45 md:flex">
            <span>Commercial</span>
            <span>·</span>
            <span>Design</span>
            <span>·</span>
            <span>Web</span>
          </div>
        </div>
      </section>

      {/* ============================================================
          KINETIC DISCIPLINE MARQUEE
      ============================================================ */}
      <div className="border-y border-white/10 bg-base-2 py-5">
        <Marquee speed={30} className="mask-fade-x">
          {[
            "Commercial Reels",
            "Product Shoots",
            "Graphic Design",
            "AI Visuals",
            "Website Design",
          ].map((item, idx) => (
            <span
              key={idx}
              className="mx-7 flex items-center gap-7 font-display text-2xl font-bold uppercase tracking-tight text-white/75 md:text-4xl"
            >
              {item}
              <span className="text-brand-rec">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      {/* ============================================================
          ACT II — SCROLL-SCRUBBED STUDIO MANIFESTO & TELEMETRY
      ============================================================ */}
      <section className="relative overflow-hidden py-24 md:py-36">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                <div className="eyebrow flex items-center gap-2.5 text-brand-rec">
                  <Sparkles size={13} /> 01 // Philosophy
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold tracking-tight md:text-3xl">
                  Built on rhythm, story &amp; craft.
                </h2>
                <Link
                  to="/about"
                  className="mt-6 inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/65 transition-colors hover:text-brand-rec"
                >
                  Read Studio Story <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-9">
              <p
                ref={manifestoRef}
                className="font-display text-2xl font-semibold leading-[1.22] tracking-tight text-white md:text-4xl lg:text-[44px]"
              >
                {manifestoWords.map((w, i) => (
                  <span key={i} className="manifesto-word inline-block mr-[0.28em]">
                    {w}
                  </span>
                ))}
              </p>

              {/* Telemetry Numbers Strip */}
              <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
                {[
                  { to: profile.experienceYears, suffix: "+", label: "Years Crafting" },
                  { to: profile.projectsDelivered, suffix: "+", label: "Projects Delivered" },
                  { to: profile.happyClients, suffix: "+", label: "Happy Clients" },
                  { to: profile.hoursEdited, suffix: "+", label: "Hours Edited" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-base p-6 md:p-8">
                    <div className="font-display text-4xl font-bold tracking-tight grad-text md:text-5xl">
                      <CountUp to={stat.to} suffix={stat.suffix} />
                    </div>
                    <div className="eyebrow mt-3 text-white/50">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          ACT III — SELECTED WORKS (CLOUDINARY GALLERY)
      ============================================================ */}
      <section className="relative border-y border-white/10 bg-base-2 py-20 md:py-28">
        <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="eyebrow flex items-center gap-2.5 text-brand-rec">
                02 // Work
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight md:text-5xl">
                Visual <span className="italic-accent grad-text lowercase font-normal">anthology</span>
              </h2>
            </div>

            <Link to="/work" className="btn-ghost !py-2 !px-4 !text-[10px] sm:!py-2.5 sm:!px-5 sm:!text-[11px]" data-cursor="ALL">
              Full Index <ArrowUpRight size={14} />
            </Link>
          </div>

          {/* Discipline Index — auto-moving horizontal carousel (pauses on hover) */}
          <div className="mask-fade-x relative mt-14 overflow-hidden md:-mx-10">
            <div
              className="flex w-max animate-marquee-rev hover:[animation-play-state:paused]"
              style={{ animationDuration: "48s" }}
            >
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0" aria-hidden={copy === 1 || undefined}>
                  {HOME_DISCIPLINES.map((d, i) => {
                    const Icon = d.icon;
                    return (
                      <Link
                        key={d.slug}
                        to={`/work/${d.slug}`}
                        data-cursor="VIEW"
                        className="group relative mr-5 flex min-h-[150px] w-[74vw] shrink-0 flex-col overflow-hidden rounded-3xl border border-white/10 bg-panel p-5 sm:w-[52vw] md:mr-6 md:min-h-[170px] lg:w-[30vw] xl:w-[24rem]"
                      >
                        {/* Accent tint wash on hover */}
                        <span
                          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                          style={{ background: `linear-gradient(155deg, ${d.color}22, transparent 62%)` }}
                          aria-hidden="true"
                        />
                        {/* Corner glow */}
                        <span
                          className="pointer-events-none absolute -right-16 -top-20 h-52 w-52 rounded-full opacity-40 blur-3xl"
                          style={{ background: d.color }}
                          aria-hidden="true"
                        />

                        {/* Header — icon badge + accent index (top right) */}
                        <div className="relative flex items-start justify-between">
                          <span
                            className="grid h-10 w-10 place-items-center rounded-xl text-white shadow-lg transition-transform duration-500 group-hover:scale-110"
                            style={{ background: d.color }}
                          >
                            <Icon size={18} />
                          </span>
                          <span
                            className="select-none font-display text-4xl font-black leading-none opacity-50"
                            style={{ color: d.color }}
                            aria-hidden="true"
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <div className="relative mt-auto pt-5">
                          <span className="eyebrow text-white/45">{d.discipline}</span>
                          <h3 className="mt-1.5 font-display text-xl font-bold tracking-tight md:text-2xl">
                            {d.label}
                          </h3>
                        </div>

                        <div className="relative mt-4">
                          <span className="block h-px w-full overflow-hidden bg-white/10">
                            <span
                              className="block h-full w-0 transition-all duration-500 ease-out group-hover:w-full"
                              style={{ background: d.color }}
                            />
                          </span>
                          <span className="mt-3 inline-flex items-center gap-2 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/55 transition-colors group-hover:text-white">
                            View Collection
                            <ArrowUpRight
                              size={13}
                              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                          </span>
                        </div>

                        {/* Travelling accent border (hover) */}
                        <span
                          aria-hidden="true"
                          className="card-border-spin pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                          style={{
                            padding: "1.5px",
                            background: `conic-gradient(from var(--card-angle), transparent 0deg, ${d.color} 70deg, transparent 150deg, transparent 210deg, ${d.color} 290deg, transparent 360deg)`,
                            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                            WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                            maskComposite: "exclude",
                            WebkitMaskComposite: "xor",
                          }}
                        />
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          ACT V — STUDIO ARSENAL + CLIENT VOICES + NDA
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
            amplitude={1.1}
            topWavePosition={{ x: 6, y: 0.35, rotate: -0.18 }}
            middleWavePosition={{ x: 3, y: 0, rotate: 0.12 }}
            bottomWavePosition={{ x: 1.5, y: -0.35, rotate: -0.22 }}
            bendStrength={-0.45}
            lightMode={isLight}
            mixBlendMode="normal"
            opacity={isLight ? 0.34 : 0.7}
            interactive
            clickSwirl
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="eyebrow text-white/45">04 // Studio Arsenal</div>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight md:text-5xl">
            Production <span className="italic-accent grad-text lowercase font-normal">toolchain</span>
          </h2>
        </div>

        <Marquee speed={28} className="relative z-10 mt-8 border-y border-white/10 py-5 mask-fade-x">
          {tools.map((t) => (
            <div
              key={t.name}
              className="mx-3 flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-panel px-5 py-2.5"
            >
              <span className="font-mono-tech text-[10px] font-semibold text-brand-rec">{t.code}</span>
              <span className="font-grotesk text-sm font-medium md:text-base">{t.name}</span>
            </div>
          ))}
        </Marquee>

        {/* Client Voices Interactive Stage */}
        <div className="relative z-10 mx-auto mt-20 max-w-[1440px] px-5 md:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="eyebrow flex items-center gap-2 text-brand-rec">
                <Quote size={13} /> 05 // Client Voices ({String(activeQuoteIdx + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")})
              </div>

              <div className="mt-6 min-h-[200px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={testimonials[activeQuoteIdx].name}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <blockquote className="font-display text-2xl font-semibold leading-[1.2] tracking-tight md:text-4xl">
                      &ldquo;{testimonials[activeQuoteIdx].quote}&rdquo;
                    </blockquote>
                    <div className="mt-6 flex items-center gap-4">
                      <span className="h-px w-8 bg-brand-rec" />
                      <div>
                        <div className="font-grotesk font-semibold">{testimonials[activeQuoteIdx].name}</div>
                        <div className="eyebrow text-white/45">{testimonials[activeQuoteIdx].role}</div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveQuoteIdx((i) => (i - 1 + testimonials.length) % testimonials.length)
                  }
                  aria-label="Previous testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-brand-rec hover:text-brand-rec"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveQuoteIdx((i) => (i + 1) % testimonials.length)}
                  aria-label="Next testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:border-brand-rec hover:text-brand-rec"
                >
                  <ArrowRight size={16} />
                </button>
                <div className="ml-3 flex gap-1.5">
                  {testimonials.map((t, idx) => (
                    <button
                      key={t.name}
                      type="button"
                      onClick={() => setActiveQuoteIdx(idx)}
                      aria-label={`View quote by ${t.name}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === activeQuoteIdx ? "w-8 bg-brand-rec" : "w-2 bg-white/20 hover:bg-white/45"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Confidentiality + Real Instagram Channels */}
            <div className="lg:col-span-5">
              <Reveal>
                <div className="rounded-3xl border border-white/10 card-featured p-7 md:p-9">
                  <div className="eyebrow flex items-center gap-2 text-white/60">
                    <Lock size={13} className="text-brand-rec" /> Confidential Projects
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight md:text-3xl">
                    Some of the sharpest work never hits a public reel.
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/65">
                    We regularly handle confidential government awareness campaigns, hospital shoots, and
                    private brand content under NDA. Happy to share relevant work on a private call.
                  </p>

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <div className="eyebrow text-white/45">Active Client Channels</div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {socials.map((s) => (
                        <a
                          key={s.handle}
                          href={s.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs text-white/80 transition-colors hover:border-brand-rec hover:text-white"
                        >
                          <Instagram size={12} className="text-brand-rec" />
                          {s.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}
