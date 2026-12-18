import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Global, fixed background layer over a near-black base.
 * - A flowing colour mesh + drifting aurora blobs give an obvious,
 *   always-moving background.
 * - A soft spotlight smoothly flows toward the mouse cursor.
 * Sits behind all page content and follows the active theme.
 */
export default function AuroraBackground() {
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.7 });
  const sy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.7 });
  const left = useTransform(sx, (v) => `${v * 100}%`);
  const top = useTransform(sy, (v) => `${v * 100}%`);

  useEffect(() => {
    const onMove = (e) => {
      mx.set(e.clientX / window.innerWidth);
      my.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black">
      {/* flowing colour mesh */}
      <div className="aurora-mesh absolute inset-0" />

      {/* drifting aurora blobs */}
      <span
        className="aurora-blob absolute -left-[12%] -top-[12%] h-[44rem] w-[44rem] rounded-full bg-[#7C5CFF]/30 blur-[130px]"
        style={{ animationDuration: "24s" }}
      />
      <span
        className="aurora-blob absolute -right-[10%] top-[16%] h-[38rem] w-[38rem] rounded-full bg-[#C084FC]/28 blur-[140px]"
        style={{ animationDuration: "30s", animationDelay: "-6s" }}
      />
      <span
        className="aurora-blob absolute bottom-[-16%] left-[26%] h-[40rem] w-[40rem] rounded-full bg-[#5B6BFF]/26 blur-[150px]"
        style={{ animationDuration: "34s", animationDelay: "-12s" }}
      />

      {/* cursor-following spotlight */}
      <motion.span
        style={{ left, top }}
        className="aurora-cursor absolute h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px]"
      />
    </div>
  );
}
