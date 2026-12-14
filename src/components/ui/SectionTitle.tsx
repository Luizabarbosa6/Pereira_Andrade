import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionTitleProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly titleId: string;
  readonly description?: ReactNode;
  readonly tone?: "light" | "dark";
  readonly className?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  titleId,
  description,
  tone = "light",
  className,
}: SectionTitleProps) {
  const isDark = tone === "dark";

  return (
    <div className={cn("max-w-2xl", className)}>
      <p
        className={cn(
          "flex items-center gap-4 text-[0.7rem] font-semibold uppercase tracking-eyebrow",
          isDark ? "text-gold" : "text-blue",
        )}
      >
        <span aria-hidden="true" className="h-px w-10 bg-gold" />
        {eyebrow}
      </p>
      <h2
        id={titleId}
        className={cn(
          "mt-5 text-3xl font-semibold leading-tight sm:text-4xl",
          isDark ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            isDark ? "text-white/75" : "text-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
