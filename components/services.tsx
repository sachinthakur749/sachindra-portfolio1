"use client";

import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n-context";
import type { Lang } from "@/lib/i18n";

const kanjiList = ["動", "創", "視", "展"];
const iconList = ["📱", "✦", "◉", "⧫"];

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

export function Services() {
  const { t, lang } = useI18n();
  const spans = lang === "en"
    ? ["md:col-span-2", "", "", "md:col-span-2"]
    : ["md:col-span-2", "", "", "md:col-span-2"];

  return (
    <section
      id="services"
      className="relative w-full px-6 py-24 md:px-12 lg:px-24 overflow-hidden bg-section-bg border-t border-white/[0.04]"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingShape delay={0.2} width={220} height={55} rotate={-10} gradient="from-violet-500/[0.06]" className="right-[-3%] top-[8%]" />
        <FloatingShape delay={0.35} width={170} height={40} rotate={6} gradient="from-rose-500/[0.06]" className="left-[-2%] bottom-[10%]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col gap-16">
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
              服務
            </span>{" "}
            — {t.services.label}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t.services.headingBefore}{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-rose-400">
              {t.services.headingHighlight}
            </span>{" "}
            {t.services.headingAfter}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {t.services.items.map((svc: { title: string; description: string }, i: number) => (
            <motion.div
              key={svc.title}
              custom={i + 1}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className={`${spans[i]} group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 md:p-8 overflow-hidden transition-all duration-500 hover:border-white/[0.1] hover:bg-white/[0.03]`}
            >
              <div className="relative z-10 flex flex-col gap-3 h-full">
                <div className="flex items-start justify-between">
                  <span className="text-xl font-bold text-white/[0.06] group-hover:text-white/[0.1] transition-colors select-none">
                    {kanjiList[i]}
                  </span>
                  <span className="text-sm w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-white/50 group-hover:text-white/70 group-hover:border-white/[0.1] transition-all">
                    {iconList[i]}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white/80">{svc.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{svc.description}</p>
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-indigo-500/[0.04] via-transparent to-transparent pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
