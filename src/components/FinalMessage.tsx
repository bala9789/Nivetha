import { motion } from "framer-motion";
import BackButton from "./BackButton";

interface Props {
  onUnlock: () => void;
  onBack: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function FinalMessage({ onUnlock, onBack }: Props) {
  const lines = [
    "Thank you for being a part of my life.",
    "Distance never erased the memories —",
    "it only reminded me how much you mattered.",
    "I'm sorry for the silences I should've broken sooner,",
    "and grateful for the patience you somehow kept.",
    "However this year unfolds for you —",
    "I'll be quietly hoping it's a kind one.",
  ];

  return (
    <section className="scene" style={{ flexDirection: "column" }}>
      <BackButton onClick={onBack} label="Previous" />

      <motion.div
        className="glass center stack"
        style={{
          alignItems: "center",
          padding: "52px 36px",
          maxWidth: 720,
          zIndex: 2,
        }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease }}
      >
        <span
          className="h-script"
          style={{ color: "var(--red)", fontSize: "1.4rem" }}
        >
          a small note
        </span>
        <h2
          className="h-display"
          style={{
            fontSize: "clamp(1.8rem, 4.6vw, 2.6rem)",
            color: "var(--red-deep)",
            lineHeight: 1.2,
          }}
        >
          Before the page closes.
        </h2>

        <div
          className="stack"
          style={{ marginTop: 10, maxWidth: 540, gap: 10 }}
        >
          {lines.map((l, i) => (
            <motion.p
              key={i}
              style={{
                color: "var(--ink-soft)",
                fontFamily: "var(--serif)",
                fontSize: "1.16rem",
                lineHeight: 1.65,
              }}
              initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0)" }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.25 + i * 0.22, ease }}
            >
              {l}
            </motion.p>
          ))}
        </div>

        <motion.p
          className="h-display"
          style={{
            fontSize: "clamp(1.3rem, 3.4vw, 1.8rem)",
            color: "var(--red-deep)",
            marginTop: 22,
            maxWidth: 520,
            lineHeight: 1.4,
            fontStyle: "italic",
          }}
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.9, ease }}
        >
          Some people stay important —
          <br />
          not because of how often we talk,
          <br />
          but because of who they quietly became to us.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 2.7, duration: 0.6 }}
          style={{
            marginTop: 28,
            color: "var(--text-mute)",
            fontFamily: "var(--hand)",
            fontSize: "1.25rem",
            textAlign: "center",
            lineHeight: 1.4,
          }}
        >
          — with kindness,
          <br />
          <span style={{ fontSize: "1.5rem", color: "var(--red)" }}>
            Balasubramanian
          </span>
        </motion.div>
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
