import React from "react";
import { motion, useReducedMotion } from "motion/react";

export default function VibrantBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none bg-[#050614] transition-colors duration-500 print:hidden"
      aria-hidden="true"
    >
      {/* Subtle warm radial wash at the top center for an inviting hero stage */}
      <div
        className="absolute inset-x-0 top-0 h-[70vh] opacity-65"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 50% 8%, rgba(129, 92, 246, 0.22), rgba(245, 158, 11, 0.08) 45%, transparent 75%)",
        }}
      />

      {/* Orb 1: Deep Indigo / Violet (user-favorite anchor) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 70, -35, 0],
                y: [0, -50, 60, 0],
                scale: [1, 1.15, 0.92, 1],
              }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-16 -left-24 w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] rounded-full bg-indigo-600/25 blur-[110px] sm:blur-[150px]"
      />

      {/* Orb 2: Warm Golden Amber / Peach glow for friendliness & warmth */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -60, 40, 0],
                y: [0, 45, -35, 0],
                scale: [1, 1.12, 0.94, 1],
              }
        }
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[12%] right-[8%] w-[280px] h-[280px] sm:w-[440px] sm:h-[440px] rounded-full bg-amber-500/14 blur-[110px] sm:blur-[150px]"
      />

      {/* Orb 3: Soft Rose & Magenta-Violet glow */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -80, 50, 0],
                y: [0, 75, -45, 0],
                scale: [1, 0.92, 1.18, 1],
              }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[42%] -right-24 w-[360px] h-[360px] sm:w-[520px] sm:h-[520px] rounded-full bg-rose-500/15 blur-[120px] sm:blur-[160px]"
      />

      {/* Orb 4: Deep Purple / Electric Blue base */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 55, -65, 0],
                y: [0, 80, -35, 0],
                scale: [1, 1.1, 0.88, 1],
              }
        }
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[6%] left-[12%] w-[340px] h-[340px] sm:w-[480px] sm:h-[480px] rounded-full bg-purple-600/20 blur-[110px] sm:blur-[150px]"
      />

      {/* Flowing calligraphic ink curves drifting subtly in the background */}
      <svg
        viewBox="0 0 1440 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full opacity-25"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="bgInkWarm" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0" />
            <stop offset="35%" stopColor="#fb7185" stopOpacity="0.55" />
            <stop offset="70%" stopColor="#a78bfa" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="bgInkSoft" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0" />
            <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#f472b6" stopOpacity="0" />
          </linearGradient>
        </defs>

        <motion.path
          d="M-60 280 C 220 140, 420 420, 740 250 C 1020 100, 1220 340, 1520 190"
          stroke="url(#bgInkWarm)"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0.3, opacity: 0.2 }}
          animate={
            prefersReducedMotion
              ? { pathLength: 1, opacity: 0.35 }
              : {
                  pathLength: [0.35, 1, 0.35],
                  opacity: [0.2, 0.55, 0.2],
                }
          }
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        />

        <motion.path
          d="M-40 580 C 280 460, 540 690, 860 510 C 1140 350, 1290 560, 1510 430"
          stroke="url(#bgInkSoft)"
          strokeWidth="1.25"
          strokeLinecap="round"
          initial={{ pathLength: 0.4, opacity: 0.15 }}
          animate={
            prefersReducedMotion
              ? { pathLength: 1, opacity: 0.3 }
              : {
                  pathLength: [0.4, 1, 0.4],
                  opacity: [0.15, 0.45, 0.15],
                }
          }
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </svg>

      {/* Soft dot matrix */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 255, 255, 0.14) 1px, transparent 0)`,
          backgroundSize: "26px 26px",
        }}
      />
    </div>
  );
}
