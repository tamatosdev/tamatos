import type { ReactNode } from "react";

/** Greyed italic phrase inside a heading. */
export function Muted({ children }: { children: ReactNode }) {
  return <em className="font-normal italic opacity-50">{children}</em>;
}

/** Phrase in the page's service colour. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="text-[var(--service-accent,#FC7031)]">{children}</span>;
}

export function SectionTitle({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-medium leading-[1.15] tracking-[-0.04em] text-white ${className}`}
      style={{ fontSize: "clamp(28px, 3.5vw, 50.06px)" }}
    >
      {children}
    </h2>
  );
}
