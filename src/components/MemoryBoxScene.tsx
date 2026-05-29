import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import BackButton from "./BackButton";

interface Props {
  onDone: () => void;
  onBack: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function MemoryBoxScene({ onDone, onBack }: Props) {
  const [step, setStep] = useState(0);

  const handleBack = () => {
    if (step === 0) onBack();
    else setStep((s) => s - 1);
  };

  return (
    <section className="scene" style={{ minHeight: "100vh" }}>
      {step > 0 && <BackButton onClick={handleBack} label="Previous" />}
      <div style={{ position: "relative", zIndex: 2, width: "100%" }}>
        <AnimatePresence mode="wait">
          {step === 0 && <EnvelopeIntro key="env" onOpen={() => setStep(1)} />}
          {step === 1 && <Paper1 key="p1" onNext={() => setStep(2)} />}
          {step === 2 && <Paper2 key="p2" onNext={() => setStep(3)} />}
          {step === 3 && <Paper3 key="p3" onNext={onDone} />}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ---------- Envelope intro ---------- */
function EnvelopeIntro({ onOpen }: { onOpen: () => void }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    setOpening(true);
    setTimeout(onOpen, 1100);
  };

  return (
    <motion.div
      key="env"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
      transition={{ duration: 0.7, ease }}
      className="center stack"
      style={{ alignItems: "center", maxWidth: 720, margin: "0 auto" }}
    >
      <motion.h1
        className="h-display golden-text glow-soft"
        style={{
          fontSize: "clamp(2.6rem, 8vw, 4.6rem)",
          letterSpacing: "0.02em",
          lineHeight: 1,
        }}
        initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.8, delay: 0.25, ease }}
      >
        Nivetha
      </motion.h1>
      <motion.p
        className="h-script"
        style={{
          color: "var(--red-deep)",
          fontSize: "clamp(1.15rem, 2.4vw, 1.5rem)",
          marginTop: -4,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.55, ease }}
      >
        A small letter made only for you.
      </motion.p>

      {/* Envelope */}
      <motion.div
        className="envelope"
        style={{ marginTop: 32 }}
        initial={{ y: 18, opacity: 0 }}
        animate={
          opening
            ? { y: -10, opacity: 1, scale: 1.04 }
            : { y: [0, -5, 0], opacity: 1 }
        }
        transition={{
          opacity: { duration: 0.6, delay: 0.65, ease },
          y: opening
            ? { duration: 0.6, ease }
            : { duration: 5, repeat: Infinity, ease: "easeInOut" },
          scale: { duration: 0.5, ease },
        }}
      >
        <div className="envelope-body" />
        <div className="envelope-back-flap" />

        <motion.div
          className="envelope-letter"
          initial={{ y: 0, scale: 0.95, opacity: 0 }}
          animate={
            opening
              ? { y: -90, scale: 1.02, opacity: 1, filter: "blur(0px)" }
              : { y: 0, scale: 0.95, opacity: 0, filter: "blur(0px)" }
          }
          transition={{
            y: { duration: 1.1, ease, delay: opening ? 0.18 : 0 },
            scale: { duration: 1.1, ease, delay: opening ? 0.18 : 0 },
            opacity: { duration: 0.6, ease, delay: opening ? 0.25 : 0 },
          }}
        >
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={opening ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
            transition={{ duration: 0.6, delay: opening ? 0.5 : 0, ease }}
          >
            for <em style={{ fontStyle: "italic" }}>you</em> ♥
          </motion.span>
        </motion.div>

        <motion.div
          className="envelope-flap"
          animate={{ rotateX: opening ? 180 : 0 }}
          transition={{ duration: 0.55, ease }}
          style={{ transformStyle: "preserve-3d", transformOrigin: "top" }}
        />

        {Array.from({ length: 6 }, (_, i) => i).map((i) => {
          const angle = (i / 6) * Math.PI * 2;
          const r = 140 + (i % 2) * 25;
          return (
            <motion.span
              key={i}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                color: i % 2 ? "var(--red)" : "var(--yellow-deep)",
                fontSize: 14 + (i % 3) * 5,
                pointerEvents: "none",
                filter: "drop-shadow(0 4px 8px rgba(200,50,74,0.25))",
              }}
              animate={{
                x: [0, Math.cos(angle) * r],
                y: [0, Math.sin(angle) * r],
                opacity: [0, 0.9, 0],
                scale: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 4 + (i % 3) * 0.6,
                delay: i * 0.35,
                repeat: Infinity,
                ease: "easeOut",
              }}
            >
              ♥
            </motion.span>
          );
        })}
      </motion.div>

      <motion.button
        className="btn"
        onClick={handleOpen}
        disabled={opening}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9, ease }}
        style={{ marginTop: 48 }}
      >
        Open the Letter
      </motion.button>
    </motion.div>
  );
}

/* ---------- Paper 1 — soft birthday wish ---------- */
function Paper1({ onNext }: { onNext: () => void }) {
  const lines = [
    "I know this year has been really hard for you,",
    "but I truly hope the coming days bring you peace, happiness, and better moments.",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -28, filter: "blur(8px)" }}
      transition={{ duration: 0.7, ease }}
      style={{ margin: "0 auto", maxWidth: 660 }}
    >
      <div className="paper stack" style={{ gap: 14 }}>
        <motion.h2
          className="h-display"
          style={{
            fontSize: "clamp(1.7rem, 4.4vw, 2.4rem)",
            color: "var(--red-deep)",
            lineHeight: 1.25,
            textAlign: "center",
          }}
          initial={{ opacity: 0, filter: "blur(10px)", y: 6 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease }}
        >
          Happy Birthday, Nivetha.
          <br />
          <span style={{ fontSize: "0.82em", color: "var(--red)" }}>
            May this year be softer on you than the last.
          </span>
        </motion.h2>

        <motion.div
          className="stack"
          style={{ gap: 4, marginTop: 4 }}
          initial="hidden"
          animate="show"
          variants={{
            show: { transition: { staggerChildren: 0.14, delayChildren: 0.5 } },
          }}
        >
          {lines.map((l, i) =>
            l === "" ? (
              <div key={i} style={{ height: 6 }} />
            ) : (
              <motion.p
                key={i}
                className="h-display"
                variants={{
                  hidden: { opacity: 0, y: 8, filter: "blur(5px)" },
                  show: { opacity: 1, y: 0, filter: "blur(0)" },
                }}
                transition={{ duration: 0.55, ease }}
                style={{
                  color: "var(--ink)",
                  fontSize: "1.16rem",
                  lineHeight: 1.6,
                }}
              >
                {l}
              </motion.p>
            ),
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 0.5, ease }}
          style={{ marginTop: 8, textAlign: "center" }}
        >
          <button className="btn" onClick={onNext}>
            Next
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ---------- Paper 2 — A Few Beautiful Days (COVID + chats + fights + forgiveness) ---------- */
function Paper2({ onNext }: { onNext: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotate: -1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      exit={{ opacity: 0, y: -28, filter: "blur(8px)" }}
      transition={{ duration: 0.7, ease }}
      style={{ margin: "0 auto", maxWidth: 720 }}
    >
      <div className="paper stack" style={{ gap: 14 }}>
        <motion.h2
          className="h-display"
          style={{
            fontSize: "clamp(1.9rem, 5vw, 2.8rem)",
            color: "var(--red-deep)",
            lineHeight: 1.1,
          }}
          initial={{ opacity: 0, filter: "blur(8px)", y: 10 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease }}
        >
          A Few Beautiful Days
        </motion.h2>

        <motion.p
          className="h-script"
          style={{ color: "var(--red)", fontSize: "1.4rem", marginTop: -4 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          College days from 2019 — 2023.
        </motion.p>

        <motion.div
          className="stack"
          style={{ gap: 6, marginTop: 4 }}
          initial="hidden"
          animate="show"
          variants={{
            show: {
              transition: { staggerChildren: 0.18, delayChildren: 0.55 },
            },
          }}
        >
          {[
            "Even during COVID and all those late-night chats,",
            "I was genuinely happy spending that time with you.",
          ].map((line, i) => (
            <motion.p
              key={i}
              className="h-display"
              variants={{
                hidden: { opacity: 0, y: 8, filter: "blur(5px)" },
                show: { opacity: 1, y: 0, filter: "blur(0)" },
              }}
              transition={{ duration: 0.55, ease }}
              style={{
                color: "var(--ink-soft)",
                fontSize: "1.15rem",
                lineHeight: 1.6,
              }}
            >
              {line}
            </motion.p>
          ))}
        </motion.div>

        <motion.div
          className="icons-row"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 0.6, ease }}
        >
          <motion.span
            className="icon-chip"
            whileHover={{ y: -3, color: "var(--red)" }}
          >
            ★ Beautiful Days
          </motion.span>
          <motion.span
            className="icon-chip"
            whileHover={{ y: -3, color: "var(--red)" }}
          >
            ❀ Canteen
          </motion.span>
          <motion.span
            className="icon-chip"
            whileHover={{ y: -3, color: "var(--red)" }}
          >
            ✎ Study Time
          </motion.span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.7, duration: 0.5 }}
          style={{ marginTop: 4 }}
        >
          <button className="btn" onClick={onNext}>
            Next
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ---------- Paper 3 ---------- */
function Paper3({ onNext }: { onNext: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -28, filter: "blur(8px)" }}
      transition={{ duration: 0.7, ease }}
      style={{ margin: "0 auto", maxWidth: 720 }}
    >
      <div className="paper stack" style={{ gap: 18 }}>
        <motion.h2
          className="h-display"
          style={{
            fontSize: "clamp(1.7rem, 4.6vw, 2.4rem)",
            color: "var(--red-deep)",
            lineHeight: 1.15,
          }}
          initial={{ opacity: 0, filter: "blur(8px)", y: 10 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease }}
        >
          The moments we never forget
        </motion.h2>

        <motion.div
          className="stack"
          initial="hidden"
          animate="show"
          variants={{
            show: {
              transition: { staggerChildren: 0.22, delayChildren: 0.55 },
            },
          }}
          style={{ gap: 12, marginTop: 4 }}
        >
          {[
            "The moments I spent with you are the kind I can never forget.",
          ].map((line, i) => (
            <motion.p
              key={i}
              variants={{
                hidden: { opacity: 0, y: 10, filter: "blur(6px)" },
                show: { opacity: 1, y: 0, filter: "blur(0)" },
              }}
              transition={{ duration: 0.65, ease }}
              style={{
                color: "var(--ink)",
                fontFamily: "var(--serif)",
                fontSize: "1.2rem",
                lineHeight: 1.65,
              }}
            >
              {line}
            </motion.p>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 0.5 }}
          style={{ marginTop: 8 }}
        >
          <button className="btn" onClick={onNext}>
            Next
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
}
