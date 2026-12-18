import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import TiltCard from "./motion/TiltCard";

export default function VideoCard({ project, index = 0 }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.06, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link to={`/work/${project.category}`} className="block">
        <TiltCard className="rounded-[22px]">
          <article className="video-card group cursor-pointer">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              {!loaded && <div className="absolute inset-0 animate-pulse bg-base-2" />}
              <img
                src={project.poster}
                alt={project.category}
                loading="lazy"
                onLoad={() => setLoaded(true)}
                draggable="false"
                className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${
                  loaded ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-100 keep-dark" />

            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 keep-dark">
              <div>
                <div className="eyebrow text-white/50">{String(index + 1).padStart(2, "0")}</div>
                <h3 className="mt-1 font-display text-xl font-semibold leading-none text-white md:text-2xl">
                  {project.category}
                </h3>
              </div>
              <span className="grid h-11 w-11 shrink-0 translate-y-2 place-items-center rounded-full border border-white/25 bg-white/5 text-white opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-hover:border-[#7C5CFF]">
                <ArrowUpRight size={18} />
              </span>
            </div>
          </article>
        </TiltCard>
      </Link>
    </motion.div>
  );
}
