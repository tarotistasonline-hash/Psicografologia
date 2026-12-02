import React, { useEffect, useRef } from "react";

interface Props {
  language: "es" | "pt" | "en";
  autoPlayEnabled?: boolean;
}

export const WelcomeVoiceover: React.FC<Props> = ({
  language,
  autoPlayEnabled = true,
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasPlayedOnceRef = useRef(false);

  const audioSrc = `/audio/welcome-${language}.wav`;

  useEffect(() => {
    if (!autoPlayEnabled || hasPlayedOnceRef.current) {
      return;
    }

    const audio = new Audio(audioSrc);
    audio.preload = "auto";
    audioRef.current = audio;

    const handleEnded = () => {
      hasPlayedOnceRef.current = true;
    };
    const handlePlay = () => {
      hasPlayedOnceRef.current = true;
    };

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("play", handlePlay);

    let removeInteractionListeners: (() => void) | null = null;

    const cleanupListeners = () => {
      if (removeInteractionListeners) {
        removeInteractionListeners();
        removeInteractionListeners = null;
      }
    };

    const attemptPlay = async () => {
      try {
        await audio.play();
        hasPlayedOnceRef.current = true;
      } catch {
        // Browser blocked unmuted autoplay until user's first gesture.
        // Automatically play on the very first touch/click/key without requiring any visual instruction or click on banners.
        const unlockOnFirstInteraction = () => {
          if (hasPlayedOnceRef.current) {
            cleanupListeners();
            return;
          }
          audio
            .play()
            .then(() => {
              hasPlayedOnceRef.current = true;
              cleanupListeners();
            })
            .catch(() => {
              // Ignore and keep listening for next user interaction
            });
        };

        const cleanup = () => {
          window.removeEventListener("pointerdown", unlockOnFirstInteraction, true);
          window.removeEventListener("touchstart", unlockOnFirstInteraction, true);
          window.removeEventListener("touchend", unlockOnFirstInteraction, true);
          window.removeEventListener("click", unlockOnFirstInteraction, true);
          window.removeEventListener("keydown", unlockOnFirstInteraction, true);
          window.removeEventListener("scroll", unlockOnFirstInteraction, true);
        };

        window.addEventListener("pointerdown", unlockOnFirstInteraction, { capture: true, passive: true });
        window.addEventListener("touchstart", unlockOnFirstInteraction, { capture: true, passive: true });
        window.addEventListener("touchend", unlockOnFirstInteraction, { capture: true, passive: true });
        window.addEventListener("click", unlockOnFirstInteraction, { capture: true, passive: true });
        window.addEventListener("keydown", unlockOnFirstInteraction, { capture: true, passive: true });
        window.addEventListener("scroll", unlockOnFirstInteraction, { capture: true, passive: true });
        removeInteractionListeners = cleanup;
      }
    };

    attemptPlay();

    return () => {
      cleanupListeners();
      audio.pause();
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("play", handlePlay);
      audioRef.current = null;
    };
  }, [audioSrc, autoPlayEnabled]);

  return null;
};
