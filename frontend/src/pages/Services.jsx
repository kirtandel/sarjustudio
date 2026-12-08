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

      {/* SERVICES GRID */}
      <section className="section-pad max-w-[1400px] mx-auto px-5 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = serviceIcons[service.title] || Sparkles;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="card-surface p-8 group hover:border-[#FF2D95]/40 transition-all relative overflow-hidden"
              >
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-gradient-to-br from-[#FF2D95]/15 to-[#FF6B1A]/15 blur-2xl group-hover:scale-150 transition-transform duration-700" />
                
                <div className="relative">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 grid place-items-center group-hover:bg-gradient-to-br group-hover:from-[#FF2D95] group-hover:to-[#FF6B1A] transition-all">
                      <Icon size={24} className="text-white" />
                    </div>
                    <div>
                      <h3 className="font-grotesk font-black text-2xl text-white mb-1">{service.title}</h3>
                      <span className="text-xs uppercase tracking-[0.25em] text-[#FF2D95] font-semibold">{service.tag}</span>
                    </div>
                  </div>
                  
                  <p className="text-white/70 leading-relaxed mb-6">{service.desc}</p>
                  
                  <div className="border-t border-white/10 pt-4">
                    <h4 className="font-grotesk font-semibold text-white mb-3">What's Included:</h4>
                    <ul className="space-y-2 text-sm text-white/60">
                      {service.features?.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#FF2D95]" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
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
