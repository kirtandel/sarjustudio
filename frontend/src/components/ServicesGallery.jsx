import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchServicesGallery } from "../services/cloudinary";
import { EASE } from "./motion/Reveal";

const SERVICE_LABELS = {
  WEBDESIGN: "Website Design",
  GRAPHICSDESIGN: "Graphic Design",
  AISERVICES: "AI Services",
  PHOTOANDVIDEOGRAPHY: "Photo & Videography",
  VIDEOEDITING: "Video Editing",
};

export function serviceLabel(item) {
  const base = String(item.publicId || "").replace(/_[a-z0-9]+$/i, "");
  if (SERVICE_LABELS[base]) return SERVICE_LABELS[base];
  return base
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

/**
 * Shared showcase gallery driven by the Cloudinary `ss_services.json` manifest.
 * Used by the Services page, Home "Visual anthology" and the Work archive.
 */
export default function ServicesGallery({
  className = "",
  gridClassName = "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  skeletonCount = 3,
}) {
  const [gallery, setGallery] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    fetchServicesGallery().then((imgs) => {
      if (!active) return;
      setGallery(imgs);
      setLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div
      className={`grid gap-6 md:gap-8 ${gridClassName} ${className}`}
    >
      {!loaded &&
        Array.from({ length: skeletonCount }).map((_, i) => (
          <div
            key={`skeleton-${i}`}
            className="aspect-[4/5] animate-pulse rounded-2xl border border-white/10 bg-base-2"
          />
        ))}

      {loaded && gallery.length === 0 && (
        <p className="text-sm text-white/50">Gallery coming soon.</p>
      )}

      {loaded &&
        gallery.map((img, idx) => (
          <motion.div
            key={img.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: (idx % 3) * 0.06, ease: EASE }}
            className="aspect-[4/5]"
          >
            <div className="group relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-panel">
              <img
                src={img.thumbUrl}
                alt={serviceLabel(img)}
                loading="lazy"
                draggable="false"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent keep-dark" />

              <div className="absolute inset-x-0 bottom-0 p-6 text-white keep-dark md:p-7">
                <div className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-brand-rec">
                  {String(idx + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight md:text-2xl">
                  {serviceLabel(img)}
                </h3>
              </div>
            </div>
          </motion.div>
        ))}
    </div>
  );
}
