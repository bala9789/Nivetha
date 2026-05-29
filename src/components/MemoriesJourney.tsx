import { motion } from "framer-motion";
import BackButton from "./BackButton";

interface Card {
  gif: string;
  label: string;
}

const cards: Card[] = [
  { gif: "🍟", label: "Canteen breaks" },
  { gif: "📚", label: "Study time" },
  { gif: "🚶‍♀️", label: "Small walks" },
  { gif: "😄", label: "Laughing fits" },
];

const ease = [0.22, 1, 0.36, 1] as const;

interface Props {
  onNext: () => void;
  onBack: () => void;
}

export default function MemoriesJourney({ onNext, onBack }: Props) {
  return (
    <section
      className="scene"
      style={{ flexDirection: "column", paddingTop: "12vh" }}
    >
      <BackButton onClick={onBack} label="Previous" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
        className="center stack"
        style={{
          alignItems: "center",
          maxWidth: 720,
          margin: "0 auto",
          zIndex: 2,
        }}
      >
        <h2
          className="h-display golden-text glow-soft"
          style={{ fontSize: "clamp(2.2rem, 6vw, 3.6rem)" }}
        >
          Our Moments
        </h2>
        <p
          style={{
            color: "var(--text-soft)",
            fontFamily: "var(--serif)",
            fontSize: "1.2rem",
            maxWidth: 540,
            lineHeight: 1.6,
          }}
        >
          Small things. Soft hours. The pieces that quietly stayed.
        </p>
      </motion.div>

      <div className="grid" style={{ marginTop: 40, zIndex: 2 }}>
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            className="memory-card"
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0)" }}
            viewport={{ once: true, amount: 0.3, margin: "0px 0px -80px 0px" }}
            transition={{ duration: 0.6, delay: i * 0.08, ease }}
            whileHover={{ y: -10, rotate: i % 2 ? 0.5 : -0.5 }}
          >
            <CardHearts />
            <span className="num">0{i + 1}</span>
            <div className="gif">
              <motion.span
                style={{ position: "relative", zIndex: 1 }}
                animate={{ y: [0, -4, 0], rotate: [0, i % 2 ? 6 : -6, 0] }}
                transition={{
                  duration: 3 + i * 0.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                {c.gif}
              </motion.span>
            </div>
            <h4>{c.label}</h4>
          </motion.div>
        ))}
      </div>

      <ManifestationSection />

      <motion.button
        className="btn"
        onClick={onNext}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease }}
        style={{ zIndex: 2, marginTop: 64 }}
      >
        Continue →
      </motion.button>
    </section>
  );
}

function ManifestationSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease }}
      className="glass stack"
      style={{
        marginTop: 64,
        padding: "40px 36px",
        maxWidth: 560,
        width: "min(560px, 92vw)",
        marginInline: "auto",
        zIndex: 2,
        alignItems: "center",
        gap: 18,
      }}
    >
      <span
        className="h-script"
        style={{ color: "var(--red)", fontSize: "1.35rem" }}
      >
        quiet wishes
      </span>
      <h3
        className="h-display"
        style={{
          fontSize: "clamp(1.7rem, 4.4vw, 2.4rem)",
          color: "var(--red-deep)",
          lineHeight: 1.1,
          textAlign: "center",
        }}
      >
        Manifestation
      </h3>
      <p
        style={{
          color: "var(--text-soft)",
          fontFamily: "var(--serif)",
          fontSize: "1.05rem",
          textAlign: "center",
          maxWidth: 440,
          lineHeight: 1.6,
          marginTop: -6,
        }}
      >
        Small things I quietly hope for, one day.
      </p>
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          width: "100%",
          display: "grid",
          gap: 12,
        }}
      >
        {[
          "Drink beer together ☕",
          "Long drives at night 🚗",
          "Travel vacations ✈️",
          "Spend peaceful time together",
          "Talk like before",
          "Reconnect naturally",
        ].map((item, i) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, x: -14, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, x: 0, filter: "blur(0)" }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, delay: 0.1 + i * 0.08, ease }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 16px",
              borderRadius: 14,
              background: "rgba(255, 213, 107, 0.15)",
              border: "1px solid rgba(200, 50, 74, 0.18)",
              color: "var(--ink)",
              fontFamily: "var(--serif)",
              fontSize: "1.05rem",
              lineHeight: 1.4,
            }}
          >
            <span
              style={{
                color: "var(--red)",
                fontFamily: "var(--script)",
                fontSize: "1.1rem",
                minWidth: 22,
                textAlign: "center",
              }}
            >
              {i + 1}.
            </span>
            <span>{item}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

function CardHearts() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          aria-hidden
          style={{
            position: "absolute",
            left: `${10 + i * 30}%`,
            bottom: -10,
            color: i % 2 ? "var(--red-soft)" : "var(--yellow-deep)",
            fontSize: 10 + (i % 2) * 4,
            opacity: 0,
            pointerEvents: "none",
            filter: "drop-shadow(0 2px 4px rgba(200,50,74,0.2))",
          }}
          animate={{ y: -130, opacity: [0, 0.7, 0] }}
          transition={{
            duration: 6 + i * 1.2,
            delay: i * 1.4,
            repeat: Infinity,
            ease: "easeOut",
          }}
        >
          ♥
        </motion.span>
      ))}
    </>
  );
}
