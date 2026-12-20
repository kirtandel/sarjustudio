import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Image as ImageIcon,
  Film,
  X,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Maximize2,
} from "lucide-react";
import { workDetails, resolveWorkCategory, WEBSITE_PROJECTS, websiteShotUrl, fallbackShotUrl } from "../data/mock";
import {
  CLOUDINARY_IMAGE_ENDPOINTS,
  CLOUDINARY_VIDEO_ENDPOINTS,
  fetchCategoryMedia,
} from "../services/cloudinary";
import { Reveal, CharReveal, EASE } from "../components/motion/Reveal";
import FluxLines from "../components/backgrounds/FluxLines";
import FloatingLines from "../components/backgrounds/FloatingLines";
import useIsLightMode from "../hooks/useIsLightMode";

const domainOf = (value) => {
  try {
    return new URL(value).hostname.replace(/^www\./, "");
  } catch {
    return value;
  }
};

/** Browser-framed card showing a live client site's homepage screenshot. */
function WebsiteCard({ site, index }) {
  const imgRef = useRef(null);
  const [status, setStatus] = useState("loading"); // loading | loaded | failed

  // A cached screenshot can finish loading before React attaches onLoad, which
  // would leave the image stuck at opacity-0. Detect that on mount.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) setStatus("loaded");
  }, []);

  return (
    <Reveal delay={Math.min(index * 0.03, 0.28)}>
      <a
        href={site.url}
        target="_blank"
        rel="noreferrer"
        className="group block overflow-hidden rounded-2xl border border-white/10 bg-base-2 transition-all duration-500 hover:-translate-y-1 hover:border-brand-rec/60"
      >
        {/* Browser chrome */}
        <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-2.5 py-2">
          <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
          <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
          <span className="h-2 w-2 rounded-full bg-[#28C840]" />
          <span className="ml-1.5 min-w-0 flex-1 truncate rounded-md bg-black/25 px-2 py-0.5 font-mono-tech text-[9px] tracking-[0.04em] text-white/55 keep-dark">
            {domainOf(site.url)}
          </span>
        </div>

        {/* Homepage screenshot */}
        <div className="relative aspect-[16/11] w-full overflow-hidden bg-base-2">
          {status !== "failed" && (
            <>
              {status !== "loaded" && (
                <div className="absolute inset-0 animate-pulse bg-white/5" />
              )}
              <img
                ref={imgRef}
                src={site.fallback ? fallbackShotUrl(site.url) : websiteShotUrl(site.url)}
                alt={`${site.name} homepage preview`}
                loading="lazy"
                draggable="false"
                onLoad={() => setStatus("loaded")}
                onError={() => setStatus("failed")}
                className={`h-full w-full object-cover object-top transition-all duration-700 group-hover:scale-[1.04] ${
                  status === "loaded" ? "opacity-100" : "opacity-0"
                }`}
              />
            </>
          )}
          {status === "failed" && (
            <div className="grid h-full w-full place-items-center bg-gradient-to-br from-brand-1/25 via-base-2 to-brand-rec/25 px-3 text-center">
              <span className="font-display text-lg font-extrabold uppercase tracking-tight text-white/75">
                {site.name}
              </span>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100 keep-dark">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white">
              Visit site <ArrowUpRight size={13} />
            </span>
          </div>
        </div>

        {/* Caption below image */}
        <div className="flex items-center justify-between gap-2 px-3 py-2.5">
          <div className="min-w-0">
            <div className="truncate font-grotesk text-[13px] font-semibold">{site.name}</div>
            <div className="mt-0.5 truncate font-mono-tech text-[9px] uppercase tracking-[0.16em] text-white/40">
              {site.tag}
            </div>
          </div>
          <ArrowUpRight
            size={14}
            className="shrink-0 text-white/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-rec"
          />
        </div>
      </a>
    </Reveal>
  );
}

export default function WorkDetail() {
  const isLight = useIsLightMode();
  const { category: rawCategory } = useParams();
  const category = resolveWorkCategory(rawCategory ? decodeURIComponent(rawCategory) : "");
  const workDetail = workDetails[category];

  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState("images");
  const [loadedIds, setLoadedIds] = useState(() => new Set());
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const loadMedia = useCallback(() => {
    if (!category || !workDetail) {
      setLoading(false);
      return;
    }
    // Website Development has no Cloudinary manifest — it renders live site cards.
    if (category === "Website Development") {
      setImages([]);
      setVideos([]);
      setError(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    setViewMode("images");
    setLightboxIdx(null);

    fetchCategoryMedia(category).then((res) => {
      setImages(res.images || []);
      setVideos(res.videos || []);
      setError(res.error && res.images.length === 0 && res.videos.length === 0 ? res.error : null);
      setLoading(false);
    });
  }, [category, workDetail]);

  useEffect(() => {
    loadMedia();
  }, [loadMedia]);

  // Keyboard navigation inside lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const activeList =
      (images.length === 0 && videos.length > 0) || viewMode === "videos" ? videos : images;

    const onKey = (e) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i + 1) % activeList.length);
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) => (i - 1 + activeList.length) % activeList.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    window.__lenis?.stop?.();

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      window.__lenis?.start?.();
    };
  }, [lightboxIdx, category, viewMode, images, videos]);

  if (!workDetail) {
    return (
      <main className="grid min-h-screen place-items-center px-6 pt-24">
        <div className="text-center">
          <div className="eyebrow text-brand-rec">404 // Archive Not Found</div>
          <h1 className="mt-4 font-display text-4xl font-bold md:text-6xl">Work not found</h1>
          <p className="mt-4 text-sm text-white/60">That category doesn&apos;t exist (yet).</p>
          <Link to="/work" className="btn-cinema mt-8">
            <ArrowLeft size={16} /> Back to Work
          </Link>
        </div>
      </main>
    );
  }

  const isWebsiteDev = category === "Website Development";
  // Long single words (e.g. "DEVELOPMENT") can't wrap, so scale the hero title
  // down for them to keep it inside the frame on small screens.
  const longestWord = workDetail.title
    .split(" ")
    .reduce((a, b) => (b.length > a.length ? b : a), "");
  const titleSize =
    longestWord.length > 8
      ? "text-[clamp(22px,5.6vw,106px)]"
      : "text-[clamp(30px,7.8vw,122px)]";
  const videosOnly = images.length === 0 && videos.length > 0;
  const mode = videosOnly ? "videos" : viewMode;
  const mediaList = mode === "videos" ? videos : images;
  const hasEndpoint = Boolean(
    CLOUDINARY_IMAGE_ENDPOINTS[category] || CLOUDINARY_VIDEO_ENDPOINTS[category]
  );
  const showToggle = images.length > 0 && videos.length > 0;
  const showGallery = hasEndpoint && mediaList.length > 0;

  return (
    <main className="min-h-screen overflow-x-clip pt-20 md:pt-24">
      {/* ============================================================
          HEADER
      ============================================================ */}
      <section className="relative overflow-hidden pb-12">
        <div className="pointer-events-none absolute inset-0">
          <FluxLines
            colors={[workDetail.color, "#FF3B1D", "#7C5CFF"]}
            speed={0.45}
            scale={1.6}
            glow={1.75}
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
          <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-white/55">
            <span className="h-2 w-2 rounded-full" style={{ background: workDetail.color }} />
            <span>{workDetail.discipline}</span>
            <span>·</span>
            <span>{category}</span>
          </div>

          <h1 className={`mt-4 w-full font-display ${titleSize} font-extrabold uppercase leading-[0.89] tracking-tight`}>
            <CharReveal text={workDetail.title} immediate />
          </h1>
        </div>
      </section>

      {/* ============================================================
          GALLERY & COMMERCIAL MEDIA SWITCHER
      ============================================================ */}
      <section className="w-full px-3 pb-20 md:px-6">
        <Link
          to="/work"
          className="group mb-8 inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-white/60 transition-colors hover:text-brand-rec"
        >
          <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-1" />
          Back to Archive
        </Link>

        {showToggle && (
          <div className="mb-10 flex justify-center">
            <div className="inline-flex rounded-full border border-white/15 bg-base-2 p-1">
              {[
                { key: "images", label: `Images (${images.length})`, Icon: ImageIcon },
                { key: "videos", label: `Videos (${videos.length})`, Icon: Film },
              ].map((tab) => {
                const active = viewMode === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setViewMode(tab.key)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-6 py-2.5 font-mono-tech text-[11px] uppercase tracking-[0.2em] transition-colors ${
                      active ? "text-white" : "text-white/55 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="detail-toggle"
                        className="absolute inset-0 rounded-full bg-brand-rec"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-2">
                      <tab.Icon size={14} /> {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Website Development — live client site cards */}
        {!loading && isWebsiteDev && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {WEBSITE_PROJECTS.map((site, index) => (
              <WebsiteCard key={site.url} site={site} index={index} />
            ))}
          </div>
        )}

        {/* Loading State */}
        {loading && !isWebsiteDev && (
          <div className="columns-2 gap-3 md:columns-4 lg:columns-5">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div
                key={i}
                className="mb-4 animate-pulse rounded-2xl border border-white/10 bg-base-2"
                style={{ height: `${210 + (i % 3) * 85}px` }}
              />
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="grid place-items-center rounded-3xl border border-white/10 card-surface py-20 text-center">
            <p className="font-display text-2xl font-bold">Could not load Cloudinary feed</p>
            <p className="mt-2 max-w-md text-sm text-white/60">
              Please check your connection and try fetching the {workDetail.title} archive again.
            </p>
            <button type="button" onClick={loadMedia} className="btn-cinema mt-6">
              <RefreshCw size={15} /> Retry fetch
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && !showGallery && !isWebsiteDev && (
          <div className="grid place-items-center rounded-3xl border border-white/10 card-surface py-20 text-center">
            <ImageIcon size={28} className="text-white/35" />
            <p className="mt-4 font-display text-2xl font-bold">Gallery coming soon</p>
            <p className="mt-2 max-w-md text-sm text-white/55">
              New work is being uploaded for {workDetail.title}. Reach out and I&apos;ll share the
              latest privately.
            </p>
            <Link to="/contact" className="btn-cinema mt-6">
              Get in touch <ArrowUpRight size={16} />
            </Link>
          </div>
        )}

        {/* Masonry Media Grid (zero-CLS via real Cloudinary dimensions) */}
        {!loading && !error && showGallery && (
          <div className="columns-2 gap-3 md:columns-4 lg:columns-5">
            <AnimatePresence mode="popLayout">
              {mediaList.map((item, index) => (
                <motion.div
                  key={`${mode}-${item.id}`}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.45, delay: Math.min(index * 0.03, 0.35), ease: EASE }}
                  className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-white/10 bg-base-2"
                >
                  {mode === "images" ? (
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(index)}
                      data-cursor="ZOOM"
                      className="relative block w-full text-left"
                      style={{ aspectRatio: `${item.width} / ${item.height}` }}
                    >
                      {!loadedIds.has(item.id) && (
                        <div className="absolute inset-0 animate-pulse bg-base-2" />
                      )}
                      <img
                        src={item.thumbUrl}
                        alt={`${workDetail.title} ${index + 1}`}
                        className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-[1.04] ${
                          loadedIds.has(item.id) ? "opacity-100" : "opacity-0"
                        }`}
                        loading="lazy"
                        onLoad={() => setLoadedIds((prev) => new Set(prev).add(item.id))}
                        onContextMenu={(e) => e.preventDefault()}
                        draggable="false"
                      />
                      <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/65 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 keep-dark">
                        <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-white/80">
                          {String(index + 1).padStart(2, "0")} // {item.width}×{item.height}
                        </span>
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md">
                          <Maximize2 size={14} />
                        </span>
                      </div>
                    </button>
                  ) : (
                    <div className="relative bg-black">
                      <video
                        src={item.url}
                        poster={item.posterUrl}
                        className="w-full"
                        style={{ aspectRatio: `${item.width} / ${item.height}` }}
                        onContextMenu={(e) => e.preventDefault()}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                      />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </section>

      {/* ============================================================
          BOOK THIS STYLE CTA
      ============================================================ */}
      <section className="mx-auto max-w-[1440px] border-t border-white/10 px-5 py-16 md:px-10">
        <Reveal>
          <div className="relative overflow-hidden flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 card-featured p-8 md:p-12">
            <div className="pointer-events-none absolute inset-0">
              <FloatingLines
                linesGradient={[workDetail.color, "#FF3B1D", "#C084FC"]}
                enabledWaves={["top", "middle", "bottom"]}
                lineCount={[5, 6, 5]}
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
            <h3 className="relative z-10 font-display text-3xl font-bold tracking-tight md:text-4xl">
              Want something like <span className="italic-accent grad-text font-normal">{workDetail.title}?</span>
            </h3>
            <Link to={`/contact?service=${encodeURIComponent(workDetail.title)}`} className="btn-cinema relative z-10">
              Book this style <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ============================================================
          FULLSCREEN LIGHTBOX VIEWER
      ============================================================ */}
      <AnimatePresence>
        {lightboxIdx !== null && images[lightboxIdx] && (
          <motion.div
            key="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[100] flex flex-col justify-between bg-black/95 p-4 text-white backdrop-blur-xl md:p-8 keep-dark"
          >
            <div className="flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-[0.22em]">
              <span>
                {workDetail.title} // {String(lightboxIdx + 1).padStart(2, "0")} of{" "}
                {String(images.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/5 hover:border-brand-rec"
              >
                <X size={18} />
              </button>
            </div>

            <div
              className="relative my-auto flex max-h-[80vh] items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIdx((i) => (i - 1 + images.length) % images.length)}
                aria-label="Previous image"
                className="absolute left-1 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/60 backdrop-blur hover:border-brand-rec md:left-4"
              >
                <ChevronLeft size={20} />
              </button>

              <motion.img
                key={images[lightboxIdx].url}
                src={images[lightboxIdx].url}
                alt={`${workDetail.title} full view ${lightboxIdx + 1}`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                onContextMenu={(e) => e.preventDefault()}
                draggable="false"
                className="max-h-[78vh] max-w-full rounded-xl object-contain"
              />

              <button
                type="button"
                onClick={() => setLightboxIdx((i) => (i + 1) % images.length)}
                aria-label="Next image"
                className="absolute right-1 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/60 backdrop-blur hover:border-brand-rec md:right-4"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="text-center font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/45">
              Use arrow keys to navigate · Esc to close
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
