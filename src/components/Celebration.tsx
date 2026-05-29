import { motion } from "framer-motion";
import BackButton from "./BackButton";

interface Props {
  onNext: () => void;
  onBack: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function Celebration({ onNext, onBack }: Props) {
  const lines = [
    "Happy Birthday, Nivetha.",
    "You made simple moments feel meaningful.",
    "Wishing you peace, slow days, and quiet happiness.",
  ];
  return (
    <section className="scene" style={{ flexDirection: "column" }}>
      <BackButton onClick={onBack} label="Previous" />

      {/* slow rotating warm halo */}
      <motion.div
        aria-hidden
        style={{
          position: "absolute",
          width: 760,
          height: 760,
          borderRadius: "50%",
          border: "1px solid rgba(200, 50, 74, 0.18)",
          boxShadow:
            "0 0 200px rgba(245, 184, 58, 0.35) inset, 0 0 80px rgba(232, 90, 114, 0.18)",
          left: "50%",
          top: "50%",
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 60, ease: "linear", repeat: Infinity }}
      />

      <div
        className="center stack"
        style={{ alignItems: "center", maxWidth: 760, zIndex: 2 }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease }}
          style={{ fontSize: "3.4rem" }}
        >
          🎂
        </motion.div>

        {lines.map((line, i) => (
          <motion.h2
            key={i}
            className={
              i === 0 ? "h-display golden-text glow-soft" : "h-display"
            }
            style={{
              fontSize:
                i === 0
                  ? "clamp(2.4rem, 6vw, 4rem)"
                  : "clamp(1.15rem, 3vw, 1.5rem)",
              color: i === 0 ? undefined : "var(--ink-soft)",
              lineHeight: 1.2,
              fontWeight: 400,
              maxWidth: 580,
            }}
            initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, delay: 0.25 + i * 0.45, ease }}
          >
            {line}
          </motion.h2>
        ))}

        {/* Forever-my-girl card */}
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 1.85, duration: 0.7, ease }}
          style={{
            marginTop: 26,
            padding: "20px 28px",
            borderRadius: 22,
            background:
              "linear-gradient(135deg, rgba(255, 213, 107, 0.65), rgba(232, 90, 114, 0.5))",
            border: "1px solid rgba(200, 50, 74, 0.3)",
            color: "var(--ink)",
            fontFamily: "var(--script)",
            fontSize: "1.55rem",
            lineHeight: 1.3,
            textAlign: "center",
            boxShadow: "0 16px 40px rgba(200, 50, 74, 0.25)",
            maxWidth: 460,
          }}
        >
          I'll always like you a little extra —
          <br />
          forever my girl{" "}
          <motion.span
            style={{ color: "var(--red)", display: "inline-block" }}
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ❤️
          </motion.span>
        </motion.div>

        <motion.button
          className="btn ghost"
          onClick={onNext}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 0.6 }}
          style={{ marginTop: 30 }}
        >
          A final note →
        </motion.button>
      </div>
    </section>
  );
}
