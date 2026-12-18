import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Moves its children on the Y axis as the element travels through the
 * viewport. `speed` is a fraction of viewport height (0.2 = subtle).
 */
export default function Parallax({ children, speed = 0.25, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * 100}px`, `${-speed * 100}px`]);

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
