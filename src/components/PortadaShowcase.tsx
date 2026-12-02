import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { PenTool, Upload, Sparkles, Compass, Heart, Flame, Briefcase, ArrowRight } from "lucide-react";

interface PortadaShowcaseProps {
  language: "es" | "pt" | "en";
  onOpenTab: (tab: "canvas" | "upload" | "guided") => void;
  onSelectPreset: (presetKey: string) => void;
}

export const PortadaShowcase: React.FC<PortadaShowcaseProps> = ({
  language,
  onOpenTab,
  onSelectPreset,
}) => {
  const prefersReducedMotion = useReducedMotion();

  const copy = {
    es: {
      eyebrow: "Tu trazo es único · Sin juicios estéticos",
      title: "Descubrí qué dice tu letra hoy",
      subtitle:
        "No importa si escribís prolijo o apurado: cada curva, presión e inclinación refleja tu mundo interior. Probá en vivo o mirá un ejemplo en un toque.",
      ctaDraw: "Escribir o firmar en vivo",
      ctaUpload: "Subir foto de mi letra",
      samplesTitle: "O explorá un perfil de ejemplo al instante:",
      sampleLeader: "Líder Determinado",
      sampleLeaderSub: "Trazo firme y ascendente",
      sampleThinker: "Pensador Analítico",
      sampleThinkerSub: "Letra precisa y serena",
      sampleArtist: "Artista Creativo",
      sampleArtistSub: "Curvas amplias y libres",
      traceLabels: [
        { label: "Inclinación", value: "Emoción y vínculo", tone: "text-rose-300 border-rose-500/30 bg-rose-500/10" },
        { label: "Presión", value: "Energía vital", tone: "text-amber-300 border-amber-500/30 bg-amber-500/10" },
        { label: "Rúbrica", value: "Yo íntimo y metas", tone: "text-purple-300 border-purple-500/30 bg-purple-500/10" },
      ],
      features: [
        {
          icon: Heart,
          title: "Temperamento",
          desc: "Equilibrio emocional y forma natural de sentir.",
          color: "text-rose-300 bg-rose-500/15 border-rose-500/25",
        },
        {
          icon: Flame,
          title: "Energía y Firma",
          desc: "Cómo te mostrás vs. lo que guardás para vos.",
          color: "text-amber-300 bg-amber-500/15 border-amber-500/25",
        },
        {
          icon: Compass,
          title: "Fortalezas Clave",
          desc: "Virtudes ocultas en tus gestos cotidianos.",
          color: "text-violet-300 bg-violet-500/15 border-violet-500/25",
        },
        {
          icon: Briefcase,
          title: "Vocación Ideal",
          desc: "Áreas donde tu estilo natural brilla más.",
          color: "text-emerald-300 bg-emerald-500/15 border-emerald-500/25",
        },
      ],
    },
    pt: {
      eyebrow: "Seu traço é único · Sem julgamentos estéticos",
      title: "Descubra o que sua letra revela hoje",
      subtitle:
        "Não importa se você escreve bonito ou rápido: cada curva, pressão e inclinação reflete seu mundo interior. Teste ao vivo ou veja um exemplo agora.",
      ctaDraw: "Escrever ou assinar ao vivo",
      ctaUpload: "Enviar foto da minha letra",
      samplesTitle: "Ou explore um perfil de exemplo na hora:",
      sampleLeader: "Líder Determinado",
      sampleLeaderSub: "Traço firme e ascendente",
      sampleThinker: "Pensador Analítico",
      sampleThinkerSub: "Letra precisa e serena",
      sampleArtist: "Artista Criativo",
      sampleArtistSub: "Curvas amplas e livres",
      traceLabels: [
        { label: "Inclinação", value: "Emoção e vínculo", tone: "text-rose-300 border-rose-500/30 bg-rose-500/10" },
        { label: "Pressão", value: "Energia vital", tone: "text-amber-300 border-amber-500/30 bg-amber-500/10" },
        { label: "Rubrica", value: "Eu íntimo e metas", tone: "text-purple-300 border-purple-500/30 bg-purple-500/10" },
      ],
      features: [
        {
          icon: Heart,
          title: "Temperamento",
          desc: "Equilíbrio emocional e forma natural de sentir.",
          color: "text-rose-300 bg-rose-500/15 border-rose-500/25",
        },
        {
          icon: Flame,
          title: "Energia e Assinatura",
          desc: "Como você se mostra vs. o que guarda para si.",
          color: "text-amber-300 bg-amber-500/15 border-amber-500/25",
        },
        {
          icon: Compass,
          title: "Pontos Fortes",
          desc: "Qualidades reveladas pelos seus microtraços.",
          color: "text-violet-300 bg-violet-500/15 border-violet-500/25",
        },
        {
          icon: Briefcase,
          title: "Vocação Ideal",
          desc: "Áreas onde seu estilo natural mais se destaca.",
          color: "text-emerald-300 bg-emerald-500/15 border-emerald-500/25",
        },
      ],
    },
    en: {
      eyebrow: "Every stroke is unique · Beyond neatness",
      title: "Discover what your handwriting says today",
      subtitle:
        "Whether your writing is messy or neat, every curve, slant, and pressure mark mirrors your inner world. Try it live or explore an instant example.",
      ctaDraw: "Write or sign live",
      ctaUpload: "Upload handwriting photo",
      samplesTitle: "Or explore an instant sample profile:",
      sampleLeader: "Driven Leader",
      sampleLeaderSub: "Firm ascending strokes",
      sampleThinker: "Analytical Thinker",
      sampleThinkerSub: "Clear and steady rhythm",
      sampleArtist: "Creative Artist",
      sampleArtistSub: "Open expressive curves",
      traceLabels: [
        { label: "Slant", value: "Emotional openness", tone: "text-rose-300 border-rose-500/30 bg-rose-500/10" },
        { label: "Pressure", value: "Vital energy", tone: "text-amber-300 border-amber-500/30 bg-amber-500/10" },
        { label: "Signature", value: "Inner confidence", tone: "text-purple-300 border-purple-500/30 bg-purple-500/10" },
      ],
      features: [
        {
          icon: Heart,
          title: "Temperament",
          desc: "Emotional balance and natural way of connecting.",
          color: "text-rose-300 bg-rose-500/15 border-rose-500/25",
        },
        {
          icon: Flame,
          title: "Energy & Signature",
          desc: "Public expression compared to your private self.",
          color: "text-amber-300 bg-amber-500/15 border-amber-500/25",
        },
        {
          icon: Compass,
          title: "Core Strengths",
          desc: "Talents hidden inside your everyday strokes.",
          color: "text-violet-300 bg-violet-500/15 border-violet-500/25",
        },
        {
          icon: Briefcase,
          title: "Ideal Vocation",
          desc: "Paths where your natural rhythm thrives best.",
          color: "text-emerald-300 bg-emerald-500/15 border-emerald-500/25",
        },
      ],
    },
  }[language];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="relative rounded-3xl border border-amber-400/35 bg-slate-900/65 backdrop-blur-xl p-5 sm:p-7 shadow-[0_0_28px_rgba(251,191,36,0.1)] overflow-hidden flex flex-col gap-6"
    >
      {/* Warm ambient glow corner inside showcase */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(251, 191, 36, 0.25), rgba(244, 63, 94, 0.16), transparent 70%)",
        }}
      />

      {/* Top welcoming header + animated signature canvas */}
      <div className="relative z-10 flex flex-col gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-amber-300/90 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{copy.eyebrow}</span>
          </p>
          <h4 className="text-2xl sm:text-3xl font-artistic font-semibold text-white mt-1.5 leading-snug">
            {copy.title}
          </h4>
          <p className="text-xs sm:text-sm text-slate-300/95 mt-2 leading-relaxed max-w-xl">
            {copy.subtitle}
          </p>
        </div>

        {/* Live Animated Handwriting Stroke Stage */}
        <div className="relative rounded-2xl border border-slate-700/70 bg-slate-950/75 p-4 sm:p-5 overflow-hidden">
          {/* Subtle notebook guide lines */}
          <div className="pointer-events-none absolute inset-x-4 top-1/2 -translate-y-1/2 border-b border-dashed border-slate-800/80" />

          <svg
            viewBox="0 0 560 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-24 sm:h-28 overflow-visible"
            role="img"
            aria-label="Animated handwriting signature illustration"
          >
            <defs>
              <linearGradient id="showcaseInkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#fbbf24" />
                <stop offset="48%" stopColor="#fb7185" />
                <stop offset="100%" stopColor="#a78bfa" />
              </linearGradient>
              <filter id="inkGlow" x="-10%" y="-20%" width="120%" height="140%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Primary artistic cursive flourish path */}
            <motion.path
              d="M 28 74 C 46 28, 76 18, 86 58 C 94 88, 66 96, 62 72 C 58 46, 108 38, 128 66 C 142 84, 158 34, 174 56 C 184 72, 196 68, 212 48 C 228 28, 240 84, 260 58 C 278 36, 294 64, 314 54 C 334 44, 344 74, 368 52 C 392 30, 412 68, 444 46 C 466 32, 492 50, 526 38"
              stroke="url(#showcaseInkGrad)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#inkGlow)"
              initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={
                prefersReducedMotion
                  ? { pathLength: 1 }
                  : { pathLength: [0, 1, 1, 0] }
              }
              transition={{
                duration: 6.5,
                times: [0, 0.55, 0.88, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Underline rubric sweep */}
            <motion.path
              d="M 118 96 C 218 82, 348 84, 488 70"
              stroke="url(#showcaseInkGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeOpacity="0.8"
              initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
              animate={
                prefersReducedMotion
                  ? { pathLength: 1 }
                  : { pathLength: [0, 0, 1, 1, 0] }
              }
              transition={{
                duration: 6.5,
                times: [0, 0.35, 0.65, 0.88, 1],
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </svg>

          {/* Warm callout tags below the stroke */}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {copy.traceLabels.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.1, duration: 0.35 }}
                className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg border ${item.tone}`}
              >
                <span className="opacity-75">{item.label}:</span>
                <span>{item.value}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Direct Friendly Action CTAs */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <motion.button
            type="button"
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => onOpenTab("canvas")}
            className="flex-1 min-h-[46px] px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 hover:from-amber-400 hover:via-rose-400 hover:to-purple-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-rose-500/20 flex items-center justify-center gap-2 cursor-pointer transition-all whitespace-nowrap"
          >
            <PenTool className="w-4 h-4 shrink-0" />
            <span>{copy.ctaDraw}</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => onOpenTab("upload")}
            className="flex-1 min-h-[46px] px-4 py-2.5 rounded-2xl bg-slate-800/85 hover:bg-slate-800 text-amber-100 border border-amber-400/30 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer transition-all whitespace-nowrap"
          >
            <Upload className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{copy.ctaUpload}</span>
          </motion.button>
        </div>
      </div>

      {/* What your report reveals (4 warm interactive cards) */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {copy.features.map((feat, idx) => {
          const Icon = feat.icon;
          return (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 + idx * 0.07, duration: 0.35 }}
              whileHover={{ y: -2 }}
              className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/90 hover:border-slate-700 transition-colors flex items-start gap-3"
            >
              <div className={`p-2 rounded-xl border shrink-0 ${feat.color}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <h5 className="text-xs font-bold text-white">{feat.title}</h5>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Quick 1-click live examples */}
      <div className="relative z-10 pt-3 border-t border-slate-800/80">
        <p className="text-[11px] font-semibold text-slate-300 mb-2.5">
          {copy.samplesTitle}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => onSelectPreset("leader")}
            className="p-2.5 rounded-xl bg-slate-950/70 hover:bg-amber-950/30 border border-slate-800 hover:border-amber-500/40 text-left transition-all cursor-pointer flex items-center gap-2.5 group"
          >
            <span className="text-lg shrink-0 group-hover:scale-110 transition-transform">🦁</span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-100 truncate">{copy.sampleLeader}</p>
              <p className="text-[10px] text-slate-400 truncate">{copy.sampleLeaderSub}</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectPreset("thinker")}
            className="p-2.5 rounded-xl bg-slate-950/70 hover:bg-indigo-950/40 border border-slate-800 hover:border-indigo-400/40 text-left transition-all cursor-pointer flex items-center gap-2.5 group"
          >
            <span className="text-lg shrink-0 group-hover:scale-110 transition-transform">🦉</span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-100 truncate">{copy.sampleThinker}</p>
              <p className="text-[10px] text-slate-400 truncate">{copy.sampleThinkerSub}</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectPreset("artist")}
            className="p-2.5 rounded-xl bg-slate-950/70 hover:bg-rose-950/30 border border-slate-800 hover:border-rose-400/40 text-left transition-all cursor-pointer flex items-center gap-2.5 group"
          >
            <span className="text-lg shrink-0 group-hover:scale-110 transition-transform">🎨</span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-slate-100 truncate">{copy.sampleArtist}</p>
              <p className="text-[10px] text-slate-400 truncate">{copy.sampleArtistSub}</p>
            </div>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
