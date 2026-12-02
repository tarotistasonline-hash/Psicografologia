import React, { useEffect, useRef } from "react";

interface Props {
  language: "es" | "pt" | "en";
  autoPlayEnabled?: boolean;
}

// Module-level global singleton and session tracker to prevent overlapping audio
let globalActiveAudio: HTMLAudioElement | null = null;
let hasPlayedInSession = false;

export const WelcomeVoiceover: React.FC<Props> = ({
  language,
  autoPlayEnabled = true,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioSrc = `/audio/welcome-${language}.wav`;

  useEffect(() => {
    if (!autoPlayEnabled || hasPlayedInSession) return;

    const audio = new Audio(audioSrc);
    audio.preload = "auto";
    audioRef.current = audio;

    const attemptAutoPlay = async () => {
      if (hasPlayedInSession) return;
      try {
        if (globalActiveAudio) {
          globalActiveAudio.pause();
          globalActiveAudio.currentTime = 0;
        }
        globalActiveAudio = audio;
        await audio.play();
        hasPlayedInSession = true;
      } catch {
        // Browser blocked autoplay until first gesture; unlock silently on first interaction
        const unlockAndPlay = () => {
          if (hasPlayedInSession) return;
          if (globalActiveAudio && globalActiveAudio !== audio) {
            globalActiveAudio.pause();
            globalActiveAudio.currentTime = 0;
          }
          globalActiveAudio = audio;
          audio.play().then(() => {
            hasPlayedInSession = true;
            cleanup();
          }).catch(() => {});
        };

        const cleanup = () => {
          window.removeEventListener("pointerdown", unlockAndPlay, true);
          window.removeEventListener("touchstart", unlockAndPlay, true);
          window.removeEventListener("click", unlockAndPlay, true);
          window.removeEventListener("keydown", unlockAndPlay, true);
        };

        window.addEventListener("pointerdown", unlockAndPlay, { capture: true, passive: true });
        window.addEventListener("touchstart", unlockAndPlay, { capture: true, passive: true });
        window.addEventListener("click", unlockAndPlay, { capture: true, passive: true });
        window.addEventListener("keydown", unlockAndPlay, { capture: true, passive: true });
      }
    };

    attemptAutoPlay();

    return () => {
      audio.pause();
      if (globalActiveAudio === audio) {
        globalActiveAudio = null;
      }
      audioRef.current = null;
    };
  }, [audioSrc, autoPlayEnabled]);

  return null;
};
