import { motion } from "framer-motion";
import BackButton from "./BackButton";

interface Props {
  onYes: () => void;
  onNo: () => void;
  onBack: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function ChoicePage({ onYes, onNo, onBack }: Props) {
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
        initial={{ opacity: 0, scale: 0.96, y: 22 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.7, ease }}
      >
        <span
          className="h-script"
          style={{ color: "var(--red)", fontSize: "1.4rem" }}
        >
          one small thing
        </span>
        <h2
          className="h-display"
          style={{
            fontSize: "clamp(1.8rem, 4.6vw, 2.6rem)",
            color: "var(--red-deep)",
            lineHeight: 1.2,
          }}
        >
          Do you want to see what I made for you?
        </h2>
        <p
          style={{
            color: "var(--text-soft)",
            fontFamily: "var(--serif)",
            fontSize: "1.15rem",
            maxWidth: 420,
            lineHeight: 1.6,
          }}
        >
          It's small. Nothing extravagant. Just something a friend put together.
        </p>
        <div className="row" style={{ marginTop: 16 }}>
          <motion.button
            className="btn"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={onYes}
          >
            Yes, show me
          </motion.button>
          <motion.button
            className="btn ghost"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={onNo}
          >
            Maybe not today
          </motion.button>
        </div>
      </motion.div>
    </section>
  );
}
