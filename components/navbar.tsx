"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n-context";
import type { Lang } from "@/lib/i18n";

const linkKeys = ["home", "about", "process", "work", "contact"] as const;
const hrefs = ["#top", "#about", "#process", "#work", "#contact"];

export function Navbar() {
  const { lang, t, setLang } = useI18n();
  const links = linkKeys.map((key, i) => ({ href: hrefs[i], label: t.nav[key] }));
  const nextLang: Lang = lang === "en" ? "ja" : "en";

  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#top");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    hrefs.forEach((id) => {
      const el = document.querySelector(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.23, 0.86, 0.39, 0.96] }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50"
    >
      <nav
        className={`rounded-full border transition-all duration-500 px-3 py-2 ${
          scrolled
            ? "bg-[#0a0a0a]/80 border-white/[0.1] backdrop-blur-xl shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
            : "bg-white/[0.03] border-white/[0.06] backdrop-blur-md"
        }`}
      >
        <div className="flex items-center gap-1">
          <a href="#top" className="text-xs font-bold tracking-wider text-white/80 px-3 mr-1 whitespace-nowrap">
            ST
          </a>
          <div className="w-px h-4 bg-white/10" />

          {links.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                  isActive ? "text-white" : "text-white/40 hover:text-white/70"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white/[0.08]"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}

          <div className="w-px h-4 bg-white/10 mx-1" />

          {/* Language toggle */}
          <button
            onClick={() => setLang(nextLang)}
            className="px-3 py-1.5 text-[10px] font-bold rounded-full border border-white/[0.08] text-white/50 hover:text-white/80 hover:border-white/[0.15] transition-colors whitespace-nowrap"
          >
            {nextLang === "ja" ? "JA" : "EN"}
          </button>

          {/* CTA */}
          <a
            href="#contact"
            className="ml-1 px-4 py-1.5 text-xs font-medium rounded-full bg-white/[0.08] text-white/70 border border-white/[0.08] hover:bg-white/[0.12] hover:text-white transition-colors whitespace-nowrap"
          >
            {t.nav.talk}
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
