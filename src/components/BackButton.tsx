import { motion } from "framer-motion";

interface Props {
  onClick: () => void;
  label?: string;
}

export default function BackButton({ onClick, label = "Back" }: Props) {
  return (
    <motion.button
      onClick={onClick}
      aria-label="Go back"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      whileHover={{ x: -3 }}
      whileTap={{ scale: 0.96 }}
      style={{
        position: "fixed",
        top: 22,
        left: 22,
        zIndex: 50,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 16px",
        borderRadius: 999,
        background: "rgba(255, 255, 255, 0.85)",
        border: "1px solid rgba(200, 50, 74, 0.3)",
        color: "var(--red-deep)",
        fontFamily: "var(--sans)",
        fontSize: 13,
        fontWeight: 500,
        letterSpacing: "0.08em",
        boxShadow: "0 10px 24px rgba(200, 50, 74, 0.15)",
        backdropFilter: "blur(10px)",
        cursor: "pointer",
      }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="19" y1="12" x2="5" y2="12" />
        <polyline points="12 19 5 12 12 5" />
      </svg>
      {label}
    </motion.button>
  );
}
