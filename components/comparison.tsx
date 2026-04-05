"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n-context";

const kanjiMap = ["専門", "未来", "協力", "信頼"];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.2 + i * 0.12,
      ease: [0.25, 0.4, 0.25, 1] as const,
    },
  }),
};

function FloatingShape({ className, delay = 0, width = 300, height = 80, rotate = 0, gradient = "from-white/[0.04]" }: {
  className?: string; delay?: number; width?: number; height?: number; rotate?: number; gradient?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -80, rotate: rotate - 10 }}
      animate={{ opacity: 1, y: 0, rotate }}
      transition={{ duration: 2, delay, ease: [0.23, 0.86, 0.39, 0.96] as const, opacity: { duration: 1.2 } }}
      className={`absolute ${className}`}
    >
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 10, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        style={{ width, height }}
        className="relative"
      >
        <div className={`absolute inset-0 rounded-full bg-gradient-to-r to-transparent ${gradient} border border-white/[0.06] shadow-[0_4px_20px_0_rgba(255,255,255,0.04)]`} />
      </motion.div>
    </motion.div>
  );
}

export function Comparison() {
  const { t, lang } = useI18n();

  return (
    <section className="relative w-full px-6 py-24 md:px-12 lg:px-24 overflow-hidden bg-section-bg border-t border-white/[0.04]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingShape delay={0.25} width={200} height={50} rotate={-8} gradient="from-rose-500/[0.05]" className="right-[-2%] top-[5%]" />
        <FloatingShape delay={0.4} width={150} height={38} rotate={12} gradient="from-violet-500/[0.05]" className="left-[-3%] bottom-[12%]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col gap-16">
        <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col gap-2">
          <span className="text-white/40 tracking-widest text-sm font-medium">
            <span className="font-['var(--font-noto-sans-jp)'] text-muted/20 select-none" aria-hidden="true">
              {lang === "en" ? "価値" : "比較"}
            </span>{" "}
            — {t.comparison.label}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t.comparison.headingBefore}{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-rose-400">
              {t.comparison.headingHighlight}
            </span>{" "}
            {t.comparison.headingAfter}
          </h2>
        </motion.div>

        <div className="flex flex-col gap-3">
          {t.comparison.items.map((item: { title: string; description: string; weakness: string; weaknessDesc: string }, i: number) => (
            <motion.div
              key={item.title}
              custom={i + 1}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden transition-all duration-500 hover:border-white/[0.1]"
            >
              <div className="flex flex-col md:flex-row">
                {/* Pro side */}
                <div className="flex-1 p-5 md:p-7 flex gap-4 items-start">
                  <div className="mt-0.5 w-5 h-5 rounded-full bg-gradient-to-br from-indigo-400 to-rose-400 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-3 h-3 text-[#0a0a0a]" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2 6l3 3 5-5" />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-white/15 select-none font-['var(--font-noto-sans-jp)']">{kanjiMap[i]}</span>
                      <h3 className="text-sm md:text-base font-semibold text-white/80">{item.title}</h3>
                    </div>
                    <p className="text-xs md:text-sm text-white/40 leading-relaxed">{item.description}</p>
                  </div>
                </div>

                <div className="hidden md:block w-px bg-white/[0.06] mx-0 self-stretch" />

                {/* Con side */}
                <div className="flex-1 p-5 md:p-7 flex gap-4 items-start md:bg-white/[0.01]">
                  <div className="mt-0.5 w-5 h-5 rounded-full border border-white/[0.08] flex-shrink-0 flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-white/20" fill="none" viewBox="0 0 12 12" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" d="M3 3l6 6M9 3l-6 6" />
                    </svg>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-white/25 font-medium line-through/30">
                      Vs. {item.weakness}
                    </span>
                    <p className="text-xs text-white/15 leading-relaxed italic">{item.weaknessDesc}</p>
                  </div>
                </div>
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-indigo-500/[0.02] via-transparent to-transparent pointer-events-none" />
            </motion.div>
          ))}
        </div>

        <motion.div custom={5} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center">
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mx-auto" />
        </motion.div>
      </div>
    </section>
  );
}
