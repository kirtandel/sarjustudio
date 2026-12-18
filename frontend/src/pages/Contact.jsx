import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  ArrowUpRight,
  MapPin,
  Clock,
  Globe2,
  Copy,
  Instagram,
  Zap,
  BadgeCheck,
  RefreshCw,
  Layers,
  Send,
} from "lucide-react";
import { profile, socials, services } from "../data/mock";
import { toast } from "sonner";
import Marquee from "../components/motion/Marquee";
import Magnetic from "../components/motion/Magnetic";
import { Reveal, CharReveal, EASE } from "../components/motion/Reveal";
import FluxLines from "../components/backgrounds/FluxLines";
import useIsLightMode from "../hooks/useIsLightMode";

function WhatsAppIcon({ size = 20 }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <path
        fill="currentColor"
        d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.817 0 2.15-.515 2.4-1.404.087-.288.087-.575.043-.865-.13-.36-2.135-1.063-2.464-1.063z"
      />
      <path
        fill="currentColor"
        d="M16.003 0C7.171 0 .017 7.154.017 15.987c0 2.778.717 5.487 2.07 7.873L0 32l8.357-2.04a15.913 15.913 0 0 0 7.646 1.94h.007c8.825 0 16.01-7.155 16.01-15.987 0-4.27-1.685-8.27-4.733-11.273A15.946 15.946 0 0 0 16.003 0zm0 29.292h-.007a13.302 13.302 0 0 1-6.78-1.86l-.487-.288-5.04 1.225 1.345-4.913-.318-.503a13.27 13.27 0 0 1-2.04-7.107C2.677 8.62 8.658 2.642 16.01 2.642c3.55 0 6.886 1.382 9.395 3.89a13.232 13.232 0 0 1 3.89 9.402c.005 7.354-5.973 13.358-13.292 13.358z"
      />
    </svg>
  );
}

const perks = [
  { icon: Zap, t: "Quick replies", d: "Most messages answered within a few hours on WhatsApp." },
  { icon: BadgeCheck, t: "Clear pricing", d: "Transparent quotes — no surprises after the project starts." },
  { icon: RefreshCw, t: "Multiple revisions", d: "We refine until you're genuinely happy with the result." },
  { icon: Layers, t: "Comprehensive services", d: "From wedding films to website development — all in one place." },
];

export default function Contact() {
  const isLight = useIsLightMode();
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service");

  const [selectedServices, setSelectedServices] = useState(() =>
    initialService ? [initialService] : ["Reels Editing"]
  );
  const [name, setName] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [brief, setBrief] = useState("");
  const [timeline, setTimeline] = useState("Within 2 weeks");

  useEffect(() => {
    if (initialService) {
      setSelectedServices((prev) => (prev.includes(initialService) ? prev : [initialService, ...prev]));
    }
  }, [initialService]);

  const toggleService = (title) => {
    setSelectedServices((prev) =>
      prev.includes(title) ? prev.filter((x) => x !== title) : [...prev, title]
    );
  };

  const buildBriefBody = () => {
    const chosen = selectedServices.length ? selectedServices.join(", ") : "General Creative Inquiry";
    return [
      `Hi Sarju Studio!`,
      name ? `Name: ${name}` : null,
      emailInput ? `Email: ${emailInput}` : null,
      `Services: ${chosen}`,
      `Timeline: ${timeline}`,
      brief ? `Brief: ${brief}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    const url = `https://wa.me/${profile.whatsappFull.replace(/\D/g, "")}?text=${encodeURIComponent(
      buildBriefBody()
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp with your project brief");
  };

  const handleSendEmail = () => {
    const subject = encodeURIComponent(
      `Project Inquiry — ${selectedServices.join(", ") || "Sarju Studio"}`
    );
    const body = encodeURIComponent(buildBriefBody());
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    toast.success("Opening your email client with the brief");
  };

  const copy = (text, label) => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(() => toast.success(`${label} copied to clipboard`))
        .catch(() => toast.error(`Failed to copy ${label}`));
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-999999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      toast.success(`${label} copied to clipboard`);
    } catch {
      toast.error(`Failed to copy ${label}`);
    }
    document.body.removeChild(ta);
  };

  const waHref = `https://wa.me/${profile.whatsappFull.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hi Sarju Studio! I'd love to discuss a project with you."
  )}`;

  const directChannels = [
    {
      Icon: WhatsAppIcon,
      label: "WhatsApp",
      value: profile.phone,
      cta: "Chat now",
      href: waHref,
      external: true,
      color: "#25D366",
      copyValue: profile.whatsappFull,
    },
    {
      Icon: Phone,
      label: "Call direct",
      value: profile.phone,
      cta: "Place a call",
      href: `tel:${profile.whatsappFull}`,
      external: false,
      color: "#C084FC",
      copyValue: profile.whatsappFull,
    },
    {
      Icon: Mail,
      label: "Email",
      value: profile.email,
      cta: "Send an email",
      href: `mailto:${profile.email}?subject=Project%20Inquiry%20%E2%80%94%20Sarju%20Studio`,
      external: false,
      color: "#FF3B1D",
      copyValue: profile.email,
    },
  ];

  return (
    <main className="relative overflow-x-clip pt-20 md:pt-24">
      {/* ============================================================
          HERO
      ============================================================ */}
      <section className="relative flex min-h-[42svh] flex-col justify-center overflow-hidden pb-12 pt-4 md:min-h-[48svh] md:pb-16 md:pt-8">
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
        <div className="mx-auto w-full max-w-[1440px] px-5 md:px-10 relative z-10">
          <div className="eyebrow flex items-center gap-2.5 text-brand-rec">
            <span className="h-2 w-2 rounded-full bg-brand-rec animate-pulse" /> Get in Touch
          </div>

          <h1 className="mt-5 font-display text-[clamp(34px,9.5vw,126px)] font-extrabold uppercase leading-[0.88] tracking-tight">
            <CharReveal text="HAVE AN IDEA?" delay={0.05} immediate />
            <span className="block italic-accent grad-text lowercase font-normal mt-1">
              <CharReveal text="let's make it real." delay={0.24} immediate />
            </span>
          </h1>

          <div className="mt-7 flex flex-wrap gap-5 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/60">
            <span className="inline-flex items-center gap-2">
              <MapPin size={14} className="text-brand-rec" /> {profile.location}
            </span>
            <span className="inline-flex items-center gap-2">
              <Globe2 size={14} className="text-brand-1" /> Serving clients worldwide
            </span>
            <span className="inline-flex items-center gap-2">
              <Clock size={14} className="text-[#25D366]" /> Replies within a few hours
            </span>
          </div>
        </div>
      </section>

      {/* ============================================================
          INTERACTIVE BRIEF BUILDER + DIRECT CONTACT CHANNELS
      ============================================================ */}
      <section className="mx-auto max-w-[1440px] px-5 py-10 md:px-10 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Interactive Project Brief Composer */}
          <motion.form
            onSubmit={handleSendWhatsApp}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="card-surface min-w-0 p-5 sm:p-6 md:p-10 lg:col-span-7"
          >
            <div className="eyebrow text-brand-rec">01 // Project Brief</div>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight md:text-3xl">
              Tell us what we&apos;re creating together.
            </h2>

            {/* Multi-Select Services */}
            <div className="mt-6">
              <label className="eyebrow block text-white/50">Select Services</label>
              <div className="mt-3 flex flex-wrap gap-2">
                {services.map((s) => {
                  const active = selectedServices.includes(s.title);
                  return (
                    <button
                      key={s.title}
                      type="button"
                      onClick={() => toggleService(s.title)}
                      className={`rounded-full border px-3.5 py-1.5 text-xs transition-all ${
                        active
                          ? "border-brand-rec bg-brand-rec text-white"
                          : "border-white/15 bg-base text-white/65 hover:border-white/40 hover:text-white"
                      }`}
                    >
                      {s.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="eyebrow block text-white/50">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex / Brand Name"
                  className="mt-2 w-full rounded-xl border border-white/15 bg-base px-4 py-3 text-sm outline-none transition-colors focus:border-brand-rec"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="eyebrow block text-white/50">
                  Your Email (Optional)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="you@brand.com"
                  className="mt-2 w-full rounded-xl border border-white/15 bg-base px-4 py-3 text-sm outline-none transition-colors focus:border-brand-rec"
                />
              </div>
            </div>

            <div className="mt-5">
              <label className="eyebrow block text-white/50">Target Timeline</label>
              <div className="mt-2 flex flex-wrap gap-2">
                {["ASAP / Rush", "Within 2 weeks", "This month", "Ongoing monthly"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTimeline(t)}
                    className={`rounded-full border px-3.5 py-1.5 font-mono-tech text-[11px] transition-all ${
                      timeline === t
                        ? "border-brand-1 bg-brand-1/20 text-white"
                        : "border-white/12 text-white/55 hover:border-white/30"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-brief" className="eyebrow block text-white/50">
                Project Details / Vision
              </label>
              <textarea
                id="contact-brief"
                rows={4}
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="Share links, shoot location, deliverables, or the story you want to tell..."
                className="mt-2 w-full rounded-xl border border-white/15 bg-base px-4 py-3 text-sm outline-none transition-colors focus:border-brand-rec"
              />
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Magnetic strength={0.22}>
                <button type="submit" className="btn-cinema">
                  <Send size={14} /> Send via WhatsApp
                </button>
              </Magnetic>
              <button type="button" onClick={handleSendEmail} className="btn-ghost">
                <Mail size={14} /> Send via Email
              </button>
            </div>
          </motion.form>

          {/* Direct Channels + Guarantees */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            {directChannels.map((c) => (
              <div
                key={c.label}
                onClick={() => {
                  if (c.external) window.open(c.href, "_blank", "noopener,noreferrer");
                  else window.location.href = c.href;
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    if (c.external) window.open(c.href, "_blank", "noopener,noreferrer");
                    else window.location.href = c.href;
                  }
                }}
                className="group cursor-pointer rounded-2xl border border-white/10 bg-base-2 p-5 transition-colors hover:border-brand-rec/60"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
                      style={{ background: c.color }}
                    >
                      <c.Icon size={19} />
                    </span>
                    <div className="min-w-0">
                      <div className="eyebrow text-white/45">{c.label}</div>
                      <div className="mt-0.5 truncate font-display text-lg font-bold">
                        {c.value}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      copy(c.copyValue, c.label);
                    }}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/12 px-3 py-1.5 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/60 hover:border-brand-rec hover:text-white"
                  >
                    <Copy size={12} /> Copy
                  </button>
                </div>
              </div>
            ))}

            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              {perks.map((x) => (
                <div key={x.t} className="rounded-2xl border border-white/10 bg-base-2 p-4">
                  <x.icon size={17} className="text-brand-rec" />
                  <div className="mt-3 font-grotesk text-sm font-semibold">{x.t}</div>
                  <p className="mt-1 text-xs leading-relaxed text-white/55">{x.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          MANAGED INSTAGRAM CHANNELS MARQUEE
      ============================================================ */}
      <section className="relative overflow-hidden border-y border-white/10 bg-base-2 py-12">
        <div className="pointer-events-none absolute inset-0">
          <FluxLines
            colors={["#FF3B1D", "#7C5CFF", "#C084FC"]}
            speed={0.4}
            scale={1.6}
            glow={1.6}
            rimWidth={0.2}
            lineWidth={1}
            flowDirection="left"
            lightMode={isLight}
            mixBlendMode={isLight ? "normal" : "screen"}
            opacity={isLight ? 0.2 : 0.34}
            mouseInteraction
            clickSwirl
          />
        </div>
        <div className="relative z-10 mx-auto mb-6 flex max-w-[1440px] flex-wrap items-end justify-between gap-4 px-5 md:px-10">
          <Reveal>
            <div className="eyebrow text-white/45">Also find me on</div>
            <div className="mt-2 font-display text-2xl font-bold tracking-tight md:text-4xl">
              Instagram pages I work with
            </div>
          </Reveal>
          <Link to="/work" className="btn-ghost !py-2 !px-4 !text-[11px]">
            View Portfolio <ArrowUpRight size={14} />
          </Link>
        </div>

        <Marquee speed={30} className="relative z-10 mask-fade-x">
          {socials.map((s) => (
            <a
              key={s.handle}
              href={s.url}
              target="_blank"
              rel="noreferrer"
              className="group mx-3 flex w-[260px] shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-panel p-4 transition-colors hover:border-brand-rec/60 md:w-[300px]"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand-rec text-white">
                <Instagram size={17} />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-grotesk text-sm font-semibold">{s.label}</span>
                <span className="block truncate font-mono-tech text-[11px] text-white/45">
                  {s.handle}
                </span>
              </span>
              <ArrowUpRight
                size={16}
                className="ml-auto shrink-0 text-white/35 transition-transform group-hover:rotate-45 group-hover:text-brand-rec"
              />
            </a>
          ))}
        </Marquee>
      </section>
    </main>
  );
}
