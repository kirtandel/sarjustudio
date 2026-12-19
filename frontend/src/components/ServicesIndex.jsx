import React from "react";
import {
  Sparkles,
  Scissors,
  Video,
  Clapperboard,
  Monitor,
  Wand2,
  Camera,
  Instagram,
  Package,
  Image,
} from "lucide-react";
import { services } from "../data/mock";

const serviceIcons = {
  "Reels Editing": Scissors,
  "Video Editing": Video,
  "Graphic Design": Sparkles,
  "Commercial Content": Clapperboard,
  "Website Designing": Monitor,
  "AI Services": Wand2,
  "Event Shoots": Camera,
  "Instagram Page Management": Instagram,
  "Product Shoots": Package,
  "Photo Editing": Image,
};

/**
 * Compact, small-format index of every studio discipline.
 * Shared by the Services page (bottom) and the Home disciplines section.
 */
export default function ServicesIndex({ className = "" }) {
  return (
    <div className={`grid grid-cols-1 gap-3 md:grid-cols-2 ${className}`}>
      {services.map((s, i) => {
        const Icon = serviceIcons[s.title] || Sparkles;
        return (
          <div
            key={s.title}
            className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition-colors hover:border-brand-rec/50 md:gap-4"
          >
            <span className="w-6 shrink-0 font-mono-tech text-[10px] tracking-[0.22em] text-white/30 transition-colors group-hover:text-brand-rec">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-white/12 bg-base-2 text-white/60 transition-colors group-hover:border-brand-rec group-hover:text-brand-rec">
              <Icon size={13} />
            </span>
            <span className="shrink-0 font-grotesk text-sm font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-0.5">
              {s.title}
            </span>
            <span className="shrink-0 rounded-full border border-white/15 px-2 py-0.5 font-mono-tech text-[9px] uppercase tracking-[0.18em] text-white/45">
              {s.tag}
            </span>
            <span className="ml-auto hidden max-w-[42%] truncate text-xs text-white/45 lg:block">
              {s.desc}
            </span>
          </div>
        );
      })}
    </div>
  );
}
