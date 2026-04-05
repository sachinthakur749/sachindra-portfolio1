"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  const [menuOpen, setMenuOpen] = useState(false);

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

  const handleNavClick = (href: string) => {
    setActive(href);
    setMenuOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.23, 0.86, 0.39, 0.96] }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-3xl"
    >
      {/* Desktop nav */}
      <nav
        className={`hidden md:flex items-center justify-between rounded-full border transition-all duration-500 px-4 py-2 ${
          scrolled
            ? "bg-[#0a0a0a]/80 border-white/[0.1] backdrop-blur-xl shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
            : "bg-white/[0.03] border-white/[0.06] backdrop-blur-md"
        }`}
      >
        <a href="#top" className="text-xs font-bold tracking-wider text-white/80 px-3 shrink-0">
          ST
        </a>
        <div className="flex items-center gap-1">
          {links.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                className={`relative px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${
                  isActive ? "text-white" : "text-white/40 hover:text-white/70"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/[0.08]"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => setLang(nextLang)}
            className="px-3 py-1.5 text-[10px] font-bold rounded-full border border-white/[0.08] text-white/50 hover:text-white/80 hover:border-white/[0.15] transition-colors whitespace-nowrap"
          >
            {nextLang === "ja" ? "JA" : "EN"}
          </button>

          <a
            href="#contact"
            className="px-4 py-1.5 text-xs font-medium rounded-full bg-white/[0.08] text-white/70 border border-white/[0.08] hover:bg-white/[0.12] hover:text-white transition-colors whitespace-nowrap"
          >
            {t.nav.talk}
          </a>
        </div>
      </nav>

      {/* Mobile nav */}
      <div className="md:hidden">
        <div
          className={`flex items-center justify-between rounded-full border transition-all duration-500 px-5 py-2.5 ${
            scrolled
              ? "bg-[#0a0a0a]/80 border-white/[0.1] backdrop-blur-xl shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
              : "bg-white/[0.03] border-white/[0.06] backdrop-blur-md"
          }`}
        >
          <a href="#top" className="text-xs font-bold tracking-wider text-white/80">
            ST
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center"
          >
            <div className="flex flex-col gap-[3px]">
              <span className={`block w-4 h-[1.5px] bg-white/60 rounded-full transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[4.5px]" : ""}`} />
              <span className={`block w-4 h-[1.5px] bg-white/60 rounded-full transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[4.5px]" : ""}`} />
            </div>
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="absolute top-16 left-1/2 -translate-x-1/2 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border border-white/[0.08] bg-[#0a0a0a]/95 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.6)] py-2 overflow-hidden"
              >
                {links.map((link) => {
                  const isActive = active === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                      className={`flex items-center justify-between px-5 py-3 text-sm transition-colors ${
                        isActive ? "text-white bg-white/[0.05]" : "text-white/50 hover:text-white/80 hover:bg-white/[0.03]"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-white/40" />}
                    </a>
                  );
                })}

                <div className="h-px bg-white/[0.06] mx-4 my-1" />

                <button
                  onClick={() => setLang(nextLang)}
                  className="flex items-center gap-2 px-5 py-3 text-sm text-white/50 hover:text-white/80 w-full transition-colors"
                >
                  <span>Language</span>
                  <span className="ml-auto px-2 py-0.5 rounded-full border border-white/[0.08] text-[10px] font-bold text-white/40">
                    {nextLang === "ja" ? "JA" : "EN"}
                  </span>
                </button>

                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); setMenuOpen(false); }}
                  className="block mx-3 mt-1 py-2.5 text-center text-sm font-medium rounded-full bg-white/[0.08] text-white/70 border border-white/[0.08] hover:bg-white/[0.12] hover:text-white transition-colors"
                >
                  {t.nav.talk}
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/40 -z-10"
                onClick={() => setMenuOpen(false)}
              />
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
