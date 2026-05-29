import { motion } from "framer-motion";
import BackButton from "./BackButton";

interface Props {
  onUnlock: () => void;
  onBack: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function SimpleMessage({ onUnlock, onBack }: Props) {
  return (
    <section className="scene">
      <BackButton onClick={onBack} label="Previous" />
      <motion.div
        className="glass center stack"
        style={{
          alignItems: "center",
          padding: "56px 40px",
          maxWidth: 540,
          zIndex: 2,
        }}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
      >
        <h2
          className="h-display golden-text glow-soft"
          style={{ fontSize: "clamp(2rem, 5vw, 3rem)", lineHeight: 1.15 }}
        >
          Happy Birthday, Nivetha 🌼
        </h2>
        <p
          className="h-display"
          style={{
            color: "var(--ink-soft)",
            fontSize: "1.25rem",
            lineHeight: 1.6,
          }}
        >
          Wishing you a peaceful and happy day. ✨
        </p>
        <p
          className="h-script"
          style={{ color: "var(--red)", fontSize: "1.4rem", marginTop: 8 }}
        >
          — that's all. and it's enough.
        </p>
      </motion.div>
      <button
        className="unlock-star"
        title="something quiet"
        onClick={onUnlock}
        aria-label="hidden"
      >
        ✦
      </button>
    </section>
  );
}
