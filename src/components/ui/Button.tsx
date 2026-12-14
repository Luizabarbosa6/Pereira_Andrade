import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "outline" | "gold";

interface StyleOptions {
  readonly variant?: ButtonVariant;
  readonly fullWidth?: boolean;
  readonly className?: string;
}

const BASE_STYLES =
  "inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors motion-reduce:transition-none";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: "bg-navy text-white hover:bg-navy-hover",
  outline: "border border-ink/20 bg-transparent text-navy hover:border-navy hover:bg-surface",
  gold: "bg-gold text-navy hover:bg-gold-hover",
};

const EXTERNAL_URL = /^https?:\/\//;

function buttonStyles({ variant = "primary", fullWidth = false, className }: StyleOptions): string {
  return cn(BASE_STYLES, VARIANT_STYLES[variant], fullWidth && "w-full", className);
}

interface ButtonProps
  extends StyleOptions, Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  readonly children: ReactNode;
}

export function Button({ variant, fullWidth, className, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={buttonStyles({ variant, fullWidth, className })} {...props} />
  );
}

interface ButtonLinkProps
  extends StyleOptions, Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "href"> {
  readonly href: string;
  readonly children: ReactNode;
}

/** Link com aparência de botão. Links http(s) abrem em nova aba com rel seguro. */
export function ButtonLink({ variant, fullWidth, className, href, ...props }: ButtonLinkProps) {
  const externalProps = EXTERNAL_URL.test(href)
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a
      href={href}
      className={buttonStyles({ variant, fullWidth, className })}
      {...externalProps}
      {...props}
    />
  );
}
