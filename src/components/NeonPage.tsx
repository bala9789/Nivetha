import { motion } from "framer-motion";

export default function NeonPage({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      className="neon-wrap"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
    >
      <motion.div
        className="neon-card"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.2 }}
      >
        <div
          className="h-script"
          style={{
            color: "var(--yellow)",
            marginBottom: 14,
            fontSize: "1.4rem",
          }}
        >
          a hidden note
        </div>
        <motion.div
          className="neon-text"
          animate={{ opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          some friendships don't fade —<br />
          they just go quiet for a while.
        </motion.div>
        <button
          className="btn ghost"
          style={{ marginTop: 32 }}
          onClick={onClose}
        >
          Close
        </button>
      </motion.div>
    </motion.div>
  );
}
