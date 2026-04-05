import type { ReactNode } from "react";

export function KanjiAccent({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`font-["var(--font-noto-sans-jp)"] text-muted/20 select-none ${className}`}
      aria-hidden="true"
    >
      {children}
    </span>
  );
}
