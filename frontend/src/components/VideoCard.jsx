import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function VideoCard({ project, index = 0 }) {
  const [isLoaded, setIsLoaded] = useState(false);
  return (
    <Link to={`/work/${project.category}`}>
      <motion.article
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, delay: index * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
        className="video-card group cursor-pointer"
      >
        <div className="relative overflow-hidden rounded-lg">
          {!isLoaded && (
            <div className="absolute inset-0 bg-gradient-to-br from-[#0B0E22] to-[#1a1f3a] animate-pulse flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-white/20 rounded-lg border-t-transparent animate-spin"></div>
            </div>
          )}
          <img
            src={project.poster}
            alt={project.category}
            className={`w-full h-auto object-contain group-hover:scale-105 transition-transform duration-500 ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setIsLoaded(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-4 right-4">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-[#FF2D95] transition-colors">
                <ArrowUpRight size={18} className="text-white" />
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
