import { useMemo } from "react";
import { motion } from "framer-motion";

/**
 * Tiny floating hearts that drift upward — used as a global, fixed
 * background layer on every page.
 */
export default function HeartsBackground({ count = 22 }: { count?: number }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        left: Math.random() * 100,
        size: 10 + Math.random() * 18,
        delay: Math.random() * 8,
        duration: 10 + Math.random() * 10,
        drift: -30 + Math.random() * 60,
        opacity: 0.25 + Math.random() * 0.5,
        color:
          Math.random() > 0.5
            ? "rgba(200, 50, 74, 0.85)"
            : "rgba(245, 184, 58, 0.9)",
      })),
    [count],
  );

  return (
    <div className="hearts-bg" aria-hidden>
      {hearts.map((h, i) => (
        <motion.span
          key={i}
          className="heart"
          style={{
            left: `${h.left}%`,
            bottom: -30,
            fontSize: h.size,
            color: h.color,
            opacity: h.opacity,
          }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: -(window.innerHeight + 100),
            x: [0, h.drift, h.drift * 1.4],
            opacity: [0, h.opacity, h.opacity, 0],
            rotate: [0, h.drift > 0 ? 12 : -12, 0],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  );
}
