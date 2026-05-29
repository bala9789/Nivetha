import { useEffect, useRef, useState } from "react";

const AUDIO_SRC = `${import.meta.env.BASE_URL}bgm.mp3`;
const TARGET_VOLUME = 0.45;
const FADE_MS = 1200;

export default function AudioToggle() {
  const [on, setOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);

  useEffect(() => {
    const a = new Audio(AUDIO_SRC);
    a.loop = true;
    a.preload = "auto";
    a.volume = 0;
    audioRef.current = a;
    return () => {
      if (fadeRef.current) window.clearInterval(fadeRef.current);
      a.pause();
      audioRef.current = null;
    };
  }, []);

  const fadeTo = (target: number, onDone?: () => void) => {
    const a = audioRef.current;
    if (!a) return;
    if (fadeRef.current) window.clearInterval(fadeRef.current);
    const steps = 30;
    const stepMs = FADE_MS / steps;
    const start = a.volume;
    let i = 0;
    fadeRef.current = window.setInterval(() => {
      i += 1;
      const t = i / steps;
      a.volume = Math.max(0, Math.min(1, start + (target - start) * t));
      if (i >= steps) {
        if (fadeRef.current) window.clearInterval(fadeRef.current);
        fadeRef.current = null;
        onDone?.();
      }
    }, stepMs);
  };

  const toggle = async () => {
    const a = audioRef.current;
    if (!a) return;
    if (!on) {
      try {
        a.volume = 0;
        await a.play();
        fadeTo(TARGET_VOLUME);
        setOn(true);
      } catch {
        /* user gesture required */
      }
    } else {
      fadeTo(0, () => a.pause());
      setOn(false);
    }
  };

  return (
    <button
      className="audio-toggle"
      onClick={toggle}
      title={on ? "Pause music" : "Play music"}
      aria-label="Toggle music"
    >
      {on ? (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </svg>
      ) : (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M8 5v14l11-7z" />
        </svg>
      )}
    </button>
  );
}
