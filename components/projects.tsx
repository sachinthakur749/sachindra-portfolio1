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
      delay: 0.2 + i * 0.1,
      ease: [0.25, 0.4, 0.25, 1] as const,
    },
  }),
};

const kanjiList = ["運動", "商業", "表示", "任務", "食事", "媒体"];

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

export function Projects() {
  const { t, lang } = useI18n();

  return (
    <section id="work" className="relative w-full px-6 py-24 md:px-12 lg:px-24 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <FloatingShape delay={0.1} width={180} height={45} rotate={8} gradient="from-indigo-500/[0.06]" className="left-[-4%] top-[12%]" />
        <FloatingShape delay={0.3} width={200} height={50} rotate={-12} gradient="from-amber-500/[0.04]" className="right-[-2%] bottom-[15%]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col gap-16">
        <motion.div custom={0} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="flex flex-col gap-2">
          <span className="text-white/40 tracking-widest text-sm font-medium">
            <span className="font-['var(--font-noto-sans-jp)'] text-muted/20 select-none" aria-hidden="true">
              {lang === "en" ? "実績" : "Projects"}
            </span>{" "}
            — {t.projects.label}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            {t.projects.headingBefore}{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-rose-400">
              {t.projects.headingHighlight}
            </span>{" "}
            {t.projects.headingAfter}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {t.projects.projects.map((project: { title: string; category: string; description: string; tag: string }, i: number) => {
            const isFirst = i === 0;
            const isLast = i === t.projects.projects.length - 1;
            const span = isFirst || isLast ? "md:col-span-2" : "";
            return (
              <motion.div
                key={project.title}
                custom={i + 1}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`${span} group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden transition-all duration-500 hover:border-white/[0.1] cursor-pointer`}
              >
                <div className={`relative bg-[#111] flex items-center justify-center overflow-hidden ${isFirst || isLast ? "h-40 md:h-52" : "h-36 md:h-44"}`}>
                  <span className="text-5xl md:text-6xl font-bold text-white/[0.03] select-none transition-all duration-700 group-hover:text-white/[0.06] group-hover:scale-110">
                    {kanjiList[i]}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-3 right-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.06] text-white/40">
                      {project.tag}
                    </span>
                  </div>
                  <div className="absolute bottom-3 left-3">
                    <span className="text-xs font-mono uppercase tracking-wider text-white/30">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex flex-col gap-1.5">
                  <h3 className="text-base font-semibold text-white/80 group-hover:text-white transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-white/35 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                <div className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-indigo-500/[0.03] to-transparent pointer-events-none" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
