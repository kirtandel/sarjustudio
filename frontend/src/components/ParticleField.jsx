import React, { useEffect, useRef } from "react";

/**
 * Interactive cinema particle field + subtle drifting atmospheric light.
 * - Adapts density & DPR to viewport and pointer capabilities.
 * - Reacts smoothly to pointer movement and scroll velocity.
 * - Automatically switches ink tones for dark and light themes.
 * - Respects prefers-reduced-motion and pauses when the tab is hidden.
 */
export default function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null;

    const pointer = { x: width * 0.5, y: height * 0.5, active: false };
    let lastScrollY = window.scrollY;
    let scrollBoost = 0;

    const getPalette = () => {
      const isLight = document.documentElement.classList.contains("light");
      return {
        isLight,
        baseRgb: isLight ? "14, 14, 18" : "243, 241, 236",
        recRgb: isLight ? "229, 46, 18" : "255, 59, 29",
        violetRgb: isLight ? "107, 72, 255" : "124, 92, 255",
      };
    };

    let palette = getPalette();

    // Observe theme class changes on <html>
    const themeObserver = new MutationObserver(() => {
      palette = getPalette();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const createParticles = () => {
      const targetCount = width < 640 ? 34 : width < 1024 ? 52 : 76;
      const list = [];
      for (let i = 0; i < targetCount; i++) {
        const depth = 0.25 + Math.random() * 0.95; // parallax layer
        const toneRoll = Math.random();
        const tone = toneRoll < 0.14 ? "rec" : toneRoll < 0.34 ? "violet" : "base";
        list.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.32 * depth,
          vy: (-0.12 - Math.random() * 0.28) * depth,
          radius: (0.85 + Math.random() * 1.9) * depth,
          depth,
          tone,
          alpha: 0.22 + Math.random() * 0.55,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
      return list;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    let particles = createParticles();

    const onResize = () => {
      resize();
      particles = createParticles();
      if (reduceMotion) drawFrame(0);
    };

    const onPointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onScroll = () => {
      const current = window.scrollY;
      const delta = current - lastScrollY;
      lastScrollY = current;
      scrollBoost = Math.max(-18, Math.min(18, scrollBoost + delta * 0.045));
    };

    const pickColor = (tone) => {
      if (tone === "rec") return palette.recRgb;
      if (tone === "violet") return palette.violetRgb;
      return palette.baseRgb;
    };

    const drawFrame = (time) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle drifting atmospheric washes
      const t = time * 0.00025;
      const gx1 = width * (0.22 + Math.sin(t) * 0.12);
      const gy1 = height * (0.28 + Math.cos(t * 1.3) * 0.14);
      const g1 = ctx.createRadialGradient(gx1, gy1, 0, gx1, gy1, Math.max(width, height) * 0.45);
      g1.addColorStop(0, `rgba(${palette.violetRgb}, ${palette.isLight ? 0.07 : 0.09})`);
      g1.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const gx2 = width * (0.78 + Math.cos(t * 0.85) * 0.12);
      const gy2 = height * (0.7 + Math.sin(t * 1.1) * 0.14);
      const g2 = ctx.createRadialGradient(gx2, gy2, 0, gx2, gy2, Math.max(width, height) * 0.42);
      g2.addColorStop(0, `rgba(${palette.recRgb}, ${palette.isLight ? 0.055 : 0.075})`);
      g2.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      scrollBoost *= 0.92;

      // Update & draw particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reduceMotion) {
          p.x += p.vx;
          p.y += p.vy - scrollBoost * 0.14 * p.depth;

          // Gentle pointer repulsion wake on desktop
          if (isFinePointer && pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const influence = 155;
            if (distSq < influence * influence && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const force = (1 - dist / influence) * 0.75 * p.depth;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }

          // Wrap seamlessly around viewport edges
          if (p.x < -12) p.x = width + 12;
          else if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          else if (p.y > height + 12) p.y = -12;
        }

        const twinkle = reduceMotion
          ? 1
          : 0.72 + 0.28 * Math.sin(time * 0.0014 + p.pulseOffset);
        const alpha = p.alpha * twinkle;
        const rgb = pickColor(p.tone);

        // Soft halo on accent motes
        if (p.tone !== "base" && p.radius > 1.2) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 3.4, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.16})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.fill();
      }

      // Connect nearby particles near pointer for crisp editorial constellation feel
      if (!reduceMotion && isFinePointer && pointer.active) {
        const linkDist = 118;
        ctx.lineWidth = 0.7;
        for (let i = 0; i < particles.length; i++) {
          const a = particles[i];
          const dpx = a.x - pointer.x;
          const dpy = a.y - pointer.y;
          if (dpx * dpx + dpy * dpy > 240 * 240) continue;

          for (let j = i + 1; j < particles.length; j++) {
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < linkDist * linkDist) {
              const lineAlpha = (1 - Math.sqrt(distSq) / linkDist) * 0.16;
              ctx.strokeStyle = `rgba(${palette.baseRgb}, ${lineAlpha})`;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }
      }
    };

    const loop = (time) => {
      drawFrame(time);
      rafId = requestAnimationFrame(loop);
    };

    if (reduceMotion) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(loop);
    }

    const onVisibility = () => {
      if (reduceMotion) return;
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!rafId) {
        rafId = requestAnimationFrame(loop);
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
