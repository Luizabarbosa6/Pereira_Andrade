import type { ReactNode } from "react";

interface BadgeProps {
  readonly children: ReactNode;
}

export function Badge({ children }: BadgeProps) {
  return (
    <p className="inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-surface/70 px-4 py-2 text-[0.68rem] font-semibold uppercase tracking-eyebrow text-blue">
      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
      {children}
    </p>
  );
}
