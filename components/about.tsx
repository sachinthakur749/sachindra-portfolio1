"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n-context";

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

function StatCard({ label, value, delay = 0 }: { label: string; value: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay, ease: [0.23, 0.86, 0.39, 0.96] }}
      className="flex flex-col items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] px-6 py-6"
    >
      <span className="text-2xl md:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-rose-400">{value}</span>
      <span className="text-xs text-white/40 mt-1 tracking-wide">{label}</span>
    </motion.div>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.8, delay: 0.2 + i * 0.15, ease: [0.25, 0.4, 0.25, 1] as const },
  }),
};

export function About() {
  const { t } = useI18n();
  const { lang } = useI18n();
  const keywords = lang === "en"
    ? ["Kotlin", "KMP", "Jetpack Compose", "Flutter", "Dart", "React", "FastAPI", "Firebase", "Docker", "StateFlow", "MVI", "Git", "CI/CD", "Agile"]
    : ["Kotlin", "KMP", "Jetpack Compose", "Flutter", "Dart", "React", "FastAPI", "Firebase", "Docker", "StateFlow", "MVI", "Git", "CI/CD", "アジャイル"];

  return (
    <section id="about" className="relative w-full px-6 py-24 md:px-12 lg:px-24 overflow-hidden bg-section-bg border-t border-white/[0.04]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingShape delay={0.1} width={250} height={60} rotate={10} gradient="from-indigo-500/[0.06]" className="left-[-5%] top-[10%]" />
        <FloatingShape delay={0.3} width={180} height={45} rotate={-12} gradient="from-rose-500/[0.06]" className="right-[-3%] top-[60%]" />
        <FloatingShape delay={0.2} width={150} height={40} rotate={-6} gradient="from-violet-500/[0.06]" className="left-[15%] bottom-[10%]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-16">
        <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col gap-2">
          <span className="text-white/40 tracking-widest text-sm font-medium">
            <span className="font-['var(--font-noto-sans-jp)'] text-muted/20 select-none" aria-hidden="true">
              {lang === "en" ? "自己紹介" : "About"}
            </span>{" "}
            — {t.about.label.toUpperCase()}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t.about.headingBefore}{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-rose-400">
              {t.about.headingHighlight}
            </span>{" "}
            {t.about.headingAfter}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          <motion.div custom={1} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] self-start">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500/80" />
              <span className="text-xs text-white/50 font-mono tracking-wide">{t.about.available}</span>
            </div>
            <h3 className="text-xl font-semibold text-white/80">{t.about.greeting}</h3>
            <p className="text-base font-medium text-rose-400/80">{t.about.role}</p>
            <p className="text-sm text-white/45 leading-relaxed">{t.about.bio1}</p>
            <p className="text-sm text-white/45 leading-relaxed">{t.about.bio2}</p>
          </motion.div>

          <motion.div custom={2} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col gap-8">
            <div className="grid grid-cols-2 gap-4">
              <StatCard label={lang === "en" ? "Years Experience" : "経験年数"} value="5+" delay={0.3} />
              <StatCard label={lang === "en" ? "Projects Shipped" : "プロジェクト数"} value="50+" delay={0.4} />
              <StatCard label={lang === "en" ? "Happy Clients" : "満足クライアント"} value="30+" delay={0.5} />
              <StatCard label={lang === "en" ? "Technologies" : "使用技術"} value="10+" delay={0.6} />
            </div>

            <div className="flex flex-col gap-1.5 pt-2">
              <span className="text-sm font-medium text-white/60">{t.about.keywords}</span>
              <div className="flex flex-wrap gap-2">
                {keywords.map((kw) => (
                  <span key={kw} className="text-[11px] px-3 py-1 rounded-full border border-white/[0.06] text-white/35 bg-white/[0.02] font-medium">{kw}</span>
                ))}
              </div>
            </div>

            <a href="#contact" className="group inline-flex items-center gap-2 text-sm font-medium text-white/60 hover:text-white/90 transition-colors mt-auto">
              <span>{t.about.connectText}</span>
              <span className="transition-transform group-hover:translate-x-1">{t.about.connectArrow}</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
