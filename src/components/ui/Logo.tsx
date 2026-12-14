import Image from "next/image";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

interface LogoProps {
  readonly tone?: "light" | "dark";
}

export function Logo({ tone = "light" }: LogoProps) {
  const isDark = tone === "dark";

  return (
    <span className="flex items-center gap-3">
      <span
        className={cn(
          "flex shrink-0 items-center justify-center",
          isDark && "rounded-lg bg-white p-1.5",
        )}
      >
        <Image
          src="/images/logo-symbol.png"
          alt=""
          aria-hidden="true"
          width={110}
          height={100}
          priority
          className="h-11 w-auto"
        />
      </span>

      <span className={cn("flex flex-col border-l pl-3 leading-tight", isDark ? "border-gold/50" : "border-gold")}>
        <span
          className={cn(
            "font-heading text-[0.95rem] font-semibold",
            isDark ? "text-white" : "text-navy",
          )}
        >
          {siteConfig.shortName}
        </span>
        <span
          className={cn(
            "text-[0.6rem] font-medium uppercase tracking-eyebrow",
            isDark ? "text-white/60" : "text-muted",
          )}
        >
          {siteConfig.tagline}
        </span>
      </span>
    </span>
  );
}