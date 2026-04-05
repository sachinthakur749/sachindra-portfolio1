import { KanjiAccent } from "./kanji-accent";

export function Footer() {
  return (
    <footer className="w-full px-6 py-12 md:px-12 lg:px-24 border-t border-border bg-section-bg">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-lg font-semibold">
            Sachindra Thakur <KanjiAccent className="text-base">開発者</KanjiAccent>
          </span>
          <span className="text-sm text-muted">
            &copy; {new Date().getFullYear()} All rights reserved.
          </span>
        </div>
        <nav className="flex items-center gap-6 text-sm text-muted">
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
          <a href="#work" className="hover:text-foreground transition-colors">Projects</a>
          <a href="#services" className="hover:text-foreground transition-colors">Services</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </nav>
      </div>
    </footer>
  );
}
