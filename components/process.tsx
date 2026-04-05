"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n-context";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.15 + i * 0.12,
      ease: [0.25, 0.4, 0.25, 1] as const,
    },
  }),
};

const kanjiMap = ["連絡", "計画", "構築", "配信"];
const colorMap = ["#818cf8", "#a78bfa", "#fb7185", "#fbbf24"];

export function Process() {
  const { t, lang } = useI18n();

  return (
    <section
      id="process"
      className="relative w-full px-6 py-24 md:px-12 lg:px-24 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-20">
        {/* Header */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col gap-2"
        >
          <span className="text-white/40 tracking-widest text-sm font-medium">
            <span className="font-['var(--font-noto-sans-jp)'] text-muted/20 select-none" aria-hidden="true">
              方法
            </span>{" "}
            — {t.process.label}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t.process.headingBefore}{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-rose-400">
              {t.process.headingHighlight}
            </span>{" "}
            {t.process.headingAfter}
          </h2>
        </motion.div>

        {/* Step cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-indigo-400/20 via-rose-400/20 to-amber-400/20" />

          {t.process.phases.map((phase: { number: string; title: string; description: string }, i: number) => (
            <motion.div
              key={phase.number}
              custom={i + 1}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="group relative"
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-bold mb-6 mx-auto relative z-10 ring-4 ring-[#0a0a0a]"
                style={{
                  background: `${colorMap[i]}18`,
                  color: colorMap[i],
                  border: `1px solid ${colorMap[i]}30`,
                }}
              >
                {phase.number}
              </div>

              <div
                className="text-center mb-4 select-none transition-all duration-700 group-hover:opacity-15"
                style={{ fontSize: "3rem", lineHeight: 1, color: colorMap[i], opacity: 0.08 }}
              >
                {kanjiMap[i]}
              </div>

              <div className="rounded-2xl border border-white/[0.05] bg-white/[0.02] p-5 md:p-6 transition-all duration-500 group-hover:border-white/[0.1] group-hover:bg-white/[0.03]">
                <h3 className="text-sm md:text-base font-semibold text-white/80 mb-2">
                  {phase.title}
                </h3>
                <p className="text-xs md:text-sm text-white/35 leading-relaxed">
                  {phase.description}
                </p>
              </div>

              {i < t.process.phases.length - 1 && (
                <div className="hidden md:block absolute -right-2 top-14 text-white/8 text-xs z-10">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M6 3l5 5-5 5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity={0.15} />
                  </svg>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA banner */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative rounded-2xl border border-white/[0.06] bg-gradient-to-r from-indigo-500/[0.04] via-transparent to-rose-500/[0.04] p-8 md:p-10 text-center overflow-hidden"
        >
          <div className="relative z-10 flex flex-col items-center gap-2">
            <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-rose-400">
              {t.process.supportKanji}
            </span>
            <p className="text-lg font-semibold text-white/70">
              {t.process.supportTitle}
            </p>
            <p className="text-sm text-white/35 max-w-lg">
              {t.process.supportDesc}
            </p>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/[0.03] via-transparent to-rose-500/[0.03] blur-2xl pointer-events-none" />
        </motion.div>
      </div>
    </section>
  );
}
