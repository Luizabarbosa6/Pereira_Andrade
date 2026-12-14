import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type CardVariant = "solid" | "glass";

interface CardProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly variant?: CardVariant;
}

const variants: Record<CardVariant, string> = {
  solid: "border-gold/30 bg-surface",
  glass: "border-white/60 bg-white/55 backdrop-blur-xl",
};

export function Card({ children, className, variant = "solid" }: CardProps) {
  return (
    <div className={cn("rounded-3xl border p-6 shadow-card", variants[variant], className)}>
      {children}
    </div>
  );
}