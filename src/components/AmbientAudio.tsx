"use client";

import { useEffect, useRef, useState } from "react";

const AUDIO_SRC = "/audio/focus-loop.mp3";

export const AmbientAudio = () => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [available, setAvailable] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    fetch(AUDIO_SRC, { method: "HEAD" })
      .then((res) => setAvailable(res.ok))
      .catch(() => setAvailable(false));
  }, []);

  if (!available) return null;

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  return (
    <>
      <audio ref={audioRef} src={AUDIO_SRC} preload="none" loop />
      <button
        onClick={toggle}
        aria-label={playing ? "暂停背景音乐" : "播放背景音乐"}
        style={{
          position: "fixed",
          bottom: 16,
          right: 16,
          zIndex: 50,
          width: 32,
          height: 32,
          borderRadius: "50%",
          border: "1px solid var(--neutral-alpha-medium)",
          background: "var(--surface-static)",
          color: "var(--neutral-on-background-weak)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          opacity: 0.5,
          transition: "opacity 0.2s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.8")}
        onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.5")}
      >
        {playing ? "⏸" : "▶"}
      </button>
    </>
  );
};
