import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/**
 * Animated card wrapper: subtle 3D tilt that follows the cursor plus
 * a soft spotlight glow. Great for grids of cards.
 * Give it the same border-radius class as the card inside so the
 * spotlight clips to the corners.
 */
export default function TiltCard({
  children,
  className = "",
  tilt = 7,
  lift = 6,
  glare = true,
}) {
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [tilt, -tilt]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mx, [0, 1], [-tilt, tilt]), {
    stiffness: 180,
    damping: 20,
  });

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    mx.set(px);
    my.set(py);
    if (glare) {
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
    }
  };

  const reset = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <div className="h-full [perspective:1100px]">
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={reset}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={{ y: -lift, scale: 1.015 }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
        className={`tilt-card ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
