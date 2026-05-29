import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import MemoryBoxScene from "./components/MemoryBoxScene";
import MemoriesJourney from "./components/MemoriesJourney";
import ChoicePage from "./components/ChoicePage";
import Celebration from "./components/Celebration";
import SimpleMessage from "./components/SimpleMessage";
import FinalMessage from "./components/FinalMessage";
import NeonPage from "./components/NeonPage";
import AudioToggle from "./components/AudioToggle";
import HeartsBackground from "./components/HeartsBackground";

type Scene =
  | "intro"
  | "memories"
  | "choice"
  | "celebration"
  | "simple"
  | "final";

const fade = {
  initial: { opacity: 0, y: 20, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -20, filter: "blur(8px)" },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
};

export default function App() {
  const [history, setHistory] = useState<Scene[]>(["intro"]);
  const [neon, setNeon] = useState(false);

  const scene = history[history.length - 1];

  const goTo = (next: Scene) => setHistory((h) => [...h, next]);
  const goBack = () => setHistory((h) => (h.length > 1 ? h.slice(0, -1) : h));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [scene]);

  return (
    <>
      <HeartsBackground />
      <AudioToggle />

      <AnimatePresence mode="wait">
        {scene === "intro" && (
          <motion.div key="intro" {...fade}>
            {/* In intro, "back" from the first envelope step does nothing meaningful */}
            <MemoryBoxScene onDone={() => goTo("memories")} onBack={goBack} />
          </motion.div>
        )}

        {scene === "memories" && (
          <motion.div key="memories" {...fade}>
            <MemoriesJourney onNext={() => goTo("choice")} onBack={goBack} />
          </motion.div>
        )}

        {scene === "choice" && (
          <motion.div key="choice" {...fade}>
            <ChoicePage
              onYes={() => goTo("celebration")}
              onNo={() => goTo("simple")}
              onBack={goBack}
            />
          </motion.div>
        )}

        {scene === "celebration" && (
          <motion.div key="celebration" {...fade}>
            <Celebration onNext={() => goTo("final")} onBack={goBack} />
          </motion.div>
        )}

        {scene === "simple" && (
          <motion.div key="simple" {...fade}>
            <SimpleMessage onUnlock={() => setNeon(true)} onBack={goBack} />
          </motion.div>
        )}

        {scene === "final" && (
          <motion.div key="final" {...fade}>
            <FinalMessage onUnlock={() => setNeon(true)} onBack={goBack} />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {neon && <NeonPage key="neon" onClose={() => setNeon(false)} />}
      </AnimatePresence>
    </>
  );
}
