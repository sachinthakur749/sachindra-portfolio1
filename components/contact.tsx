"use client";

import { motion } from "framer-motion";
import { SakuraTree } from "./sakura-tree";
import { useI18n } from "@/lib/i18n-context";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.3 + i * 0.2,
      ease: [0.25, 0.4, 0.25, 1] as const,
    },
  }),
};

export function Contact() {
  const { t, lang } = useI18n();

  return (
    <section
      id="contact"
      className="relative w-full px-6 py-24 md:px-12 lg:px-24 overflow-hidden"
    >
      {/* Sakura trees on both sides */}
      <div className="absolute left-0 top-0 w-48 md:w-64 h-full pointer-events-none">
        <SakuraTree side="left" />
      </div>
      <div className="absolute right-0 top-0 w-48 md:w-64 h-full pointer-events-none">
        <SakuraTree side="right" />
      </div>

      {/* Centered CTA content */}
      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center text-center gap-12">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col gap-4"
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] self-center"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-rose-500/80" />
            <span className="text-xs text-white/50 font-mono tracking-wide">
              {lang === "en" ? "連絡" : "お問い合わせ"} — {lang === "en" ? "OPEN FOR PROJECTS" : "プロジェクト募集中"}
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            {t.contact.headingBefore1}{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-white to-rose-400">
              {t.contact.headingHighlight1}
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-white to-rose-400">
              {t.contact.headingHighlight2}
            </span>{" "}
            {t.contact.headingAfter1}
          </h2>

          <p className="text-muted text-base max-w-lg mx-auto leading-relaxed">
            {t.contact.description}
          </p>
        </motion.div>

        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="mailto:hello@example.com"
            className="group relative inline-flex h-14 items-center justify-center rounded-full bg-white px-10 text-[#0a0a0a] text-sm font-medium overflow-hidden transition-all hover:shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:-translate-y-0.5 min-w-[200px]"
          >
            <span className="relative z-10 transition-colors">{t.contact.ctaPrimary}</span>
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 via-white to-rose-400 opacity-0 group-hover:opacity-15 transition-opacity" />
          </a>
          <a
            href="#work"
            className="inline-flex h-14 items-center justify-center rounded-full border border-white/[0.12] px-10 text-sm font-medium text-white/60 transition-all hover:border-white/[0.25] hover:text-white hover:-translate-y-0.5 min-w-[200px]"
          >
            {t.contact.ctaSecondary}
          </a>
        </motion.div>

        {/* Divider line */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col items-center gap-3 mt-8"
        >
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <div className="flex items-center gap-2 text-xs text-white/25">
            <span className="font-['var(--font-noto-sans-jp)']" aria-hidden="true">桜</span>
            <span>— {t.contact.footer} —</span>
            <span className="font-['var(--font-noto-sans-jp)']" aria-hidden="true">桜</span>
          </div>
        </motion.div>
      </div>

      {/* Ambient glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-rose-500/5 blur-[100px] rounded-full pointer-events-none" />
    </section>
  );
}
