import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sparkles, ArrowUpRight, Film, Clapperboard, Camera, Wand2, Instagram, Sparkles as SparklesIcon, Plane, Package, Monitor, Scissors, Video, Image } from "lucide-react";
import { services } from "../data/mock";

const serviceIcons = {
  "Reels Editing": Scissors,
  "Video Editing": Video,
  "Graphic Design": SparklesIcon,
  "Pre-Wedding Films": Film,
  "Commercial Content": Clapperboard,
  "Website Designing": Monitor,
  "AI Services": SparklesIcon,
  "Event Shoots": Wand2,
  "Instagram Page Management": Instagram,
  "Drone Services": Plane,
  "Product Shoots": Package,
  "Photo Editing": Image,
};

export default function Services() {
  return (
    <main className="pt-[72px]">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <div className="absolute inset-0 radial-glow" />
        <div className="relative max-w-[1400px] mx-auto px-5 md:px-10 pt-4 md:pt-8 pb-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-xs uppercase tracking-[0.35em] text-white/50 flex items-center gap-2"
          >
            <Sparkles size={14} className="text-[#FF6B1A]" /> Services
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display mt-4 text-[clamp(54px,10vw,160px)] leading-[0.9] tracking-tight"
          >
            Services <span className="neon-text">crafted</span><br />
            for every story.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-6 max-w-2xl text-white/65 leading-relaxed"
          >
            Full-service digital creation studio offering comprehensive solutions from concept to delivery. Each service tailored to bring your unique vision to life.
          </motion.p>
        </div>
      </section>

      {/* SERVICES LIST — one per row */}
      <section className="section-pad max-w-[1100px] mx-auto px-5 md:px-10">
        <div className="flex flex-col gap-4 md:gap-5">
          {services.map((service, i) => {
            const Icon = serviceIcons[service.title] || Sparkles;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="card-surface group relative overflow-hidden p-5 md:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF2D95]/50"
              >
                {/* hover glow */}
                <div className="pointer-events-none absolute -top-20 -right-16 w-52 h-52 rounded-full bg-gradient-to-br from-[#FF2D95]/20 to-[#FF6B1A]/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                {/* index watermark */}
                <span className="pointer-events-none absolute right-4 top-2 font-display text-5xl md:text-6xl leading-none text-white/5 group-hover:text-white/10 transition-colors select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {/* left accent bar */}
                <div className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-b from-[#FF2D95] to-[#FF6B1A] origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500" />

                <div className="relative flex items-start gap-4 md:gap-6">
                  {/* icon */}
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-white/5 border border-white/10 grid place-items-center flex-shrink-0 group-hover:bg-gradient-to-br group-hover:from-[#FF2D95] group-hover:to-[#FF6B1A] transition-all">
                    <Icon size={22} className="md:hidden text-white" />
                    <Icon size={28} className="hidden md:block text-white" />
                  </div>

                  {/* content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 flex-wrap pr-12">
                      <h3 className="font-grotesk font-black text-lg md:text-2xl text-white">{service.title}</h3>
                      <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#FF2D95] px-2.5 py-1 rounded-full border border-[#FF2D95]/30 bg-[#FF2D95]/10">
                        {service.tag}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-white/60 leading-relaxed">{service.desc}</p>

                    {/* features as compact chips */}
                    <div className="mt-3 flex flex-wrap gap-2">
                      {service.features?.slice(0, 4).map((feature, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1.5 text-[11px] md:text-xs text-white/55 rounded-full bg-white/5 border border-white/10 px-3 py-1 group-hover:border-white/20 transition-colors"
                        >
                          <span className="w-1 h-1 rounded-full bg-[#FF6B1A]" />
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="hidden md:block flex-shrink-0 text-white/25 group-hover:text-[#FF2D95] group-hover:rotate-12 transition-all"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="card-surface p-8 md:p-12 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-6xl mb-6"
          >
            Ready to create something <span className="neon-text">amazing</span>?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-white/65 max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            Let's discuss your project and bring your vision to life with professional digital creation services.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/contact" className="btn-neon">Start a Project <ArrowUpRight size={16} /></Link>
            <Link to="/work" className="btn-ghost">View Recent Work</Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
