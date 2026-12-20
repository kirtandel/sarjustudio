import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Instagram, Lock, Clapperboard, FolderOpen } from "lucide-react";
import { projects, socials, workCategorySlugs, WEBSITE_PROJECTS, websiteShotUrl } from "../data/mock";
import { fetchCategoryMedia } from "../services/cloudinary";
import Marquee from "../components/motion/Marquee";
import Magnetic from "../components/motion/Magnetic";
import { Reveal, CharReveal, EASE } from "../components/motion/Reveal";
import FluxLines from "../components/backgrounds/FluxLines";
import FloatingLines from "../components/backgrounds/FloatingLines";
import useIsLightMode from "../hooks/useIsLightMode";

/* ============================================================
   ARCHIVE COLLECTIONS — driven by the Cloudinary manifests
   (images/* for stills, video/* for films)
============================================================ */
const ARCHIVE_COLLECTIONS = [
  {
    code: "01",
    label: "Website Development",
    category: "Website Development",
    discipline: "Web",
    kind: "Sites",
    color: "#22D3EE",
    blurb: "Live client websites — cafés, restaurants, fitness studios, clinics and startups, built and shipped end to end.",
  },
  {
    code: "02",
    label: "AI Images",
    category: "AI Images",
    discipline: "AI Content",
    kind: "Stills",
    color: "#C084FC",
    blurb: "Synthetic frames crafted with intent — concepts no camera could stage.",
  },
  {
    code: "03",
    label: "Graphic Design",
    category: "Graphics",
    discipline: "Design",
    kind: "Stills",
    color: "#FF7A1A",
    blurb: "Posters, thumbnails and brand visuals with clean visual hierarchy.",
  },
  {
    code: "04",
    label: "Photo Edit",
    category: "Photo Edit",
    discipline: "Retouching",
    kind: "Stills",
    color: "#F59E0B",
    blurb: "Colour grading, cleanup and cinematic retouching, frame by frame.",
  },
  {
    code: "05",
    label: "Product Shoot",
    category: "Product Shoot",
    discipline: "Studio",
    kind: "Stills",
    color: "#EF4444",
    blurb: "Studio-lit product photography and 360° visuals for e-commerce.",
  },
  {
    code: "06",
    label: "Video Editing",
    category: "Video Editing",
    discipline: "Post",
    kind: "Films",
    color: "#7C5CFF",
    blurb: "Cuts, colour and sound — story-first edits that hold attention.",
  },
];

/**
 * Interactive archive directory: a hover-driven collection index paired with a
 * sticky live preview panel. Clicking any row opens that collection's gallery.
 */
function ArchiveDirectory() {
  const [active, setActive] = useState(0);
  const [stats, setStats] = useState({});

  useEffect(() => {
    let alive = true;
    ARCHIVE_COLLECTIONS.forEach((c) => {
      // Website Development has no Cloudinary manifest — its "media" are live sites.
      if (c.category === "Website Development") {
        setStats((prev) => ({
          ...prev,
          [c.category]: {
            preview: websiteShotUrl(WEBSITE_PROJECTS[0].url, 900, 1125),
            count: WEBSITE_PROJECTS.length,
          },
        }));
        return;
      }
      fetchCategoryMedia(c.category).then((res) => {
        if (!alive) return;
        const images = res.images || [];
        const videos = res.videos || [];
        setStats((prev) => ({
          ...prev,
          [c.category]: {
            preview: images[0]?.thumbUrl || videos[0]?.posterUrl || null,
            count: images.length + videos.length,
          },
        }));
      });
    });
    return () => {
      alive = false;
    };
  }, []);

  const current = ARCHIVE_COLLECTIONS[active];
  const currentStat = stats[current.category] || {};

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-14">
      {/* ---------- Index list ---------- */}
      <div className="border-t border-white/10">
        {ARCHIVE_COLLECTIONS.map((c, i) => {
          return (
            <Link
              key={c.category}
              to={`/work/${workCategorySlugs[c.category] || encodeURIComponent(c.category)}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              style={{ "--accent": c.color }}
              className="group relative block border-b border-white/10 py-6 md:py-8"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-[-16px] right-[-16px] rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: `linear-gradient(90deg, ${c.color}1f, transparent 72%)` }}
              />

              <div className="relative flex items-center gap-4 md:gap-7">
                <span className="shrink-0 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-white/35 transition-colors duration-300 group-hover:text-[color:var(--accent)]">
                  {c.code}
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="break-words font-display text-[clamp(19px,5.2vw,58px)] font-extrabold uppercase leading-[0.95] tracking-tight transition-transform duration-500 group-hover:translate-x-2">
                    {c.label}
                  </h3>
                  <p className="mt-1.5 hidden max-w-md text-sm leading-relaxed text-white/50 sm:block">
                    {c.blurb}
                  </p>
                </div>

                <div className="hidden shrink-0 text-right lg:block">
                  <div className="font-grotesk text-xs font-semibold text-[color:var(--accent)]">
                    {c.discipline}
                  </div>
                </div>

                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/12 text-white/55 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:border-transparent group-hover:bg-[color:var(--accent)] group-hover:text-white">
                  <ArrowUpRight size={17} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* ---------- Sticky live preview ---------- */}
      <div className="hidden lg:block">
        <div className="sticky top-28">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-white/10 bg-base-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.category}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: EASE }}
                className="absolute inset-0"
              >
                {currentStat.preview ? (
                  <img
                    src={currentStat.preview}
                    alt={current.label}
                    draggable="false"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full animate-pulse bg-base-2" />
                )}
              </motion.div>
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent keep-dark" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white keep-dark">
              <div
                className="font-mono-tech text-[10px] uppercase tracking-[0.24em]"
                style={{ color: current.color }}
              >
                {current.code} — {current.discipline}
              </div>
              <div className="mt-2 font-display text-2xl font-bold tracking-tight">
                {current.label}
              </div>
            </div>
          </div>

          <Link
            to={`/work/${workCategorySlugs[current.category] || encodeURIComponent(current.category)}`}
            className="btn-ghost mt-4 flex w-full items-center justify-center gap-2"
          >
            Open collection <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}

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
          ARCHIVE DIRECTORY — interactive collection explorer
      ============================================================ */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 md:px-10 md:py-24">
        <Reveal>
          <div className="flex flex-col items-center text-center">
            <div className="eyebrow flex items-center gap-2.5 text-brand-rec">
              <FolderOpen size={13} /> Browse the archive // 06 collections
            </div>
            <h2 className="mt-5 font-display text-5xl font-extrabold uppercase leading-[0.9] tracking-tight md:text-7xl">
              Enter the{" "}
              <span className="italic-accent grad-text lowercase font-normal">archive.</span>
            </h2>
            <span className="mt-6 flex items-center gap-3">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-brand-rec/70 md:w-20" />
              <span className="h-1.5 w-1.5 rotate-45 bg-brand-rec" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-brand-rec/70 md:w-20" />
            </span>
          </div>
        </Reveal>

        <div className="mt-12">
          <ArchiveDirectory />
        </div>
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
                    Book a private call <ArrowUpRight size={15} />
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
